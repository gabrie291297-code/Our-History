// ============================================================
// MAIN GAME CONTROLLER
// ============================================================

class Game {
  constructor() {
    this.state = {
      player1: 'Gabriel',
      player2: 'Laís',
      score: 0,
      questionsAnswered: 0,
      questionsByCategory: {},
      categoriesPlayed: [],
      specialCardsOpened: 0,
      timelineVisited: false,
      achievements: [],
      currentCategory: null,
      currentQuestion: null,
      currentQuestionIndex: 0,
      cardFlipped: false,
      shuffledQuestions: {}
    };

    this.screens = {};
    this.initialized = false;
  }

  init() {
    // Cache screens
    document.querySelectorAll('.screen').forEach(el => {
      this.screens[el.id] = el;
    });

    // Shuffle questions for each category
    CATEGORIES.forEach(cat => {
      this.state.shuffledQuestions[cat.id] = [...cat.questions]
        .map((q, i) => ({ ...q, _originalIndex: i }))
        .sort(() => Math.random() - 0.5);
    });

    // Init audio
    audio.init();

    // Show splash then home
    this._showSplash();
    this.initialized = true;
  }

  // ---- SCREEN NAVIGATION ----

  showScreen(id) {
    Object.values(this.screens).forEach(s => s.classList.remove('active'));
    if (this.screens[id]) {
      this.screens[id].classList.add('active');
    }
  }

  _showSplash() {
    this.showScreen('screen-splash');
    audio.resume();
    setTimeout(() => {
      this.showScreen('screen-home');
      particles.startAmbientHearts();
      audio.startAmbient('romantic');
    }, 3000);
  }

  startGame() {
    const p1 = document.getElementById('player1-name').value.trim() || 'Gabriel';
    const p2 = document.getElementById('player2-name').value.trim() || 'Laís';
    this.state.player1 = p1;
    this.state.player2 = p2;

    audio.resume();
    audio.playSfx('transition');
    this.showMenu();
  }

  showMenu() {
    this.showScreen('screen-menu');
    this._renderMenu();
    audio.startAmbient('romantic');
    particles.clear();
    particles.startAmbientHearts();
  }

  _renderMenu() {
    const { player1, player2, score, questionsAnswered } = this.state;
    document.getElementById('menu-p1-name').textContent = player1;
    document.getElementById('menu-p2-name').textContent = player2;
    document.getElementById('total-score').textContent = score.toLocaleString('pt-BR');

    const totalQ = CATEGORIES.reduce((acc, c) => acc + c.questions.length, 0);
    const pct = Math.round((questionsAnswered / totalQ) * 100);
    document.getElementById('progress-fill').style.width = pct + '%';
    document.getElementById('progress-text').textContent = `${questionsAnswered} / ${totalQ} perguntas`;

    const container = document.querySelector('.menu-categories');
    container.innerHTML = '';
    CATEGORIES.forEach(cat => {
      const answered = this.state.questionsByCategory[cat.id] || 0;
      const total = cat.questions.length;
      const catPct = Math.round((answered / total) * 100);
      const card = document.createElement('div');
      card.className = 'category-card';
      card.style.background = cat.gradient;
      card.innerHTML = `
        <div class="cat-icon">${cat.icon}</div>
        <div class="cat-info">
          <h3>${cat.name}</h3>
          <p>${cat.description}</p>
          <div class="cat-progress">
            <div class="cat-progress-fill" style="width:${catPct}%"></div>
          </div>
          <span class="cat-count">${answered}/${total}</span>
        </div>
      `;
      card.addEventListener('click', () => this.startCategory(cat.id));
      container.appendChild(card);
    });

    // Special card button (random)
    const specialBtn = document.getElementById('btn-special-card');
    if (specialBtn) {
      specialBtn.onclick = () => this.openRandomSpecialCard();
    }
  }

  // ---- CATEGORY / QUESTION FLOW ----

  startCategory(categoryId) {
    const cat = CATEGORIES.find(c => c.id === categoryId);
    if (!cat) return;

    this.state.currentCategory = cat;
    this.state.currentQuestionIndex = this.state.questionsByCategory[categoryId] || 0;

    if (this.state.currentQuestionIndex >= cat.questions.length) {
      this._showCategoryComplete(cat);
      return;
    }

    audio.playSfx('transition');
    this.showScreen('screen-question');
    this._renderQuestion();
  }

