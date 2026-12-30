export interface InputHandlers {
  drag(dx: number): void; step(dir: number): void; up(): void; down(): void;
  tap(side: number, upper: boolean, held: boolean): void;
  action(dir: number, held?: boolean): void; hold?(on: boolean): void; aim(dir: number): void; secondary(): void; pause(): void;
}
interface Ptr { x0: number; y0: number; lx: number; t0: number; mode: "none" | "h" | "v"; side: number }

/** Input multisentuh berbasis pointerId. */
export class Input {
  enabled = false; leftHanded = false;
  private ptrs = new Map<number, Ptr>();
  private btn: { id: number; x0: number; dir: number; t0: number } | null = null; private holdTimer = 0;
  constructor(area: HTMLElement, actionBtn: HTMLElement, secBtn: HTMLElement, private h: InputHandlers) {
    area.addEventListener("pointerdown", (e) => {
      if (!this.enabled) return;
      e.preventDefault(); try { area.setPointerCapture(e.pointerId); } catch { /* */ }
      let side = e.clientX > innerWidth / 2 ? 1 : -1; if (this.leftHanded) side = -side;
      this.ptrs.set(e.pointerId, { x0: e.clientX, y0: e.clientY, lx: e.clientX, t0: performance.now(), mode: "none", side });
    });
    area.addEventListener("pointermove", (e) => {
      const p = this.ptrs.get(e.pointerId); if (!p || !this.enabled) return;
      const dx = e.clientX - p.x0, dy = e.clientY - p.y0;
      if (p.mode === "none") {
        if (Math.abs(dy) > 28 && Math.abs(dy) > Math.abs(dx) * 1.2) { p.mode = "v"; dy < 0 ? h.up() : h.down(); return; }
        if (Math.abs(dx) > 12) p.mode = "h";
      }
      if (p.mode === "h") {
        h.drag(e.clientX - p.lx); p.lx = e.clientX;
        if (Math.abs(dy) > 45) { dy < 0 ? h.up() : h.down(); p.y0 = e.clientY; }
      }
    });
    const end = (e: PointerEvent, cancel: boolean) => {
      const p = this.ptrs.get(e.pointerId); if (!p) return; this.ptrs.delete(e.pointerId);
      if (!cancel && this.enabled && p.mode === "none") h.tap(p.side, p.y0 < innerHeight * 0.5, performance.now() - p.t0 > 400);
    };
    area.addEventListener("pointerup", (e) => end(e, false));
    area.addEventListener("pointercancel", (e) => end(e, true));

    actionBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault(); e.stopPropagation(); if (!this.enabled) return;
      try { actionBtn.setPointerCapture(e.pointerId); } catch { /* */ }
      this.btn = { id: e.pointerId, x0: e.clientX, dir: 0, t0: performance.now() };
      clearTimeout(this.holdTimer); this.holdTimer = window.setTimeout(() => { if (this.btn) { actionBtn.classList.add("lob"); h.hold?.(true); } }, 400); actionBtn.classList.add("down");
    });
    actionBtn.addEventListener("pointermove", (e) => {
      if (!this.btn || this.btn.id !== e.pointerId) return;
      const dx = e.clientX - this.btn.x0; this.btn.dir = Math.abs(dx) > 26 ? Math.sign(dx) : 0;
      actionBtn.dataset.dir = String(this.btn.dir); h.aim(this.btn.dir);
    });
    const bend = (e: PointerEvent, cancel: boolean) => {
      if (!this.btn || this.btn.id !== e.pointerId) return;
      const d = this.btn.dir, held = performance.now() - this.btn.t0 >= 400; this.btn = null; clearTimeout(this.holdTimer); actionBtn.classList.remove("lob"); h.hold?.(false); actionBtn.classList.remove("down"); actionBtn.dataset.dir = "0"; h.aim(0);
      if (!cancel && this.enabled) h.action(d, held);
    };
    actionBtn.addEventListener("pointerup", (e) => bend(e, false));
    actionBtn.addEventListener("pointercancel", (e) => bend(e, true));
    secBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); if (this.enabled) h.secondary(); });

    addEventListener("keydown", (e) => {
      if (e.code === "Escape" || e.code === "KeyP") { h.pause(); return; }
      if (!this.enabled || e.repeat) return;
      const map: Record<string, () => void> = {
        ArrowLeft: () => h.step(-1), KeyA: () => h.step(-1), ArrowRight: () => h.step(1), KeyD: () => h.step(1),
        ArrowUp: () => h.up(), KeyW: () => h.up(), ArrowDown: () => h.down(), KeyS: () => h.down(),
        Space: () => h.action(0), KeyE: () => h.action(0, true), KeyI: () => h.action(0, true), KeyJ: () => h.action(-1), KeyL: () => h.action(1), KeyB: () => h.secondary(), KeyK: () => h.secondary(),
      };
      if (map[e.code]) { e.preventDefault(); map[e.code](); }
    });
  }
  reset() { this.ptrs.clear(); this.btn = null; clearTimeout(this.holdTimer); document.getElementById("throwBtn")?.classList.remove("lob", "down"); this.h.hold?.(false); this.h.aim(0); }
}
