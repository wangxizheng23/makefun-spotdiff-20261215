/**
 * Lightweight Web Audio API sound synthesizer (zero external audio files).
 */
export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _ensureCtx() {
    if (this.muted) return null;
    const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  _tone(freq, startOffset, duration, type = 'triangle', gainPeak = 0.14, freqEnd = null) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playFound(combo = 1) {
    const semitoneBoost = Math.pow(2, Math.min(combo - 1, 4) * 2 / 12);
    const root = 523.25 * semitoneBoost;
    this._tone(root, 0, 0.14, 'triangle', 0.15);
    this._tone(root * 1.25, 0.06, 0.18, 'triangle', 0.15);
    this._tone(root * 1.5, 0.12, 0.24, 'sine', 0.14);
  }

  playWrong() {
    this._tone(210, 0, 0.16, 'sawtooth', 0.1, 130);
    this._tone(160, 0.09, 0.2, 'triangle', 0.1, 105);
  }

  playHint() {
    this._tone(659.25, 0, 0.15, 'sine', 0.12);
    this._tone(987.77, 0.08, 0.28, 'sine', 0.12);
  }

  playClear() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this._tone(n, i * 0.08, 0.26, 'triangle', 0.14));
  }

  playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, i) => this._tone(n, i * 0.085, 0.34, 'triangle', 0.15));
  }

  playGameOver() {
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((n, i) => this._tone(n, i * 0.11, 0.28, 'sawtooth', 0.08));
  }
}