  _renderQuestion() {
    const cat = this.state.currentCategory;
    const idx = this.state.currentQuestionIndex;
    const q = this.state.shuffledQuestions[cat.id][idx];
    if (!q) {
      this._showCategoryComplete(cat);
      return;
    }
    this.state.currentQuestion = q;
    this.state.cardFlipped = false;

    // Reset card
    const card = document.getElementById('question-card');
    card.classList.remove('flipped');

    document.getElementById('question-category-badge').textContent = cat.name;
    document.getElementById('question-category-badge').style.background = cat.color;
    document.getElementById('question-points').textContent = q.points;
    document.getElementById('question-icon').textContent = cat.icon;
    document.getElementById('question-number').textContent = `${idx + 1} / ${cat.questions.length}`;
    document.getElementById('question-text').textContent = q.text;
    document.getElementById('challenge-text').textContent = q.challenge;

    // Show/hide buttons
    document.getElementById('btn-flip').style.display = 'inline-flex';
    document.querySelector('.btn-complete').style.display = 'none';
  }

  flipCard() {
    if (this.state.cardFlipped) return;
    this.state.cardFlipped = true;
    const card = document.getElementById('question-card');
    card.classList.add('flipped');
    audio.playSfx('flip');

    document.getElementById('btn-flip').style.display = 'none';
    document.querySelector('.btn-complete').style.display = 'inline-flex';
  }

  completeQuestion() {
    const q = this.state.currentQuestion;
    const cat = this.state.currentCategory;
    if (!q || !cat) return;

    this.state.score += q.points;
    this.state.questionsAnswered++;
    this.state.questionsByCategory[cat.id] = (this.state.questionsByCategory[cat.id] || 0) + 1;

    if (!this.state.categoriesPlayed.includes(cat.id)) {
      this.state.categoriesPlayed.push(cat.id);
    }

    // Show score popup
    this._showScorePopup(q.points);
    audio.playSfx('success');
    particles.heartBurst(window.innerWidth / 2, window.innerHeight / 2, 8);

    // Check achievements
    this._checkAchievements();

    // Next question
    this.state.currentQuestionIndex++;
    setTimeout(() => {
      if (this.state.currentQuestionIndex >= cat.questions.length) {
        this._showCategoryComplete(cat);
      } else {
        this._renderQuestion();
      }
    }, 800);
  }

  skipQuestion() {
    audio.playSfx('skip');
    this.state.currentQuestionIndex++;
    const cat = this.state.currentCategory;
    if (this.state.currentQuestionIndex >= cat.questions.length) {
      this._showCategoryComplete(cat);
    } else {
      this._renderQuestion();
    }
  }

  _showScorePopup(points) {
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = `+${points}`;
    document.body.appendChild(popup);
    setTimeout(() => popup.classList.add('animate'), 10);
    setTimeout(() => popup.remove(), 1200);
  }

