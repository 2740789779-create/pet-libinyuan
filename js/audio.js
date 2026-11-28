/* Tiny WebAudio helpers — all sounds are synthesised, no assets. */

const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5];

export class PetSound {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.padGain = null;
    this.muted = false;
    this.step = 0;
    this.lastNoteAt = 0;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      this.master.connect(this.ctx.destination);
      this.buildPad();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return true;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) {
      this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.06);
    }
  }

  /** soft glass bell */
  bell(freq, { when = 0, dur = 1.25, gain = 0.09 } = {}) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + when;
    const out = this.ctx.createGain();
    out.gain.setValueAtTime(0.0001, t0);
    out.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    out.connect(this.master);

    const partials = [
      { m: 1, g: 1, d: 1 },
      { m: 2.004, g: 0.32, d: 0.62 },
      { m: 3.02, g: 0.12, d: 0.34 },
    ];
    for (const p of partials) {
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq * p.m;
      const g = this.ctx.createGain();
      g.gain.value = p.g;
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * p.d);
      o.connect(g).connect(out);
      o.start(t0);
      o.stop(t0 + dur + 0.05);
    }
  }

  /** rising pentatonic sparkle while petting */
  petNote(intensity = 1) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastNoteAt < 0.16) return;
    this.lastNoteAt = now;
    const idx = Math.min(PENTA.length - 1, this.step);
    const f = PENTA[idx] * (1 + (Math.random() - 0.5) * 0.006);
    this.bell(f, { dur: 1.1, gain: 0.055 + 0.035 * intensity });
    this.step = Math.min(PENTA.length - 1, this.step + 1);
  }

  resetScale() { this.step = 0; }

  chime() {
    this.bell(659.25, { dur: 1.0, gain: 0.07 });
    this.bell(987.77, { when: 0.1, dur: 1.3, gain: 0.06 });
  }

  tap() {
    this.bell(1046.5, { dur: 0.5, gain: 0.045 });
  }

  /** warm low pad that swells while she is being petted */
  buildPad() {
    if (!this.ctx || this.padGain) return;
    const ctx = this.ctx;
    const pad = ctx.createGain();
    pad.gain.value = 0.0001;
    pad.connect(this.master);

    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 620;
    filt.Q.value = 0.6;
    filt.connect(pad);

    const freqs = [130.81, 196.0, 261.63, 329.63];
    for (let i = 0; i < freqs.length; i++) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freqs[i] * (i % 2 ? 1.003 : 0.997);
      const g = ctx.createGain();
      g.gain.value = 0.24 / (i + 1.2);
      o.connect(g).connect(filt);
      o.start();
    }
    // gentle tremolo, like a purr
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 5.2;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.014;
    lfo.connect(lfoGain).connect(pad.gain);
    lfo.start();

    this.padGain = pad;
  }

  padOn(level = 0.05) {
    if (!this.ctx || !this.padGain) return;
    this.padGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.padGain.gain.setTargetAtTime(level, this.ctx.currentTime, 0.18);
  }

  padOff() {
    if (!this.ctx || !this.padGain) return;
    this.padGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.22);
  }
}
