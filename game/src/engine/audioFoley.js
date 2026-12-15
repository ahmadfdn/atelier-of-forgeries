// Zero-asset Web Audio API foley synthesizer for Atelier of Forgeries.

export class AudioFoley {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  unlock() {
    if (this.muted) return;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx();
        } catch {
          this.ctx = null;
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playFind(streak = 1) {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const baseFreq = 523.25 * Math.pow(1.06, Math.min(6, Math.max(0, streak - 1)));
    this._tone(baseFreq, now, 0.16, 'triangle', 0.14);
    this._tone(baseFreq * 1.5, now + 0.055, 0.24, 'sine', 0.12);
  }

  playMiss() {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    this._tone(165, now, 0.18, 'sawtooth', 0.09, 110);
  }

  playHint() {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    this._tone(698.46, now, 0.14, 'sine', 0.1);
    this._tone(880, now + 0.08, 0.22, 'sine', 0.09);
  }

  playComplete(victory) {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = victory ? [523.25, 659.25, 783.99, 1046.5] : [349.23, 293.66, 220.0];
    notes.forEach((freq, idx) => {
      this._tone(freq, now + idx * 0.09, 0.28, 'triangle', 0.12);
    });
  }

  _tone(freq, startTime, duration, type, gainPeak, endFreq = null) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}
