// Procedural 1986 Web Audio Synthesizer: 56k Dial-Up Modem Handshake, Mechanical Keys, CRT Hum & Arcade SFX

export class RetroSynth {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  tone(freq, dur, type = "square", gain = 0.06, delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.01);
  }

  // Authentic 1986 V.34 56k Dial-Up Handshake Sequence (~2.2s)
  dialModem() {
    const ctx = this.ensure();
    if (!ctx) return;
    // 1. Dial tone + DTMF digits
    const dtmf = [697, 770, 852, 941, 770, 852, 697];
    dtmf.forEach((f, i) => {
      this.tone(f, 0.08, "sine", 0.05, i * 0.11);
      this.tone(f * 1.62, 0.08, "sine", 0.04, i * 0.11);
    });
    // 2. Carrier answer screech + V.34 negotiation chirps
    this.tone(2100, 0.35, "sine", 0.06, 0.85);
    this.tone(1800, 0.14, "sawtooth", 0.045, 1.22);
    this.tone(2400, 0.16, "sawtooth", 0.045, 1.38);
    // 3. White-noise data burst
    const len = Math.floor(ctx.sampleRate * 0.45);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * 0.14;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1650;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.08, ctx.currentTime + 1.56);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.02);
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(ctx.currentTime + 1.56);
    // 4. Connected chime
    this.tone(880, 0.12, "triangle", 0.06, 2.05);
    this.tone(1320, 0.18, "triangle", 0.06, 2.18);
  }

  keyClick() {
    this.tone(1200 + Math.random() * 300, 0.022, "square", 0.022);
  }

  beep() {
    this.tone(980, 0.08, "square", 0.04);
  }

  laser() {
    const ctx = this.ensure();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(920, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.09);
    g.gain.setValueAtTime(0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.095);
    osc.connect(g).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  }

  explode() {
    this.tone(140, 0.16, "sawtooth", 0.07);
    this.tone(90, 0.22, "square", 0.05, 0.04);
  }
}

// V2 Addition: Procedural 8-Bit Retro Chiptune / Synthwave Loop
RetroSynth.prototype.toggleMusic = function () {
  if (this._musicTimer) {
    clearInterval(this._musicTimer);
    this._musicTimer = null;
    return false;
  }
  const notes = [220, 261.6, 329.6, 392, 329.6, 261.6, 196, 246.9, 293.7, 392, 329.6, 293.7, 174.6, 220, 261.6, 329.6];
  let step = 0;
  this._musicTimer = setInterval(() => {
    if (!this.enabled) return;
    const f = notes[step % notes.length];
    this.tone(f, 0.14, "triangle", 0.032);
    if (step % 4 === 0) this.tone(f / 2, 0.22, "square", 0.02);
    step += 1;
  }, 190);
  return true;
};