  _showCategoryComplete(cat) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal-content category-complete">
        <div class="modal-icon">${cat.icon}</div>
        <h2>${cat.name}</h2>
        <p class="modal-subtitle">Categoria concluída!</p>
        <p>Vocês responderam todas as perguntas de <strong>${cat.name}</strong>. Incrível!</p>
        <button class="btn-primary" onclick="this.closest('.modal-overlay').remove(); game.showMenu();">
          Voltar ao Menu
        </button>
      </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('visible'), 10);
    audio.playSfx('achievement');
    particles.confettiBurst(60);
  }

  // ---- SPECIAL CARDS ----

  openRandomSpecialCard() {
    const card = SPECIAL_CARDS[Math.floor(Math.random() * SPECIAL_CARDS.length)];
    this.openSpecialCard(card);
  }

  openSpecialCard(card) {
    this.state.specialCardsOpened++;
    this.showScreen('screen-special-card');
    document.getElementById('sc-icon').textContent = card.icon;
    document.getElementById('sc-title').textContent = card.title;
    document.getElementById('sc-text').textContent = card.text;
    document.getElementById('sc-action').textContent = `✨ ${card.action}`;
    audio.playSfx('card-reveal');
    audio.startAmbient('faith');
    this._checkAchievements();
  }

  closeSpecialCard() {
    audio.playSfx('transition');
    this.showMenu();
  }

  // ---- TIMELINE ----

  showTimeline() {
    this.state.timelineVisited = true;
    this.showScreen('screen-timeline');
    audio.startAmbient('faith');
    this._renderTimeline();
    this._checkAchievements();
  }

  _renderTimeline() {
    const container = document.getElementById('timeline-container');
    container.innerHTML = '';

    TIMELINE.forEach((entry, i) => {
      const div = document.createElement('div');
      div.className = `timeline-entry year-${entry.year}`;
      div.style.animationDelay = `${i * 0.1}s`;

      const photoHtml = entry.photos.length > 0
        ? `<div class="timeline-photos">
            ${entry.photos.slice(0, 3).map(p =>
              `<div class="tl-photo" style="background-image:url('${encodePhotoPath(p)}')"></div>`
            ).join('')}
           </div>`
        : '';

      const detailsHtml = entry.details.map(d => `<li>${d}</li>`).join('');

      div.innerHTML = `
        <div class="timeline-dot" style="background:${entry.color}">
          <span>${entry.icon}</span>
        </div>
        <div class="timeline-card" style="border-left: 3px solid ${entry.color}">
          <div class="timeline-year-badge" style="background:${entry.color}">${entry.period}</div>
          <h3 class="timeline-title">Ano ${entry.year} — ${entry.title}</h3>
          ${photoHtml}
          <p class="timeline-summary">${entry.summary}</p>
          <ul class="timeline-details">${detailsHtml}</ul>
          <div class="timeline-message" style="color:${entry.color}">
            <span class="quote-mark">"</span>${entry.message}<span class="quote-mark">"</span>
          </div>
          <button class="btn-relembrar" onclick="game._rememberYear(${entry.year})"
                  style="border-color:${entry.color}; color:${entry.color}">
            Relembrar ♥
          </button>
        </div>
      `;
      container.appendChild(div);

      // Animate in
      setTimeout(() => div.classList.add('visible'), i * 150 + 100);
    });
  }

  _rememberYear(year) {
    const entry = TIMELINE.find(e => e.year === year);
    if (!entry) return;
    audio.playSfx('heart');
    particles.heartBurst(window.innerWidth / 2, window.innerHeight / 2, 15);

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    const photoHtml = entry.photos.length > 0
      ? `<div class="modal-photo-gallery">
          ${entry.photos.map(p =>
            `<img src="${encodePhotoPath(p)}" alt="Foto do Ano ${entry.year}" loading="lazy">`
          ).join('')}
         </div>`
      : '';

    modal.innerHTML = `
      <div class="modal-content remember-modal">
        <div class="remember-year" style="color:${entry.color}">${entry.icon} Ano ${entry.year} — ${entry.period}</div>
        <h2>${entry.title}</h2>
        ${photoHtml}
        <p class="remember-summary">${entry.summary}</p>
        <div class="remember-message" style="border-color:${entry.color}">
          "${entry.message}"
        </div>
        <button class="btn-primary" onclick="this.closest('.modal-overlay').remove()">
          Fechar com Amor ♥
        </button>
      </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('visible'), 10);
  }

  // ---- GALLERY ----

  showGallery() {
    this.showScreen('screen-gallery');
    this._renderGallery();
  }

  _renderGallery() {
    const container = document.getElementById('gallery-container');
    container.innerHTML = '';

    const sections = [
      { label: 'Anos 3-4 (2018–2019)', photos: PHOTOS.year3, icon: '💍' },
      { label: 'Ano do Casamento (2020)', photos: PHOTOS.year4, icon: '🕊️' },
      { label: 'Primeiro Ano Casados (2021)', photos: PHOTOS.year5, icon: '🏠' },
      { label: '10 Anos (2026)', photos: PHOTOS.year10, icon: '💑' },
    ];

    sections.forEach(section => {
      if (section.photos.length === 0) return;
      const sec = document.createElement('div');
      sec.className = 'gallery-section';
      sec.innerHTML = `<h3 class="gallery-section-title">${section.icon} ${section.label}</h3>`;
      const grid = document.createElement('div');
      grid.className = 'gallery-grid';
      section.photos.forEach(photoPath => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `<img src="${encodePhotoPath(photoPath)}" alt="Nossa foto" loading="lazy">`;
        item.addEventListener('click', () => this._openPhotoModal(photoPath));
        grid.appendChild(item);
      });
      sec.appendChild(grid);
      container.appendChild(sec);
    });
  }

  _openPhotoModal(photoPath) {
    const modal = document.createElement('div');
    modal.className = 'photo-modal-overlay';
    modal.innerHTML = `
      <div class="photo-modal">
        <img src="${encodePhotoPath(photoPath)}" alt="Nossa foto">
        <button class="photo-modal-close" onclick="this.closest('.photo-modal-overlay').remove()">✕</button>
      </div>
    `;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('visible'), 10);
    audio.playSfx('heart');
  }

  // ---- ACHIEVEMENTS ----

  showAchievements() {
    this.showScreen('screen-achievements');
    this._renderAchievements();
  }

  _renderAchievements() {
    const grid = document.getElementById('achievements-grid');
    grid.innerHTML = '';
    ACHIEVEMENTS.forEach(ach => {
      const unlocked = this.state.achievements.includes(ach.id);
      const div = document.createElement('div');
      div.className = `achievement-item ${unlocked ? 'unlocked' : 'locked'}`;
      div.innerHTML = `
        <div class="ach-icon">${unlocked ? ach.icon : '🔒'}</div>
        <div class="ach-info">
          <div class="ach-name">${unlocked ? ach.name : '???'}</div>
          <div class="ach-desc">${unlocked ? ach.description : 'Continue jogando para desbloquear'}</div>
        </div>
      `;
      grid.appendChild(div);
    });
  }

  _checkAchievements() {
    ACHIEVEMENTS.forEach(ach => {
      if (!this.state.achievements.includes(ach.id)) {
        if (ach.condition(this.state)) {
          this.state.achievements.push(ach.id);
          this._showAchievementToast(ach);
        }
      }
    });
  }

  _showAchievementToast(ach) {
    audio.playSfx('achievement');
    const toast = document.getElementById('achievement-toast');
    document.getElementById('toast-achievement-name').textContent = ach.name;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  // ---- FINAL SCREEN ----

  showFinal() {
    this.showScreen('screen-final');
    const { player1, player2, score, questionsAnswered, achievements } = this.state;

    document.getElementById('final-title').textContent =
      `${player1} & ${player2} — 10 Anos de Amor!`;
    document.getElementById('final-score').textContent = score.toLocaleString('pt-BR');
    document.getElementById('final-questions').textContent = questionsAnswered;
    document.getElementById('final-achievements').textContent = achievements.length;
    document.getElementById('final-message').textContent =
      `${player1} e ${player2}, após 10 anos de histórias, desafios, lágrimas, vitórias, fé, milagres e amor, vocês continuam escolhendo um ao outro todos os dias. E essa é a maior vitória de todas.`;

    audio.startAmbient('celebration');
    particles.startConfettiRain();
    setTimeout(() => particles.stopConfettiRain(), 8000);
    audio.playSfx('confetti');
  }

  restart() {
    this.state = {
      player1: this.state.player1,
      player2: this.state.player2,
      score: 0,
      questionsAnswered: 0,
      questionsByCategory: {},
      categoriesPlayed: [],
      specialCardsOpened: 0,
      timelineVisited: false,
      achievements: [],
      currentCategory: null,
      currentQuestion: null,
      currentQuestionIndex: 0,
      cardFlipped: false,
      shuffledQuestions: {}
    };
    CATEGORIES.forEach(cat => {
      this.state.shuffledQuestions[cat.id] = [...cat.questions]
        .map((q, i) => ({ ...q, _originalIndex: i }))
        .sort(() => Math.random() - 0.5);
    });
    particles.stopConfettiRain();
    this.showMenu();
  }
}

// Helper: encode photo path for URL use
function encodePhotoPath(path) {
  return path.split('/').map(part => encodeURIComponent(part)).join('/');
}

// Initialize game
const game = new Game();

document.addEventListener('DOMContentLoaded', () => {
  game.init();

  // Button bindings
  document.getElementById('start-btn').addEventListener('click', () => game.startGame());
  document.getElementById('btn-timeline').addEventListener('click', () => game.showTimeline());
  document.getElementById('btn-achievements').addEventListener('click', () => game.showAchievements());
  document.getElementById('btn-gallery').addEventListener('click', () => game.showGallery());

  // Enter key on name inputs
  document.getElementById('player2-name').addEventListener('keydown', e => {
    if (e.key === 'Enter') game.startGame();
  });

  // Volume toggle
  document.getElementById('btn-volume').addEventListener('click', () => {
    const on = audio.toggleMute();
    document.getElementById('btn-volume').textContent = on ? '🔊' : '🔇';
    if (on && game.state.questionsAnswered >= 0) {
      audio.startAmbient('romantic');
    }
  });

  // Special card button in menu
  document.getElementById('btn-special-card').addEventListener('click', () => {
    game.openRandomSpecialCard();
  });
});
