// ============================================================
// PARTICLE SYSTEM - Hearts, Confetti, Stars
// ============================================================

class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.animFrame = null;
    this.active = false;
    this._resize();
    window.addEventListener('resize', () => this._resize());
  }

  _resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  _createHeart(x, y, opts = {}) {
    return {
      type: 'heart',
      x: x || Math.random() * this.canvas.width,
      y: y || this.canvas.height + 20,
      size: opts.size || (Math.random() * 20 + 8),
      speedX: (Math.random() - 0.5) * 1.5,
      speedY: -(Math.random() * 2 + 1),
      opacity: opts.opacity || 1,
      fade: opts.fade || 0.005,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.04,
      color: opts.color || ['#e74c3c', '#c9a84c', '#f4b8c8', '#8b1a2a'][Math.floor(Math.random() * 4)],
      life: 1
    };
  }

  _createConfetti(x, y) {
    return {
      type: 'confetti',
      x: x || Math.random() * this.canvas.width,
      y: y || -10,
      w: Math.random() * 12 + 4,
      h: Math.random() * 6 + 2,
      speedX: (Math.random() - 0.5) * 4,
      speedY: Math.random() * 4 + 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2,
      opacity: 1,
      fade: 0.003,
      color: ['#c9a84c', '#e74c3c', '#f4b8c8', '#3498db', '#2ecc71', '#9b59b6', '#f39c12'][Math.floor(Math.random() * 7)],
      life: 1
    };
  }

  _createStar(x, y) {
    return {
      type: 'star',
      x: x || Math.random() * this.canvas.width,
      y: y || Math.random() * this.canvas.height,
      size: Math.random() * 3 + 1,
      opacity: Math.random(),
      fadeDir: Math.random() > 0.5 ? 1 : -1,
      fadeSpeed: Math.random() * 0.02 + 0.005,
      color: '#c9a84c',
      life: 1
    };
  }

  _drawHeart(p) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    const s = p.size / 10;
    ctx.moveTo(0, -3 * s);
    ctx.bezierCurveTo(3.5 * s, -6 * s, 7 * s, -1 * s, 0, 3 * s);
    ctx.bezierCurveTo(-7 * s, -1 * s, -3.5 * s, -6 * s, 0, -3 * s);
    ctx.fill();
    ctx.restore();
  }

  _drawConfetti(p) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }

  _drawStar(p) {
    const { ctx } = this;
    ctx.save();
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _update() {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    this.particles = this.particles.filter(p => p.life > 0 || p.type === 'star');

    this.particles.forEach(p => {
      if (p.type === 'heart') {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;
        p.speedX += (Math.random() - 0.5) * 0.1;
        p.life -= p.fade;
        if (p.y < -50) p.life = 0;
        this._drawHeart(p);
      } else if (p.type === 'confetti') {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;
        p.speedY += 0.05; // gravity
        p.life -= p.fade;
        if (p.y > canvas.height + 20) p.life = 0;
        this._drawConfetti(p);
      } else if (p.type === 'star') {
        p.opacity += p.fadeDir * p.fadeSpeed;
        if (p.opacity >= 1) { p.opacity = 1; p.fadeDir = -1; }
        if (p.opacity <= 0.1) { p.opacity = 0.1; p.fadeDir = 1; }
        this._drawStar(p);
      }
    });

    if (this.active || this.particles.length > 0) {
      this.animFrame = requestAnimationFrame(() => this._update());
    }
  }

  startLoop() {
    if (this.active) return;
    this.active = true;
    this._update();
  }

  stopLoop() {
    this.active = false;
  }

  // Add ambient floating hearts in background
  startAmbientHearts() {
    this.stopAmbientHearts();
    // Add stars background
    for (let i = 0; i < 30; i++) {
      this.particles.push(this._createStar());
    }
    this.startLoop();
    this._ambientInterval = setInterval(() => {
      if (Math.random() > 0.4) {
        this.particles.push(this._createHeart(
          Math.random() * window.innerWidth,
          window.innerHeight + 20,
          { size: Math.random() * 15 + 5, fade: 0.003, opacity: 0.3 + Math.random() * 0.4 }
        ));
      }
    }, 1200);
  }

  stopAmbientHearts() {
    if (this._ambientInterval) {
      clearInterval(this._ambientInterval);
      this._ambientInterval = null;
    }
  }

  // Burst of hearts at position
  heartBurst(x, y, count = 10) {
    this.startLoop();
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        this.particles.push(this._createHeart(
          x + (Math.random() - 0.5) * 60,
          y + (Math.random() - 0.5) * 60,
          { size: Math.random() * 25 + 10, fade: 0.01, opacity: 1 }
        ));
      }, i * 50);
    }
  }

  // Confetti explosion for celebrations
  confettiBurst(count = 150) {
    this.startLoop();
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        this.particles.push(this._createConfetti(
          Math.random() * window.innerWidth,
          -10
        ));
      }, i * 20);
    }
  }

  // Continuous confetti rain
  startConfettiRain() {
    this.confettiBurst(200);
    this._confettiInterval = setInterval(() => {
      this.confettiBurst(30);
    }, 1500);
  }

  stopConfettiRain() {
    if (this._confettiInterval) {
      clearInterval(this._confettiInterval);
      this._confettiInterval = null;
    }
  }

  clear() {
    this.particles = this.particles.filter(p => p.type === 'star');
  }
}

const particles = new ParticleSystem('particle-canvas');
