import { I } from "./icons";
import { fmt, signed } from "../core/format";
import { POWERS, type PowerType } from "../game/defs";
import { CHASE_MAX, type Sim } from "../game/sim";

export class Hud {
  el: HTMLElement; private c: Record<string, string> = {}; private q: Record<string, HTMLElement> = {};
  private hintTimer = 0; private deltaTimer = 0; private flashP: { p: PowerType; until: number } | null = null;
  constructor(el: HTMLElement) {
    this.el = el;
    el.innerHTML = `<div id="flash"></div><div id="floats"></div>
    <div class="top"><div class="col"><div class="pill big">${I.roll}<span id="hPapers"></span></div>
      <div class="pill small" id="hLives"></div><div class="pill small">${I.home}<span id="hDel"></span></div><div class="pill small" id="hFake" hidden></div></div>
    <div class="col r"><div class="row"><div class="pill big scorebox"><div>${I.star}<span id="hScore"></span></div><span id="delta"></span></div><button id="pauseBtn" aria-label="Jeda">${I.pause}</button></div>
      <div class="pill small" id="combo" hidden></div><div class="pill small" id="hInfo" hidden></div></div></div>
    <div class="prog"><i id="hProg"></i></div>
    <div class="pill" id="bossbar" hidden><span id="hBoss"></span><div class="bar"><i id="hBossHp"></i></div></div>
    <div id="powers"></div><div id="hint"></div>
    <div class="ctrl" id="bellWrap"><button class="round" id="bellBtn" aria-label="Lonceng">${I.bell}<i id="bellCd"></i></button><span>LONCENG</span></div>
    <div class="ctrl" id="throwWrap"><button class="round" id="throwBtn" aria-label="Lempar">${I.news}</button><span id="hThrow">LEMPAR</span></div>`;
    el.querySelectorAll<HTMLElement>("[id]").forEach((e) => (this.q[e.id] = e));
  }
  get(id: string) { return this.q[id]; }
  private set(id: string, v: string, html = false) { if (this.c[id] === v) return; this.c[id] = v; if (html) this.q[id].innerHTML = v; else this.q[id].textContent = v; }
  reset() { this.c = {}; this.q.floats.innerHTML = ""; this.q.delta.textContent = ""; this.q.hint.classList.remove("on"); this.flashP = null; }
  hint(t: string, ms = 3200) { this.q.hint.textContent = t; this.q.hint.classList.add("on"); clearTimeout(this.hintTimer); this.hintTimer = window.setTimeout(() => this.q.hint.classList.remove("on"), ms); }
  score(pts: number, label: string, good: boolean, x: number, y: number) {
    const d = this.q.delta; d.textContent = pts ? signed(pts) : ""; d.classList.toggle("neg", !good);
    clearTimeout(this.deltaTimer); this.deltaTimer = window.setTimeout(() => (d.textContent = ""), 2500);
    const f = document.createElement("div"); f.className = "float" + (good ? "" : " neg");
    f.style.left = Math.max(80, Math.min(innerWidth - 80, x)) + "px"; f.style.top = Math.max(170, y) + "px";
    f.innerHTML = `${pts ? signed(pts) : ""}<small>${label}</small>`; this.q.floats.appendChild(f); setTimeout(() => f.remove(), 1100);
  }
  flash() { const f = this.q.flash; f.style.transition = "none"; f.style.opacity = "1"; requestAnimationFrame(() => { f.style.transition = "opacity .5s"; f.style.opacity = "0"; }); }
  power(p: PowerType, t: number) { if (!POWERS[p].dur) this.flashP = { p, until: t + 1.8 }; }
  update(s: Sim) {
    this.set("hPapers", s.boss?.id === "darto" ? "∞" : "x " + fmt(s.papers));
    this.set("hScore", fmt(s.score));
    this.set("hLives", Array.from({ length: s.maxLives }, (_, i) => `<span class="${i < s.lives ? "" : "off"}">${I.heart}</span>`).join(""), true);
    this.set("hDel", `${s.delivered}/${s.total} terkirim${s.delivered >= s.target ? " ✓" : ` · target ${s.target}`}`);
    this.q.combo.hidden = s.combo < 2; this.set("combo", `Kombo ${s.combo}${s.mult > 1 ? " · ×" + s.mult : ""}`);
    this.q.hProg.style.width = (s.progress * 100).toFixed(1) + "%";
    this.q.bellCd.style.height = Math.min(100, (s.bellCd / s.bellMax) * 100) + "%";
    this.q.hFake.hidden = !s.fakeTarget; if (s.fakeTarget) this.set("hFake", "Palsu " + s.fakes + "/" + s.fakeTarget);
    const R = s.level.rules;
    const info = R.chase ? Math.ceil(s.timeLeft) + " dtk · Jarak " + Math.ceil(s.chaseGap) + " m" : s.wind ? (s.wind > 0 ? "Angin →" : "← Angin") : s.zoneAt()?.type === "turunan" ? "Turunan" : "";
    this.q.hInfo.hidden = !info; this.set("hInfo", info); this.q.hInfo.classList.toggle("danger", !!R.chase && s.chaseGap < CHASE_MAX / 3);
    const b = s.boss; this.q.bossbar.hidden = !b;
    if (b) {
      const extra = b.riders.length ? "Bimo " + b.riders[0].hp + " · Bayu " + b.riders[1].hp : s.level.boss!.name + " · " + b.hp + "/" + b.max + (b.shield ? " · Payung " + b.shield : "") + (b.id === "timbul" && b.phase === 3 ? (s.ventOpen ? " · Terbuka!" : " · Tertutup") : "");
      this.set("hBoss", extra); this.q.hBossHp.style.width = (b.hp / b.max) * 100 + "%";
    }
    let ready: boolean, lob = false;
    if (b) { const t = s.bossTarget()!; ready = t.guard <= 0 && s.ventOpen && b.intro <= 0 && b.hp > 0 && Math.abs(t.x - s.x) < s.bossReach; }
    else {
      const a = s.aim(0, false), h = s.aim(0, true);
      lob = !!h?.house.high && !s.active.pelangi && (!a || !!a.house.high || a.result !== "box" || Math.abs(h.house.d - s.d - 8) < Math.abs(a.house.d - s.d - 8));
      ready = (lob ? h : a)?.result === "box";
    }
    this.set("hThrow", lob ? "TAHAN" : "LEMPAR");
    this.q.throwBtn.classList.toggle("high", lob);
    this.q.throwBtn.classList.toggle("ready", ready);
    this.q.bellBtn.classList.toggle("ready", !!R.fog && s.bellCd <= 0 && s.houses.some((h) => h.customer && !h.seen && h.state === "open" && h.d - s.d < 35));
    const act = Object.keys(s.active) as PowerType[];
    const list = [...act]; if (this.flashP && this.flashP.until > s.t) list.push(this.flashP.p);
    this.set("powers", list.map((p) => `<div class="pill small pw" data-p="${p}">${I[p]}<span>${POWERS[p].name}</span><i></i></div>`).join(""), true);
    for (const e of Array.from(this.q.powers.children) as HTMLElement[]) { const p = e.dataset.p as PowerType; (e.lastElementChild as HTMLElement).style.width = (POWERS[p].dur ? ((s.active[p] ?? 0) / POWERS[p].dur) * 100 : 0) + "%"; }
  }
}
