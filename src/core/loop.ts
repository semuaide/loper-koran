/** Loop langkah tetap: simulasi 60 Hz terpisah dari render. */
export class FixedLoop {
  private acc = 0;
  private last = 0;
  private raf = 0;
  minFrameMs = 0;
  frameTimes: number[] = [];
  constructor(private step: (dt: number) => void, private render: (dt: number) => void, private dt = 1 / 60) {}
  start() {
    this.last = performance.now();
    const tick = (now: number) => {
      this.raf = requestAnimationFrame(tick);
      const ms = now - this.last;
      if (ms < this.minFrameMs - 2) return;
      this.last = now;
      const delta = Math.min(ms / 1000, 0.1);
      this.frameTimes.push(ms);
      if (this.frameTimes.length > 120) this.frameTimes.shift();
      this.acc += delta;
      while (this.acc >= this.dt) { this.step(this.dt); this.acc -= this.dt; }
      this.render(delta);
    };
    this.raf = requestAnimationFrame(tick);
  }
  stop() { cancelAnimationFrame(this.raf); }
}
