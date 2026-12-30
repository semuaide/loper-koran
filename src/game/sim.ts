import { LANE_W, laneX, MAILBOX_X, PORCH_X, BALCONY_Y, POWERS, type LevelDef, type PowerType, type EnemyType, type ObstacleType, type ZoneDef } from "./defs";
export interface House { id: number; d: number; side: number; customer: boolean; variant: number; state: "open" | "pending" | "box" | "porch" | "missed" | "wrong"; high?: boolean; fake?: boolean; seen?: boolean }
export type ActorType = EnemyType | ObstacleType | "gulungan" | "gunting" | "bola" | "tumpukan" | "bubur";
export interface Actor { id: number; type: ActorType; d: number; x: number; baseX: number; half: number; depth: number; mode: "idle" | "bark" | "chase" | "stop" | "done"; t: number; stopT: number; cross: boolean; hit: boolean; warn: number; gone: boolean; hp: number; tx: number; dir: number; pending: number }
export interface Pickup { id: number; kind: "koin" | PowerType; d: number; x: number; taken: boolean }
export interface Shot { id: number; t: number; dur: number; x0: number; d0: number; x1: number; d1: number; y1: number; arc: number; house?: House; result?: "box" | "porch" | "wrong" | "miss"; actor?: Actor; boss?: boolean; side: number; bend?: number; bounce?: boolean; y0?: number }
export interface Rider { x: number; tx: number; hp: number; max: number; guard: number; flash: number }
export interface Boss { id: string; x: number; tx: number; d: number; hp: number; max: number; phase: number; guard: number; moveT: number; atkT: number; atkN: number; intro: number; flash: number; dead: number; shield: number; riders: Rider[]; vent: number; packT: number }
export type GameEvent =
  | { k: "throw"; side: number } | { k: "score"; pts: number; x: number; d: number; label: string; good: boolean }
  | { k: "coin"; x: number; d: number } | { k: "power"; p: PowerType } | { k: "crash" } | { k: "shield" }
  | { k: "jump" } | { k: "duck" } | { k: "bell"; dogs: number } | { k: "bark" } | { k: "becak" } | { k: "hint"; text: string }
  | { k: "miss" } | { k: "bossStart" } | { k: "bossHit"; x: number; d: number } | { k: "bossBlock" } | { k: "bossPhase" } | { k: "bossDown" }
  | { k: "warn" } | { k: "startle"; x: number; d: number } | { k: "splash"; x: number; d: number; mud: boolean } | { k: "bump" } | { k: "end"; won: boolean };
export interface Aim { house: House; result: "box" | "porch" | "wrong" }
const RANGE_MIN = -2, RANGE_MAX = 17, SWEET_C = 8, SWEET_HALF = 5.2;
export const CHASE_MAX = 30;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const laneOf = (x: number) => clamp(Math.round(x / LANE_W) + 2, 0, 4);
const BOSS_SHOTS = new Set<ActorType>(["gulungan", "gunting", "bola", "tumpukan"]);
const LIGHT = new Set<ActorType>(["lubang", "jemuran", "skater", "anjing", "listrik", "palang", "bubur"]);

export class Sim {
  runId = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  t = 0; d = 0; x = 0; tx = 0; y = 0; vy = 0; duckT = 0; speed: number;
  lives: number; maxLives: number; invuln = 0; invulnDur: number;
  papers: number; score = 0; combo = 0; crashes = 0;
  boxes = 0; porches = 0; wrongs = 0; roadCoins = 0; jumps = 0; dogsStopped = 0; powersTaken = 0;
  fakes = 0; fakeTarget: number;
  bellCd = 0; bellMax: number; throwCd = 0; sweetHalf: number;
  slowT = 0; slowF = 1; chaseGap = 0; branch = 0;
  private wheel: number; private bellLv: number; private dbl: number;
  target: number; total: number; assist: boolean;
  houses: House[] = []; actors: Actor[] = []; pickups: Pickup[] = []; shots: Shot[] = [];
  zones: ZoneDef[];
  hints: { d: number; text: string }[] = [];
  active: Partial<Record<PowerType, number>> = {};
  events: GameEvent[] = [];
  boss: Boss | null = null;
  status: "run" | "won" | "lost" = "run";
  loseReason = "";
  private nid = 1; private seed: number; private lastZone: ZoneDef | null = null;

