// ============================================================
// AUDIO ENGINE - Web Audio API
// ============================================================

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientNodes = [];
    this.enabled = true;
    this.volume = 0.25;
    this.currentMood = null;
    this.scheduleTimeout = null;
  }

  init() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    } catch (e) {
      this.enabled = false;
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(v) {
    this.volume = v;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.3);
    }
  }

  toggleMute() {
    this.volume = this.volume > 0 ? 0 : 0.25;
    this.setVolume(this.volume);
    return this.volume > 0;
  }

  // Create a reverb convolver
  _createReverb(duration = 2, decay = 2) {
    const convolver = this.ctx.createConvolver();
    const rate = this.ctx.sampleRate;
    const length = rate * duration;
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let c = 0; c < 2; c++) {
      const channel = impulse.getChannelData(c);
      for (let i = 0; i < length; i++) {
        channel[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    convolver.buffer = impulse;
    return convolver;
  }

  // Play a single note with ADSR
  _playNote(freq, startTime, duration, gain = 0.15, waveType = 'sine') {
    if (!this.ctx || !this.enabled) return;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    const reverb = this._createReverb(1.5, 3);

    osc.type = waveType;
    osc.frequency.setValueAtTime(freq, startTime);

    // ADSR
    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.05);
    gainNode.gain.setTargetAtTime(gain * 0.7, startTime + 0.05, 0.2);
    gainNode.gain.setTargetAtTime(0, startTime + duration * 0.6, 0.3);

    osc.connect(gainNode);
    gainNode.connect(reverb);
    reverb.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 1);
  }

  // Romantic ambient chord progression (Am - F - C - G)
  _scheduleChordProgression(startTime, mood = 'romantic') {
    if (!this.ctx || !this.enabled) return;

    const progressions = {
      romantic: [
        // Am: A2, E3, A3, C4
        { freqs: [110, 164.81, 220, 261.63], duration: 3.5 },
        // F: F2, C3, F3, A3
        { freqs: [87.31, 130.81, 174.61, 220], duration: 3.5 },
        // C: C3, G3, C4, E4
        { freqs: [130.81, 196, 261.63, 329.63], duration: 3.5 },
        // G: G2, D3, G3, B3
        { freqs: [98, 146.83, 196, 246.94], duration: 3.5 },
      ],
      joy: [
        // C: C3, E3, G3, C4
        { freqs: [130.81, 164.81, 196, 261.63], duration: 2.5 },
        // G: G2, B2, D3, G3
        { freqs: [98, 123.47, 146.83, 196], duration: 2.5 },
        // Am: A2, C3, E3, A3
        { freqs: [110, 130.81, 164.81, 220], duration: 2.5 },
        // F: F2, A2, C3, F3
        { freqs: [87.31, 110, 130.81, 174.61], duration: 2.5 },
      ],
      faith: [
        // D: D3, F#3, A3, D4
        { freqs: [146.83, 185, 220, 293.66], duration: 4 },
        // Bm: B2, D3, F#3, B3
        { freqs: [123.47, 146.83, 185, 246.94], duration: 4 },
        // G: G2, B2, D3, G3
        { freqs: [98, 123.47, 146.83, 196], duration: 4 },
        // A: A2, C#3, E3, A3
        { freqs: [110, 138.59, 164.81, 220], duration: 4 },
      ],
      celebration: [
        // C: C3, E3, G3, C4
        { freqs: [130.81, 164.81, 196, 261.63], duration: 1.5 },
        // Am: A2, C3, E3, A3
        { freqs: [110, 130.81, 164.81, 220], duration: 1.5 },
        // F: F2, A2, C3, F3
        { freqs: [87.31, 110, 130.81, 174.61], duration: 1.5 },
        // G: G2, D3, G3, B3
        { freqs: [98, 146.83, 196, 246.94], duration: 1.5 },
      ]
    };

    const prog = progressions[mood] || progressions.romantic;
    let t = startTime;
    let totalDuration = 0;

    prog.forEach(chord => {
      chord.freqs.forEach((freq, i) => {
        const delay = i * 0.08; // arpeggiate slightly
        this._playNote(freq, t + delay, chord.duration, 0.08, 'sine');
        // Add a soft upper octave
        this._playNote(freq * 2, t + delay + 0.04, chord.duration * 0.8, 0.03, 'triangle');
      });
      t += chord.duration;
      totalDuration += chord.duration;
    });

    return totalDuration;
  }

  startAmbient(mood = 'romantic') {
    if (!this.ctx || !this.enabled) return;
    this.stopAmbient();
    this.currentMood = mood;

    const loop = () => {
      if (!this.enabled || this.currentMood !== mood) return;
      const duration = this._scheduleChordProgression(this.ctx.currentTime + 0.1, mood);
      this.scheduleTimeout = setTimeout(loop, (duration - 0.5) * 1000);
    };
    loop();
  }

  stopAmbient() {
    this.currentMood = null;
    if (this.scheduleTimeout) {
      clearTimeout(this.scheduleTimeout);
      this.scheduleTimeout = null;
    }
  }

  // Sound effects
  playSfx(type) {
    if (!this.ctx || !this.enabled) return;
    this.resume();
    const t = this.ctx.currentTime;

    if (type === 'flip') {
      this._playNote(440, t, 0.15, 0.2, 'sine');
      this._playNote(550, t + 0.08, 0.15, 0.15, 'sine');
    } else if (type === 'success') {
      [523.25, 659.25, 783.99].forEach((f, i) => {
        this._playNote(f, t + i * 0.12, 0.3, 0.2, 'sine');
      });
    } else if (type === 'achievement') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this._playNote(f, t + i * 0.1, 0.4, 0.25, 'triangle');
      });
    } else if (type === 'skip') {
      this._playNote(330, t, 0.2, 0.1, 'sine');
      this._playNote(220, t + 0.1, 0.2, 0.1, 'sine');
    } else if (type === 'transition') {
      this._playNote(440, t, 0.3, 0.15, 'sine');
      this._playNote(440, t + 0.05, 0.3, 0.1, 'triangle');
    } else if (type === 'confetti') {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      notes.forEach((f, i) => {
        this._playNote(f, t + i * 0.08, 0.5, 0.18, 'sine');
      });
    } else if (type === 'heart') {
      this._playNote(880, t, 0.15, 0.12, 'sine');
      this._playNote(1108.73, t + 0.15, 0.15, 0.1, 'sine');
    } else if (type === 'card-reveal') {
      this._playNote(293.66, t, 0.1, 0.15, 'triangle');
      this._playNote(369.99, t + 0.1, 0.1, 0.15, 'triangle');
      this._playNote(440, t + 0.2, 0.2, 0.15, 'triangle');
    }
  }
}

const audio = new AudioEngine();
