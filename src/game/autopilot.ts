// Pengemudi otomatis untuk pengujian (tes unit dan ?uji).
import { LANE_W } from "./defs";
import type { Sim, Actor } from "./sim";

const SOFT = new Set(["ramp", "ayam", "drone"]);
const JUMP = new Set(["lubang", "listrik", "lumpur", "bubur", "gulungan", "bola", "gunting", "barikade"]);
const DUCK = new Set(["jemuran", "palang"]);
const ax = (a: Actor) => (a.type === "angkot" && a.mode !== "idle" ? a.tx : a.x);

function threats(s: Sim, ahead: number) {
  return s.actors.filter((a) => !a.gone && !a.hit && !SOFT.has(a.type) && a.mode !== "stop" && !(a.type === "anjing" && a.stopT > 0) && !(a.type === "liar") && a.d - s.d > -a.depth - 0.5 && a.d - s.d < ahead);
}
const blocks = (a: Actor, x: number) => Math.abs(ax(a) - x) < a.half + 0.55 || (a.type === "angkot" && Math.abs(a.x - x) < a.half + 0.5) || (a.type === "skater" && x > a.baseX - 0.8 && x < a.baseX + LANE_W + 0.8);

export function drive(s: Sim) {
  const [lo, hi] = s.limits;
  const lanes = [-2, -1, 0, 1, 2].map((l) => l * LANE_W).filter((x) => x >= lo - 0.2 && x <= hi + 0.2).map((x) => Math.max(lo, Math.min(hi, x)));
  const ahead = s.speed * (s.level.rules.slippery ? 1.3 : 1.0) + 2;
  const th = threats(s, s.boss ? 20 : ahead);
  const hard = th.filter((a) => !DUCK.has(a.type));
  const safe = (x: number) => !hard.some((a) => blocks(a, x));
  if (th.some((a) => a.type === "anjing")) s.bell();
  const liar = s.actors.find((a) => a.type === "liar" && !a.gone && ((a.mode === "bark" && a.warn < 0.1) || a.mode === "chase"));
  if (liar) s.jump();
  let want = s.tx;
  if (s.boss) {
    const t = s.bossTarget()!; want = t.x;
    if (t.guard <= 0 && s.ventOpen && Math.abs(t.x - s.x) < s.bossReach - 0.4) s.throwPaper();
  } else {
    if (s.level.rules.fog && s.houses.some((h) => h.customer && !h.seen && h.state === "open" && h.d - s.d < 30)) s.bell();
    const a = s.aim(0, false), b = s.aim(0, true);
    if (b && b.house.high && b.result === "box") s.throwPaper(0, true);
    else if (a && !a.house.high && a.result === "box") s.throwPaper();
    else if (s.skaterAhead()) s.throwPaper();
    const z = s.zoneAt(s.d + 20);
    if (z?.type === "jembatan") want = Math.max(-1.3, Math.min(1.3, want));
    if (z?.type === "cabang" && !s.branch) want = -1.3;
    const p = s.pickups.find((p) => !p.taken && p.kind !== "koin" && p.d - s.d > 0 && p.d - s.d < 15);
    if (p && p.x >= lo && p.x <= hi) want = p.x;
  }
  want = Math.max(lo, Math.min(hi, want));
  if (!safe(want)) {
    const opts = lanes.filter(safe).sort((p, q) => Math.abs(p - s.x) - Math.abs(q - s.x));
    if (opts.length) want = opts[0];
  }
  s.tx = want;
  for (const a of th) {
    if (Math.abs(a.x - s.x) > a.half + 0.4) continue;
    const rel = a.d - s.d;
    if (DUCK.has(a.type) && rel < 5 && s.duckT < 0.3) s.duck();
    if (JUMP.has(a.type) && a.warn <= 0 && rel < 3.2 && rel > 0) s.jump();
  }
}