  constructor(public level: LevelDef, up: Record<string, number> = {}, lossStreak = 0) {
    const r = up.rangka ?? 0;
    this.wheel = up.roda ?? 0; this.bellLv = up.lonceng ?? 0; this.dbl = 0.1 * (up.ganda ?? 0);
    this.assist = lossStreak >= 2;
    this.maxLives = this.lives = level.rules.lives + (r >= 2 ? 1 : 0) + (r >= 4 ? 1 : 0) + (this.assist ? 1 : 0);
    this.invulnDur = level.rules.invulnSec + (r >= 1 ? 0.3 : 0) + (r >= 3 ? 0.3 : 0);
    this.bellMax = level.rules.bellCooldownSec - 0.4 * this.bellLv;
    this.total = level.layout.customers;
    this.target = level.objectives.find((o) => o.type === "deliver")!.target;
    this.fakeTarget = level.objectives.find((o) => o.type === "destroy_fake")?.target ?? 0;
    const fakeCount = level.entities.filter((e) => e.type === "palsu").length;
    this.papers = this.total + fakeCount + level.rules.sparePapers + 3 * (up.tas ?? 0) + (this.assist ? 4 : 0);
    this.sweetHalf = SWEET_HALF * (1 + 0.15 * (up.sarung ?? 0)) * (1 + 0.04 * this.wheel) * (this.assist ? 1.3 : 1);
    this.speed = level.layout.speed;
    this.seed = level.seed;
    this.zones = level.layout.zones ?? [];
    if (level.rules.chase) this.chaseGap = this.assist ? CHASE_MAX : 22;
    for (const e of level.entities) {
      const x = laneX(e.lane ?? 2);
      if (e.type === "rumah") this.houses.push({ id: this.nid++, d: e.d, side: e.side!, customer: !!e.customer, variant: e.variant ?? 0, state: "open", high: !!e.high });
      else if (e.type === "palsu") this.houses.push({ id: this.nid++, d: e.d, side: e.side!, customer: true, variant: 0, state: "open", fake: true });
      else if (e.type === "koin") this.pickups.push({ id: this.nid++, kind: "koin", d: e.d, x, taken: false });
      else if (e.type === "powerup") this.pickups.push({ id: this.nid++, kind: e.item as PowerType, d: e.d, x, taken: false });
      else if (e.type === "petunjuk") this.hints.push({ d: e.d, text: e.text! });
      else { const a = this.addActor(e.type as ActorType, e.d, e.lane ?? 2, e.lanes ?? 1, !!e.cross); if (e.dir) a.dir = e.dir; }
    }
    if (this.assist) this.hints.unshift({ d: 1, text: "Bantuan Bu Sinta: +1 nyawa dan +4 koran" });
  }
  private rnd() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }
  addActor(type: ActorType, d: number, lane: number, lanes = 1, cross = false): Actor {
    const n = type === "gerobak" ? 2 : lanes;
    const x = laneX(lane) + ((n - 1) * LANE_W) / 2;
    const half = n > 1 ? (n * LANE_W) / 2 - 0.15 : type === "becak" || type === "angkot" ? 0.7 : type === "lumpur" || type === "listrik" ? 0.55 : 0.5;
    const depth = type === "angkot" ? 1.8 : type === "lumpur" ? 1.6 : type === "becak" ? 1.2 : type === "lubang" || type === "listrik" ? 0.8 : type === "jemuran" || type === "palang" || type === "barikade" ? 0.3 : 0.6;
    const a: Actor = { id: this.nid++, type, d, x, baseX: x, half, depth, mode: "idle", t: 0, stopT: 0, cross, hit: false, warn: 0, gone: false, hp: type === "drone" ? 2 : 1, tx: x, dir: x > 0 ? -1 : 1, pending: 0 };
    if (type === "ayam") { a.dir = lane < 2 ? 1 : -1; a.x = -a.dir * 3.6; }
    this.actors.push(a);
    return a;
  }
  zoneAt(d = this.d) { return this.zones.find((z) => d >= z.from && d <= z.to) ?? null; }
  get wind() { const z = this.zoneAt(); return z?.type === "angin" ? z.dir ?? 1 : 0; }
  get limits(): [number, number] {
    const z = this.zoneAt();
    if (z?.type === "jembatan") return [-1.45, 1.45];
    if (z?.type === "cabang" && this.branch) return this.branch < 0 ? [-2.7, -1.15] : [1.15, 2.7];
    return [-2.7, 2.7];
  }
  get timeLeft() { return this.level.timeLimitSec ? Math.max(0, this.level.timeLimitSec + (this.assist ? 15 : 0) - this.t) : 0; }
  get delivered() { return this.boxes + this.porches; }
  get mult() { return this.combo >= 10 ? 3 : this.combo >= 5 ? 2 : 1; }
  get remaining() { return this.houses.filter((h) => h.customer && !h.fake && (h.state === "open" || h.state === "pending")).length; }
  get progress() { return Math.min(1, this.d / this.level.layout.length); }
  get stars() {
    if (this.status !== "won") return 0;
    if (this.delivered === this.total && this.crashes <= 2) return 3;
    return this.delivered / this.total >= 0.9 ? 2 : 1;
  }
  get wages() { return Math.max(0, this.boxes * 8 + this.porches * 4 + this.roadCoins * 2 + this.fakes * 10 - this.wrongs * 5); }
  visible(h: House) { return !this.level.rules.fog || !!h.seen || !!this.active.pelangi || h.state !== "open"; }

  // ---------- input ----------
  moveBy(dx: number) { const [a, b] = this.limits; this.tx = clamp(this.tx + dx, a, b); }
  laneStep(dir: number) { const [a, b] = this.limits; const l = clamp(Math.round(this.tx / LANE_W) + dir, -2, 2); this.tx = clamp(l * LANE_W, a, b); }
  jump() { if (this.status !== "run" || this.y > 0.01) return; this.vy = 7.2; this.y = 0.02; this.duckT = 0; this.jumps++; this.events.push({ k: "jump" }); }
  duck() { if (this.status !== "run") return; this.duckT = 1.0; if (this.y > 0) this.vy = Math.min(this.vy, -10); this.events.push({ k: "duck" }); }
  bell() {
    if (this.status !== "run" || this.bellCd > 0) return;
    this.bellCd = this.bellMax;
    let dogs = 0;
    for (const a of this.actors) {
      const rel = a.d - this.d;
      if (a.gone || rel <= -1 || rel >= 28) continue;
      if (a.type === "anjing") { a.stopT = this.level.rules.dogStopSec; a.mode = "chase"; dogs++; }
      else if (a.type === "skater" && this.bellLv >= 3) { a.mode = "stop"; a.tx = a.x < this.x ? -3.6 : 3.6; }
      else if (a.type === "ayam" && a.mode !== "stop") { a.mode = "stop"; a.dir = a.x < this.x ? -1 : 1; }
    }
    if (this.level.rules.fog) {
      this.bellCd = Math.min(this.bellMax, 1.2);
      for (const h of this.houses) if (h.customer && h.d - this.d > -3 && h.d - this.d < 60) h.seen = true;
    }
    this.dogsStopped += dogs;
    this.events.push({ k: "bell", dogs });
  }
  /** Angin menggeser titik bidik: melawan angin harus lebih dekat, searah angin lebih jauh. */
  sweetC(h: House) { return SWEET_C + this.wind * h.side * 3.5; }
  private classify(h: House): Aim["result"] {
    if (!h.customer) return "wrong";
    if (this.active.pelangi || h.fake) return "box";
    const w = this.wind;
    const half = this.sweetHalf * (w ? (w === h.side ? 1.1 : 0.8) : 1);
    return Math.abs(h.d - this.d - this.sweetC(h)) <= half ? "box" : "porch";
  }
  /** side 0 = pelanggan terdekat; -1/1 = rumah mana pun di sisi itu. */
  aim(side = 0, lob?: boolean): Aim | null {
    if (this.boss) return null;
    const rainbow = !!this.active.pelangi;
    let best: House | null = null, bd = 1e9;
    for (const h of this.houses) {
      if (h.state !== "open") continue;
      const rel = h.d - this.d;
      if (rel < RANGE_MIN || rel > RANGE_MAX + (rainbow ? 8 : 0)) continue;
      if ((side === 0 || rainbow) && !h.customer) continue;
      if (side !== 0 && h.side !== side && !rainbow) continue;
      if (!this.visible(h)) continue;
      let dist = Math.abs(rel - this.sweetC(h)) + (h.customer ? 0 : 100);
      if (this.fakeTarget && !h.fake && h.customer && rel < 5) dist -= 20;
      if (lob !== undefined && !rainbow && !!h.high !== lob) dist += lob ? 30 : 12;
      if (dist < bd) { bd = dist; best = h; }
    }
    return best ? { house: best, result: this.classify(best) } : null;
  }
  skaterAhead(): Actor | undefined {
    return this.actors.find((a) => (a.type === "skater" || a.type === "monyet" || a.type === "drone") && a.mode !== "stop" && !a.gone && !a.hit && a.hp > a.pending && a.d - this.d > 3 && a.d - this.d < (a.type === "drone" ? 26 : 16) && Math.abs(a.x - this.x) < (a.type === "drone" ? 3 : a.type === "monyet" ? 2.2 : 1.6));
  }
  throwPaper(side = 0, lob = false): boolean {
    if (this.status !== "run" || this.throwCd > 0) return false;
    if (this.boss) {
      if (this.boss.dead > 0 || this.boss.intro > 0) return false;
      if (this.boss.id !== "darto") {
        if (this.papers <= 0) { this.throwCd = 0.4; this.events.push({ k: "hint", text: "Tunggu kiriman koran dari Bu Sinta" }); return false; }
        this.papers--;
      }
      this.throwCd = 1 / this.level.boss!.maxThrowsPerSec;
      this.shots.push({ id: this.nid++, t: 0, dur: 0.3, x0: this.x, d0: this.d, x1: this.x, d1: this.boss.d, y1: this.boss.id === "timbul" ? 2.2 : 1.2, arc: 0.5, boss: true, side: 0 });
      this.events.push({ k: "throw", side: 0 });
      return true;
    }
    if (this.papers <= 0) { this.events.push({ k: "hint", text: "Koran habis!" }); return false; }
    const a = this.aim(side, lob);
    const sk = this.skaterAhead();
    if (sk && side === 0 && !lob && (!a || a.result !== "box" || (a.house.high && !this.active.pelangi) || (sk.type === "monyet" && sk.d - this.d < 10))) {
      this.papers--; this.throwCd = 0.25; sk.pending++;
      this.shots.push({ id: this.nid++, t: 0, dur: 0.3, x0: this.x, d0: this.d, x1: sk.x, d1: sk.d, y1: sk.type === "drone" ? 3 : 1.1, arc: 0.6, actor: sk, side: 0 });
      this.events.push({ k: "throw", side: 0 });
      return true;
    }
    if (!a && side === 0) { this.throwCd = 0.3; this.events.push({ k: "hint", text: this.level.rules.fog ? "Tunggu... bunyikan LONCENG untuk menemukan pelanggan" : "Tunggu garis bidik ke rumah pelanggan" }); return false; }
    if (a?.house.high && !lob && !this.active.pelangi) {
      this.throwCd = 0.3;
      this.events.push({ k: "hint", text: "Tahan LEMPAR sebentar lalu lepas untuk lemparan melambung" });
      return false;
    }
    this.papers--; this.throwCd = 0.25;
    const s = a ? a.house.side : side;
    const shot: Shot = { id: this.nid++, t: 0, dur: lob ? 0.6 : 0.42, x0: this.x, d0: this.d, x1: s * PORCH_X, d1: this.d + this.speed * 0.5, y1: 0.3, arc: lob ? 3 : 1.3, side: s, result: "miss", bend: this.wind * 3 };
    if (a) this.targetShot(shot, a.house, a.result);
    this.shots.push(shot);
    this.events.push({ k: "throw", side: s });
    return true;
  }
  private targetShot(shot: Shot, h: House, result: Aim["result"]) {
    h.state = "pending";
    shot.house = h; shot.result = result;
    if (h.high) { shot.x1 = h.side * 4.3; shot.d1 = h.d; shot.y1 = BALCONY_Y; shot.arc = 3; shot.dur = 0.6; return; }
    shot.x1 = h.side * (result === "porch" ? PORCH_X : MAILBOX_X);
    shot.d1 = h.d + (result === "porch" ? 1.2 : 0);
    shot.y1 = result === "porch" ? 0.4 : h.fake ? 0.9 : 1.3;
  }
  private land(s: Shot) {
    if (s.boss && this.boss) { this.landBoss(s); return; }
    if (s.actor) {
      const a = s.actor; a.pending--;
      if (a.gone || a.mode === "stop") return;
      a.hp--;
      if (a.hp > 0) { this.events.push({ k: "startle", x: a.x, d: a.d }); this.events.push({ k: "hint", text: "Drone kena! Lempar sekali lagi" }); return; }
      a.mode = "stop"; a.t = 0; a.tx = a.x < 0 ? -5 : 5;
      const pts = a.type === "skater" ? 25 : a.type === "monyet" ? 50 : 100;
      this.score += pts; this.events.push({ k: "startle", x: a.x, d: a.d });
      this.events.push({ k: "score", pts, x: a.x, d: a.d, label: a.type === "skater" ? "Jeki kaget!" : a.type === "monyet" ? "Momon kabur!" : "Drone jatuh!", good: true });
      return;
    }
    if (!s.house || s.result === "miss") { this.combo = 0; this.events.push({ k: "miss" }); return; }
    const h = s.house;
    if (s.result === "wrong") {
      h.state = "wrong"; this.wrongs++; this.combo = 0; this.score = Math.max(0, this.score - 50);
      this.events.push({ k: "score", pts: -50, x: s.x1, d: s.d1, label: "Bukan pelanggan! −5 koin", good: false });
      return;
    }
    if (h.fake) {
      h.state = "box"; this.fakes++; this.score += 150;
      this.events.push({ k: "score", pts: 150, x: s.x1, d: s.d1, label: "Koran palsu hancur! +10 koin", good: true });
      return;
    }
    this.combo++;
    const box = s.result === "box";
    if (box) this.boxes++; else this.porches++;
    h.state = box ? "box" : "porch";
    const pts = (box ? 100 : 50) * this.mult;
    this.score += pts;
    const label = s.bounce ? (this.level.rules.chain && h.high ? "Lempar berantai!" : "Koran Ganda!") : h.high ? (box ? "Tepat di balkon!" : "Sampai di balkon") : box ? "Masuk kotak pos!" : "Di teras";
    this.events.push({ k: "score", pts, x: s.x1, d: s.d1, label, good: true });
    if (this.level.rules.chase) this.chaseGap = Math.min(CHASE_MAX, this.chaseGap + 1.5);
    if (s.bounce) return;
    const chain = !!this.level.rules.chain && !!h.high && box;
    if (chain || (this.dbl > 0 && this.rnd() < this.dbl)) {
      const n = this.houses.find((o) => o.customer && !o.fake && o.state === "open" && o.side === h.side && o.d > h.d && o.d - h.d < (chain ? 24 : 50) && (!chain || o.high));
      if (n) {
        n.seen = true;
        const b: Shot = { id: this.nid++, t: 0, dur: 0.5, x0: s.x1, d0: s.d1, y0: s.y1, x1: 0, d1: 0, y1: 0, arc: 2.2, side: h.side, bounce: true };
        this.targetShot(b, n, "box"); this.shots.push(b);
      }
    }
  }
  private slow(f: number, t: number) { this.slowF = this.slowT > 0 ? Math.min(this.slowF, f) : f; this.slowT = Math.max(this.slowT, t); }
  private crash() {
    if (this.invuln > 0) return;
    if (this.active.gelembung) { delete this.active.gelembung; this.invuln = 1; this.events.push({ k: "shield" }); return; }
    this.lives--; this.crashes++; this.invuln = this.invulnDur;
    if (this.level.rules.chase) { this.chaseGap -= 9; this.slow(0.6, 1.2); }
    this.events.push({ k: "crash" });
    if (this.lives <= 0) this.end(false, "Nyawa Raka habis.");
  }
  private end(won: boolean, reason = "") {
    if (this.status !== "run") return;
    this.status = won ? "won" : "lost"; this.loseReason = reason;
    this.events.push({ k: "end", won });
  }
  step(dt: number) {
    if (this.status !== "run") return;
    this.t += dt;
    for (const k of Object.keys(this.active) as PowerType[]) { this.active[k]! -= dt; if (this.active[k]! <= 0) delete this.active[k]; }
    const z = this.zoneAt();
    if (z !== this.lastZone) {
      this.branch = z?.type === "cabang" ? (this.x < 0 ? -1 : 1) : 0;
      if (z?.type === "angin") this.events.push({ k: "hint", text: z.dir! > 0 ? "Angin bertiup ke kanan!" : "Angin bertiup ke kiri!" });
      if (z?.type === "turunan") this.events.push({ k: "hint", text: "Turunan cepat! Siap-siap" });
      this.lastZone = z;
    }
    const [lo, hi] = this.limits; this.tx = clamp(this.tx, lo, hi);
    let base = this.level.layout.speed * (this.assist ? 0.92 : 1) * (1 + 0.04 * this.wheel);
    if (this.level.rules.chase && this.assist) base /= 0.92;
    if (z?.type === "turunan") base *= 1.35;
    if (this.boss?.id === "timbul" && this.boss.phase === 3) base *= 1.3;
    if (this.slowT > 0) this.slowT = Math.max(0, this.slowT - dt);
    const want = base * (this.active.kopi ? 1.3 : this.slowT > 0 ? this.slowF : 1);
    this.speed += (want - this.speed) * Math.min(1, dt * 4);
    this.d += this.speed * dt;
    this.x += (this.tx - this.x) * Math.min(1, dt * (this.level.rules.slippery ? 5.5 : 12));
    this.invuln = Math.max(0, this.invuln - dt); this.bellCd = Math.max(0, this.bellCd - dt);
    this.throwCd = Math.max(0, this.throwCd - dt); this.duckT = Math.max(0, this.duckT - dt);
    if (this.y > 0) { this.vy -= 20 * dt; this.y += this.vy * dt; if (this.y <= 0) { this.y = 0; this.vy = 0; } }
    while (this.hints.length && this.hints[0].d <= this.d) this.events.push({ k: "hint", text: this.hints.shift()!.text });
    for (const s of this.shots) {
      s.t += dt / s.dur;
      if (s.actor) { s.x1 = s.actor.x; s.d1 = s.actor.d; }
      if (s.boss && this.boss) { s.d1 = this.boss.d; s.d0 = this.d; }
      if (s.t >= 1) this.land(s);
    }
    this.shots = this.shots.filter((s) => s.t < 1);
    for (const h of this.houses) if (h.customer && h.state === "open" && h.d - this.d < RANGE_MIN) { h.state = "missed"; if (!h.fake) this.combo = 0; this.events.push({ k: "miss" }); }
    for (const p of this.pickups) {
      if (p.taken) continue;
      const rel = p.d - this.d;
      if (rel > 12 || rel < -3) continue;
      if (this.active.magnet && (p.kind === "koin" || p.kind === "paket") && Math.hypot(rel, p.x - this.x) < 4.5) {
        p.x += (this.x - p.x) * Math.min(1, dt * 14); p.d += (this.d - p.d) * Math.min(1, dt * 10);
      }
      if (Math.abs(p.d - this.d) < 1.1 && Math.abs(p.x - this.x) < 0.95) {
        p.taken = true;
        if (p.kind === "koin") { this.roadCoins++; this.score += 10; this.events.push({ k: "coin", x: p.x, d: p.d }); }
        else this.applyPower(p.kind);
      }
    }
    for (const a of this.actors) { if (!a.gone) this.stepActor(a, dt); if (this.status !== "run") return; }
    if (this.level.timeLimitSec && this.timeLeft <= 0) { this.end(false, "Waktu habis sebelum Raka tiba di percetakan."); return; }
    if (this.level.rules.chase) {
      this.chaseGap = Math.min(CHASE_MAX, this.chaseGap + dt * (this.active.kopi ? 3 : this.slowT > 0 ? -2.5 : 0.25 + 0.1 * this.wheel));
      if (this.chaseGap <= 0) { this.chaseGap = 0; this.end(false, "Mobil Cetak Gelap berhasil menyusul Raka."); return; }
    }
    if (!this.boss) {
      let open = 0, pending = 0, fo = 0, fp = 0;
      for (const h of this.houses) {
        if (!h.customer) continue;
        if (h.state === "open") { if (h.fake) fo++; else open++; }
        else if (h.state === "pending") { if (h.fake) fp++; else pending++; }
      }
      let supply = this.papers;
      if (supply < open + fo) for (const p of this.pickups) if (p.kind === "paket" && !p.taken && p.d > this.d - 2) supply += 8;
      if (this.dbl > 0 || this.level.rules.chain) supply = Math.max(supply, supply > 0 ? open + fo : 0);
      const possible = this.delivered + pending + Math.min(open, supply);
      if (possible < this.target) { this.end(false, "Target " + this.target + " koran tidak bisa tercapai lagi."); return; }
      if (this.fakes + fp + fo < this.fakeTarget) { this.end(false, "Target " + this.fakeTarget + " tumpukan koran palsu tidak bisa tercapai lagi."); return; }
      if (this.d >= this.level.layout.length) {
        if (this.level.boss) this.startBoss(); else this.end(true);
      }
    } else this.stepBoss(dt);
  }
  applyPower(p: PowerType) {
    this.powersTaken++;
    if (p === "roti") this.lives = Math.min(this.maxLives, this.lives + 1);
    else if (p === "paket") this.papers += 8;
    else this.active[p] = POWERS[p].dur;
    this.events.push({ k: "power", p });
  }
  private stepActor(a: Actor, dt: number) {
    const rel = a.d - this.d;
    if (rel < -14) { a.gone = true; return; }
    if (rel > 45) return;
    a.t += dt;
    switch (a.type) {
      case "anjing":
        if (a.stopT > 0) { a.stopT = Math.max(0, a.stopT - dt); return; }
        if (a.mode === "idle" && rel < 24) { a.mode = "bark"; a.t = 0; this.events.push({ k: "bark" }); }
        else if (a.mode === "bark" && a.t >= 1) { a.mode = "chase"; a.t = 0; }
        else if (a.mode === "chase") {
          a.d -= 2.5 * dt;
          const goal = clamp(this.x, a.baseX - LANE_W, a.baseX + LANE_W);
          a.x += clamp(goal - a.x, -2.2 * dt, 2.2 * dt);
        }
        break;
      case "becak":
        if (a.mode === "idle" && rel < 26) { a.mode = "chase"; this.events.push({ k: "becak" }); }
        if (a.mode === "chase") a.d -= 1.5 * dt;
        break;
      case "skater":
        if (a.mode === "stop") { a.x += clamp(a.tx - a.x, -4 * dt, 4 * dt); return; }
        if (rel < 34) { a.d -= 1.2 * dt; a.x = a.tx = a.baseX + LANE_W * (0.5 + 0.5 * Math.sin(a.t * 2.2)); }
        break;
      case "gerobak":
        if (a.cross && rel < 34) a.x = Math.sin(a.t * 0.7 + a.id) * 1.9;
        break;
      case "ayam":
        if (a.mode === "idle" && rel < 22) a.mode = "chase";
        if (a.mode !== "idle") { a.x += a.dir * (a.mode === "stop" ? 5 : 3) * dt; if (Math.abs(a.x) > 5) a.gone = true; }
        break;
      case "monyet":
        if (a.mode === "stop") { a.x += clamp(a.tx - a.x, -7 * dt, 7 * dt); if (Math.abs(a.x) >= 4.9) a.gone = true; return; }
        if (a.mode === "idle" && rel < 24) { a.mode = "chase"; a.t = 0; }
        if (a.mode === "chase") { a.d -= 1.5 * dt; const goal = clamp(this.x, a.baseX - 2, a.baseX + 2); a.x += clamp(goal - a.x, -1.8 * dt, 1.8 * dt); }
        break;
      case "liar":
        // Muncul dari belakang di lajur sebelah, lalu menyenggol.
        if (a.mode === "idle") {
          if (rel > 20) return;
          a.mode = "bark"; a.warn = 1.2; a.t = 0;
          a.dir = this.x > 0.5 ? -1 : this.x < -0.5 ? 1 : a.dir; // arah senggolan
          a.x = this.x - a.dir * 1.4; a.d = this.d - 6;
          this.events.push({ k: "warn" });
        }
        if (a.mode === "bark") {
          a.warn -= dt; a.d = this.d - 0.5 - Math.max(0, a.warn) * 4.5; a.x = this.x - a.dir * 1.5;
          if (a.warn <= 0) { a.mode = "chase"; a.t = 0; a.baseX = this.x; }
          return;
        }
        if (a.mode === "chase") {
          a.d += (this.speed + 1) * dt; a.x += a.dir * 5 * dt;
          if (a.t > 0.35) a.mode = "done";
        } else { a.d += (this.speed + 8) * dt; if (a.d - this.d > 60) a.gone = true; return; }
        break;
      case "drone":
        if (a.mode === "stop") { if (a.t > 1) a.gone = true; return; }
        if (a.mode === "idle" && rel < 28) { a.mode = "chase"; a.t = 0; a.stopT = 0.6; }
        if (a.mode === "chase") {
          a.d += this.speed * 0.8 * dt;
          a.x += clamp(this.x - a.x, -2 * dt, 2 * dt);
          a.stopT -= dt;
          if (a.stopT <= 0) {
            a.stopT = 2.4;
            const b = this.addActor("bubur", this.d + Math.max(14, this.speed * 1.5), laneOf(this.x));
            b.warn = 1.0; b.half = 0.6; b.depth = 0.8;
            this.events.push({ k: "warn" });
          }
          if (a.t > 7 || (!this.boss && this.d > this.level.layout.length - 20)) a.mode = "done";
        } else if (a.mode === "done") { a.d += this.speed * 2.2 * dt; if (rel > 44) a.gone = true; }
        return;
      case "bubur":
        if (a.warn > 0) { a.warn -= dt; if (a.warn > 0) return; }
        break;
      case "angkot":
        if (a.mode === "idle" && rel < 32) { a.mode = "bark"; a.warn = 1.0; a.tx = a.x + a.dir * LANE_W; this.events.push({ k: "warn" }); }
        if (a.mode === "bark") { a.warn -= dt; if (a.warn <= 0) a.mode = "chase"; }
        if (a.mode === "chase") a.x += clamp(a.tx - a.x, -2.6 * dt, 2.6 * dt);
        if (a.mode !== "idle") a.d += this.speed * 0.25 * dt;
        break;
      default:
        if (BOSS_SHOTS.has(a.type)) {
          if (a.warn > 0) { a.warn -= dt; a.d = this.d + 11; return; }
          a.d -= (a.type === "gunting" ? 7 : a.type === "bola" ? 6 : 5) * dt;
        }
    }
    if (a.hit || Math.abs(a.d - this.d) > a.depth + 0.4 || Math.abs(a.x - this.x) > a.half + 0.25) return;
    switch (a.type) {
      case "ramp": a.hit = true; this.vy = 11; this.y = 0.3; this.duckT = 0; this.jumps++; this.events.push({ k: "jump" }); return;
      case "ayam":
        if (a.mode === "stop" || this.y > 0.5) return;
        a.hit = true; a.mode = "stop"; this.slow(0.8, 1); if (this.level.rules.chase) this.chaseGap -= 2;
        this.events.push({ k: "startle", x: a.x, d: a.d }); return;
      case "lumpur":
        if (this.y > 0.3) return;
        a.hit = true; this.slow(0.7, 1.6 / (1 + 0.15 * this.wheel)); this.events.push({ k: "splash", x: this.x, d: this.d, mud: true }); return;
      case "monyet": {
        if (this.y > 1.2) return;
        a.hit = true; a.mode = "stop"; a.tx = a.x < 0 ? -5 : 5;
        const n = Math.min(2, this.papers); this.papers -= n;
        this.events.push({ k: "score", pts: 0, x: a.x, d: a.d, label: "Momon mencuri " + n + " koran!", good: false }); return;
      }
      case "liar":
        if (this.y > 0.8) return;
        a.hit = true; a.mode = "done";
        this.tx = clamp(this.x + a.dir * LANE_W * 1.2, ...this.limits);
        if (this.level.rules.chase) this.chaseGap -= 3;
        this.events.push({ k: "bump" }); return;
      case "jemuran": case "palang": if (this.duckT > 0 && this.y < 0.2) return; break;
      case "lubang": case "gulungan": case "listrik": case "bubur": case "bola": case "gunting": if (this.y > 0.35) return; break;
      case "barikade": if (this.y > 0.5) return; break;
      case "skater": case "tumpukan": if (this.y > 0.8) return; break;
      case "angkot": break;
      default: if (this.y > 1.5) return;
    }
    a.hit = true;
    if (this.active.kopi && LIGHT.has(a.type)) { this.events.push({ k: "startle", x: a.x, d: a.d }); return; }
    this.crash();
  }

  // ---------- bos ----------
  startBoss() {
    const def = this.level.boss!;
    this.actors.forEach((a) => (a.gone = true));
    this.actors = [];
    const riders: Rider[] = def.id === "kembar" ? [-1, 1].map((s) => ({ x: s * 1.6, tx: s * 1.6, hp: def.hp / 2, max: def.hp / 2, guard: 0, flash: 0 })) : [];
    this.boss = { id: def.id, x: 0, tx: 0, d: this.d + 30, hp: def.hp, max: def.hp, phase: 1, guard: 0, moveT: def.id === "kembar" ? 3 : 2.5, atkT: 2.2, atkN: 0, intro: 2.2, flash: 0, dead: 0, shield: 0, riders, vent: 0, packT: 5 };
    if (def.id !== "darto") this.papers += 20;
    this.events.push({ k: "bossStart" });
  }
  get ventOpen() { const b = this.boss; return !b || b.id !== "timbul" || b.phase < 3 || b.vent % 4 < 2; }
  /** Sasaran bos terdekat dari posisi x. */
  bossTarget(x = this.x): { x: number; guard: number } | null {
    const b = this.boss; if (!b) return null;
    if (!b.riders.length) return b;
    return b.riders.filter((r) => r.hp > 0).sort((p, q) => Math.abs(p.x - x) - Math.abs(q.x - x))[0] ?? b;
  }
  get bossReach() { const id = this.boss?.id; return id === "timbul" ? 1.6 : id === "kembar" ? 1.2 : 1.5; }
  private landBoss(s: Shot) {
    const b = this.boss!, def = this.level.boss!;
    if (b.dead > 0) return;
    const r = b.riders.length ? (this.bossTarget(s.x1) as Rider) : null;
    const tgt = r ?? b;
    if (Math.abs(tgt.x - s.x1) > this.bossReach) { this.events.push({ k: "miss" }); return; }
    if (tgt.guard > 0 || !this.ventOpen) { this.events.push({ k: "bossBlock" }); return; }
    if (b.shield > 0) {
      b.shield--; b.guard = 0.3; b.flash = 0.2;
      this.events.push({ k: "startle", x: b.x, d: b.d });
      if (b.shield === 0) { b.guard = 0.8; this.events.push({ k: "hint", text: "Payung Warsi hancur! Serang sekarang" }); }
      return;
    }
    const g = def.guardSec ?? 1.8;
    b.hp--; tgt.guard = g; tgt.flash = 0.35; this.score += 100;
    if (r) r.hp--;
    this.events.push({ k: "bossHit", x: tgt.x, d: b.d });
    this.events.push({ k: "score", pts: 100, x: tgt.x, d: b.d, label: "Kena!", good: true });
    if (!r) this.pickBossLane(b.id === "darto" || b.hp % 3 === 0);
    const nextP = def.phases[b.phase];
    const advance = r ? b.phase === 1 && r.hp <= 0 && b.hp > 0 : !!nextP && b.hp <= nextP.from && b.hp > 0;
    if (advance) {
      b.phase++; b.atkT = 1.2; b.atkN = 0; b.vent = 0;
      if (b.id === "warsi") b.shield = 3;
      this.events.push({ k: "bossPhase" });
    }
    if (b.hp <= 0) { b.dead = 1.8; this.actors.forEach((a) => (a.gone = true)); this.events.push({ k: "bossDown" }); }
  }
  private pickBossLane(away: boolean) {
    const b = this.boss!;
    let l = Math.floor(this.rnd() * 5);
    if (away && Math.abs(laneX(l) - this.x) < 1.5) l = this.x > 0 ? Math.floor(this.rnd() * 2) : 3 + Math.floor(this.rnd() * 2);
    if (b.id === "timbul") l = clamp(l, 1, 3);
    b.tx = laneX(l); b.moveT = b.phase === 1 ? 3.2 : 2.6;
  }
  private fire(type: ActorType, lane: number, lanes = 1, warn = 1.0) {
    const a = this.addActor(type, this.d + 11, lane, lanes); a.warn = warn; if (lanes === 1) a.half = 0.55; return a;
  }
  private stepBoss(dt: number) {
    const b = this.boss!;
    b.flash = Math.max(0, b.flash - dt);
    if (b.dead > 0) { b.dead -= dt; b.d += this.speed * 0.4 * dt; if (b.dead <= 0) this.end(true); return; }
    b.d = this.d + (b.id === "timbul" ? 9.5 : 9) + (b.intro > 0 ? b.intro * 9 : 0);
    if (b.intro > 0) { b.intro -= dt; return; }
    b.guard = Math.max(0, b.guard - dt);
    b.vent += dt;
    if (b.id !== "darto") {
      b.packT -= dt * (this.papers <= 0 ? 2.5 : 1);
      if (b.packT <= 0) { b.packT = 5; this.papers = Math.min(60, this.papers + 10); this.events.push({ k: "power", p: "paket" }); }
    }
    b.moveT -= dt;
    const extra = this.assist ? 0.8 : 0;
    if (b.riders.length) {
      const alive = b.riders.filter((r) => r.hp > 0);
      if (b.moveT <= 0) {
        b.moveT = 3;
        if (alive.length === 2) { const t = alive[0].tx; alive[0].tx = alive[1].tx; alive[1].tx = t; }
        else if (alive[0]) alive[0].tx = laneX(Math.floor(this.rnd() * 5));
      }
      const sp = 4.5 * (b.phase === 2 ? 1.25 : 1);
      for (const r of b.riders) { r.guard = Math.max(0, r.guard - dt); r.flash = Math.max(0, r.flash - dt); r.x += clamp(r.tx - r.x, -sp * dt, sp * dt); }
      b.x = this.bossTarget()!.x;
    } else {
      if (b.moveT <= 0) this.pickBossLane(false);
      const sp = b.id === "timbul" ? (b.phase === 3 ? 4 : 3) : 4;
      b.x += clamp(b.tx - b.x, -sp * dt, sp * dt);
    }
    b.atkT -= dt;
    if (b.atkT <= 0) {
      const lane = laneOf(this.x), other = lane >= 2 ? lane - 2 : lane + 2;
      switch (b.id) {
        case "warsi":
          if (b.phase === 2 && b.atkN % 2 === 1) { this.fire("gunting", clamp(lane - (lane > 2 ? 1 : 0), 0, 3), 2); }
          else this.fire("gunting", lane);
          this.events.push({ k: "warn" });
          b.atkT = (b.phase === 1 ? 2.7 : 2.6) + extra; break;
        case "kembar":
          this.fire("bola", lane);
          if (b.phase === 2) this.fire("bola", other);
          this.events.push({ k: "warn" });
          b.atkT = (b.phase === 1 ? 2.7 : 2.7 / 1.25) + extra; break;
        case "timbul":
          if (b.phase === 1) this.fire("tumpukan", lane, 1, 1.1);
          else if (b.phase === 2) {
            if (b.atkN % 3 === 0) { const dr = this.addActor("drone", this.d + 14, other); dr.mode = "chase"; dr.stopT = 0.8; }
            else { const bar = this.addActor("barikade", this.d + 16, b.atkN % 2 ? 0 : 2, 3); bar.warn = 0; }
          } else { this.fire("tumpukan", lane, 1, 1.0); if (b.atkN % 2) this.fire("tumpukan", other, 1, 1.0); }
          this.events.push({ k: "warn" });
          b.atkT = (b.phase === 3 ? 2.6 : 2.8) + extra; break;
        default:
          if (b.phase === 2 && b.atkN % 2 === 0) {
            for (const l of [lane, other]) { const a = this.addActor("anjing", this.d + 16, l); a.mode = "bark"; }
            this.events.push({ k: "bark" });
          } else {
            this.fire("gulungan", lane);
            this.events.push({ k: "warn" });
          }
          b.atkT = (b.phase === 1 ? 2.8 : 3.0) + extra;
      }
      b.atkN++;
    }
    this.actors = this.actors.filter((a) => !a.gone);
  }
}
