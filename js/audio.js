window.Adilou = window.Adilou || {};

window.Adilou.Audio = {
  ctx: null,
  soundEnabled: true,
  voiceEnabled: true,

  init() {
    try {
      const prefs = JSON.parse(localStorage.getItem('adilou_prefs_v1') || '{}');
      if (typeof prefs.soundEnabled === 'boolean') this.soundEnabled = prefs.soundEnabled;
      if (typeof prefs.voiceEnabled === 'boolean') this.voiceEnabled = prefs.voiceEnabled;
    } catch (_) {
      // ignore
    }
    const unlock = () => {
      this.ensureCtx();
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('touchstart', unlock, true);
    };
    window.addEventListener('pointerdown', unlock, true);
    window.addEventListener('touchstart', unlock, true);
  },

  savePrefs() {
    try {
      localStorage.setItem('adilou_prefs_v1', JSON.stringify({
        soundEnabled: this.soundEnabled,
        voiceEnabled: this.voiceEnabled
      }));
    } catch (_) {
      // ignore
    }
  },

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    this.savePrefs();
    if (this.soundEnabled) this.playClick();
    return this.soundEnabled;
  },

  toggleVoice() {
    this.voiceEnabled = !this.voiceEnabled;
    this.savePrefs();
    if (!this.voiceEnabled) this.stopSpeech();
    return this.voiceEnabled;
  },

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.16, delay = 0) {
    if (!this.soundEnabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  },

  playClick() {
    this.playTone(540, 0.07, 'triangle', 0.11);
  },

  playPop() {
    if (!this.soundEnabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.09);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  },

  playFlip() {
    this.playTone(420, 0.08, 'sine', 0.1);
  },

  playSuccess() {
    this.playTone(523.25, 0.12, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.16, 0.08);
    this.playTone(783.99, 0.22, 'triangle', 0.18, 0.16);
  },

  playError() {
    // Soft gentle boing, never harsh for kids
    this.playTone(290, 0.14, 'sine', 0.13, 0);
    this.playTone(240, 0.22, 'sine', 0.12, 0.1);
  },

  playWater() {
    this.playTone(660, 0.09, 'sine', 0.1, 0);
    this.playTone(820, 0.09, 'sine', 0.1, 0.07);
    this.playTone(980, 0.12, 'sine', 0.1, 0.14);
  },

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const delays = [0, 0.1, 0.2, 0.3, 0.44, 0.56];
    const durs = [0.12, 0.12, 0.12, 0.16, 0.12, 0.38];
    notes.forEach((n, i) => this.playTone(n, durs[i], 'triangle', 0.18, delays[i]));
  },

  playNote(freq, duration = 0.45) {
    if (!this.soundEnabled) return;
    this.playTone(freq, duration, 'triangle', 0.22, 0);
    this.playTone(freq * 2, duration * 0.55, 'sine', 0.06, 0);
  },

  speak(text, force = false) {
    if (!text) return;
    if (!this.voiceEnabled && !force) return;
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const clean = String(text).replace(/[🎨🏠🔭🌿🧩🌻🎪⭐☀️🎟️🎉💡🔊🗣️]/g, '').trim();
      if (!clean) return;
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'fr-FR';
      utter.rate = 0.96;
      utter.pitch = 1.08;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // SpeechSynthesis can fail on headless/unsupported browsers; never block gameplay
    }
  },

  stopSpeech() {
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (_) {
      // ignore
    }
  }
};
