/** Audio sintetis Web Audio: musik dangdut-funk orisinal dan efek suara. */
export class Sound {
  ctx: AudioContext | null = null; private master!: GainNode; private music!: GainNode; private sfx!: GainNode; private noise!: AudioBuffer;
  musicOn = true; sfxOn = true; private timer = 0; private next = 0; private stepN = 0; intense = false;
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as any).webkitAudioContext; if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = 0.8; this.master.connect(this.ctx.destination);
      this.music = this.ctx.createGain(); this.music.connect(this.master);
      this.sfx = this.ctx.createGain(); this.sfx.connect(this.master);
      this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.apply(); this.next = this.ctx.currentTime + 0.1;
      this.timer = window.setInterval(() => this.schedule(), 60);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
  }
  apply() { if (!this.ctx) return; this.music.gain.value = this.musicOn ? 0.32 : 0; this.sfx.gain.value = this.sfxOn ? 0.7 : 0; }
  suspend() { void this.ctx?.suspend(); }
  resume() { if (this.ctx) { void this.ctx.resume(); this.next = this.ctx.currentTime + 0.05; } }
  dispose() { clearInterval(this.timer); }
  private tone(out: AudioNode, f: number, t: number, dur: number, type: OscillatorType = "sine", vol = 0.3, f2 = f) {
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.02);
  }
  private hiss(out: AudioNode, t: number, dur: number, freq: number, vol = 0.3, type: BiquadFilterType = "bandpass") {
    const c = this.ctx!, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = type; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 0.4); s.stop(t + dur + 0.02);
  }
  private schedule() {
    const c = this.ctx; if (!c || c.state !== "running") return;
    if (this.next < c.currentTime - 0.2) this.next = c.currentTime + 0.05;
    const spb = 60 / (this.intense ? 132 : 112) / 4;
    while (this.next < c.currentTime + 0.2) { if (this.musicOn) this.note(this.stepN, this.next, spb); this.next += spb; this.stepN++; }
  }
  private note(n: number, t: number, spb: number) {
    const i = n % 16, bar = Math.floor(n / 16) % 8, o = this.music;
    const roots = [57, 57, 62, 64, 57, 65, 62, 64]; const root = roots[bar];
    const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
    // kendang: tak-tak-dut
    if ([0, 3, 6, 10, 12].includes(i)) { this.tone(o, 320, t, 0.07, "triangle", 0.35, 240); this.hiss(o, t, 0.04, 2500, 0.15); }
    if ([7, 14].includes(i) || (i === 15 && bar % 2)) this.tone(o, 90, t, 0.25, "sine", 0.7, 150);
    if (i % 2 === 0) this.hiss(o, t, 0.03, 7000, 0.08, "highpass");
    // bas funk
    if ([0, 3, 6, 8, 11, 14].includes(i)) this.tone(o, hz(root - 24 + (i === 6 || i === 14 ? 12 : i === 11 ? 7 : 0)), t, spb * 1.6, "triangle", 0.55);
    // akor ketukan sela
    if (i % 4 === 2) for (const k of [0, root === 64 || root === 65 ? 4 : 3, 7]) this.tone(o, hz(root + k), t, spb, "square", 0.035);
    // melodi suling
    const mel = [12, -1, 15, -1, 14, 12, -1, 10, 7, -1, -1, 10, 12, -1, -1, -1, 14, -1, 15, 17, -1, 15, 14, -1, 12, -1, 10, -1, 7, -1, -1, -1];
    const m = mel[(n % 32)];
    if (bar >= 2 && m >= 0) this.tone(o, hz(57 + m), t, spb * 2.6, "sine", 0.22, hz(57 + m) * 1.005);
  }
  play(name: string) {
    const c = this.ctx; if (!c || !this.sfxOn || c.state !== "running") return;
    const t = c.currentTime, o = this.sfx;
    switch (name) {
      case "bell": for (const d of [0, 0.16]) { this.tone(o, 2100, t + d, 0.5, "sine", 0.25); this.tone(o, 3150, t + d, 0.35, "sine", 0.12); } break;
      case "throw": this.hiss(o, t, 0.18, 1800, 0.35); break;
      case "good": this.tone(o, 660, t, 0.1, "triangle", 0.3); this.tone(o, 990, t + 0.08, 0.2, "triangle", 0.3); this.tone(o, 140, t, 0.08, "square", 0.1); break;
      case "bad": this.tone(o, 220, t, 0.3, "sawtooth", 0.15, 140); break;
      case "coin": this.tone(o, 1320, t, 0.12, "square", 0.06, 1760); break;
      case "power": [523, 659, 784, 1047].forEach((f, i) => this.tone(o, f, t + i * 0.05, 0.12, "triangle", 0.25)); break;
      case "crash": this.hiss(o, t, 0.35, 600, 0.6, "lowpass"); this.tone(o, 160, t, 0.3, "square", 0.2, 50); break;
      case "bark": for (const d of [0, 0.22]) { this.tone(o, 420, t + d, 0.13, "sawtooth", 0.16, 220); this.hiss(o, t + d, 0.1, 900, 0.3); } break;
      case "becak": for (let i = 0; i < 4; i++) this.tone(o, 900 + (i % 2) * 200, t + i * 0.12, 0.06, "triangle", 0.06, 700); break;
      case "jump": this.tone(o, 300, t, 0.15, "sine", 0.2, 600); break;
      case "splash": this.hiss(o, t, 0.3, 1200, 0.2); break;
      case "click": this.tone(o, 600, t, 0.05, "triangle", 0.2); break;
      case "warn": this.tone(o, 500, t, 0.12, "square", 0.08); this.tone(o, 500, t + 0.18, 0.12, "square", 0.08); break;
      case "win": [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(o, f, t + i * 0.11, 0.25, "triangle", 0.3)); break;
      case "lose": [440, 392, 330, 262].forEach((f, i) => this.tone(o, f, t + i * 0.18, 0.3, "triangle", 0.3)); break;
    }
  }
}
