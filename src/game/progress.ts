import { levelRec, totalStars, type SaveData } from "../core/save";
import { claimRun, grantCard, grantFullBook, pickCardBook, type BookReward } from "../core/rewards";
import { BOOKS, LEVELS, UPGRADES, BMX, upgradePrice, type LevelDef } from "./defs";
import type { Sim } from "./sim";

export const MISSIONS: Record<string, { text: string; goal: number; coins: number }> = {
  kirim: { text: "Kirim 40 koran", goal: 40, coins: 150 },
  kotak: { text: "Masukkan 20 koran ke kotak pos", goal: 20, coins: 150 },
  lompat: { text: "Lakukan 15 lompatan", goal: 15, coins: 100 },
  anjing: { text: "Usir 5 anjing dengan lonceng", goal: 5, coins: 120 },
  power: { text: "Ambil 10 power-up", goal: 10, coins: 120 },
  bintang: { text: "Raih 3 bintang di 1 level", goal: 1, coins: 200 },
  bos: { text: "Kalahkan 1 bos", goal: 1, coins: 250 },
};
/** Tanggal menurut WIB (UTC+7). */
export const wibDate = (now = Date.now()) => new Date(now + 7 * 3600e3).toISOString().slice(0, 10);

export function ensureDaily(s: SaveData, now = Date.now()) {
  const date = wibDate(now);
  if (s.daily.date === date && s.daily.ids.length === 3) return s.daily;
  let h = [...date].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 1000003, 7);
  const pool = Object.keys(MISSIONS).filter((k) => k !== "bos" || s.unlockedLevels.includes(5));
  const ids: string[] = [];
  while (ids.length < 3) { h = (h * 48271) % 2147483647; ids.push(pool.splice(h % pool.length, 1)[0]); }
  s.daily = { date, ids, progress: {}, done: [], bonus: false };
  return s.daily;
}
// Kartu sinopsis mendahulukan buku khusus kartu, lalu buku dari rute yang masih jauh.
const REWARD_IDS = LEVELS.filter((l) => l.rewards.bookId).map((l) => l.rewards.bookId!);
const CARD_PREF = [...BOOKS.map((b) => b.id).filter((id) => !REWARD_IDS.includes(id)), ...REWARD_IDS.slice(0, -1).reverse(), ...REWARD_IDS.slice(-1)];

export interface RunResult { won: boolean; stars: number; score: number; lines: { label: string; coins: number }[]; coins: number; book: BookReward; extraBooks: BookReward[]; missions: string[]; best: boolean; bmx: string[] }

export function settleRun(s: SaveData, sim: Sim, now = Date.now()): RunResult | null {
  if (!claimRun(s, sim.runId)) return null;
  const L: LevelDef = sim.level, rec = levelRec(s, L.id), won = sim.status === "won";
  const lines: { label: string; coins: number }[] = [];
  let book: BookReward; const extraBooks: BookReward[] = [];
  const stars = sim.stars;
  let best = false;
  if (won) {
    const first = rec.wins === 0;
    rec.recentWins = rec.recentWins.filter((t) => now - t < 3600e3);
    lines.push({ label: "Upah pengiriman", coins: sim.wages });
    if (first) lines.push({ label: "Menang pertama", coins: L.rewards.coins });
    else if (rec.recentWins.length < 5) lines.push({ label: "Menang ulang", coins: Math.round(L.rewards.coins * 0.4) });
    if (first && L.rewards.bossBonus) lines.push({ label: "Bonus bos", coins: L.rewards.bossBonus });
    rec.recentWins.push(now); rec.wins++; rec.lossStreak = 0;
    rec.stars = Math.max(rec.stars, stars);
    best = sim.score > rec.bestScore; rec.bestScore = Math.max(rec.bestScore, sim.score);
    if (LEVELS.some((l) => l.id === L.id + 1) && !s.unlockedLevels.includes(L.id + 1)) s.unlockedLevels.push(L.id + 1);
    const tier = Math.floor(totalStars(s) / 10);
    if (tier > s.starBonusClaimed) { lines.push({ label: `Bonus ${tier * 10} bintang`, coins: 300 * (tier - s.starBonusClaimed) }); s.starBonusClaimed = tier; }
    book = L.rewards.bookId ? grantFullBook(s, L.rewards.bookId) : grantCard(s, pickCardBook(s, BOOKS, CARD_PREF));
  } else {
    rec.lossStreak++;
    lines.push({ label: "Separuh upah", coins: Math.floor(sim.wages / 2) });
    book = grantCard(s, pickCardBook(s, BOOKS, CARD_PREF));
  }
  const d = ensureDaily(s, now);
  const inc: Record<string, number> = { kirim: sim.delivered, kotak: sim.boxes, lompat: sim.jumps, anjing: sim.dogsStopped, power: sim.powersTaken, bintang: stars === 3 ? 1 : 0, bos: won && L.boss ? 1 : 0 };
  const missions: string[] = [];
  for (const id of d.ids) {
    const m = MISSIONS[id];
    d.progress[id] = Math.min(m.goal, (d.progress[id] ?? 0) + inc[id]);
    if (d.progress[id] >= m.goal && !d.done.includes(id)) { d.done.push(id); missions.push(m.text); lines.push({ label: "Misi: " + m.text, coins: m.coins }); }
  }
  if (d.done.length === 3 && !d.bonus) { d.bonus = true; lines.push({ label: "Semua misi harian", coins: 200 }); extraBooks.push(grantCard(s, pickCardBook(s, BOOKS, CARD_PREF))); }
  const bmx = syncProgress(s);
  const coins = lines.reduce((a, l) => a + l.coins, 0);
  s.currency.coins += coins;
  return { won, stars, score: sim.score, lines, coins, book, extraBooks, missions, best, bmx };
}

export function buyUpgrade(s: SaveData, id: string): boolean {
  const u = UPGRADES.find((u) => u.id === id); if (!u) return false;
  const n = s.upgrades[id] ?? 0, price = upgradePrice(u.base, n + 1);
  if (n >= u.max || s.currency.coins < price) return false;
  s.currency.coins -= price; s.upgrades[id] = n + 1; return true;
}

/** Membuka rute lanjutan untuk simpanan lama, memberi BMX hadiah, dan memetakan buku yang diganti. */
export function syncProgress(s: SaveData): string[] {
  for (const l of LEVELS) if ((s.levels[l.id]?.wins ?? 0) > 0 && LEVELS.some((n) => n.id === l.id + 1) && !s.unlockedLevels.includes(l.id + 1)) s.unlockedLevels.push(l.id + 1);
  const swap: Record<string, string> = { "diary-of-a-wimpy-kid": "wonder" };
  const valid = new Set(BOOKS.map((b) => b.id));
  const fix = (ids: string[]) => [...new Set(ids.map((i) => swap[i] ?? i).filter((i) => valid.has(i)))];
  s.unlockedBookIds = fix(s.unlockedBookIds); s.portalBookIds = fix(s.portalBookIds);
  const cards: Record<string, number> = {};
  for (const [k, v] of Object.entries(s.synopsisCards)) { const id = swap[k] ?? k; if (valid.has(id) && !s.unlockedBookIds.includes(id)) cards[id] = v; }
  s.synopsisCards = cards;
  const got: string[] = [];
  for (const b of BMX) {
    if (s.cosmetics.includes(b.id)) continue;
    if ((b.stars && totalStars(s) >= b.stars) || (b.level && (s.levels[b.level]?.wins ?? 0) > 0)) { s.cosmetics.push(b.id); got.push(b.name); }
  }
  if (!s.cosmetics.includes(s.bmx)) s.bmx = BMX[0].id;
  return got;
}

/** Memakai BMX yang dimiliki, atau membelinya bila dijual. */
export function chooseBmx(s: SaveData, id: string): boolean {
  const b = BMX.find((x) => x.id === id); if (!b) return false;
  if (!s.cosmetics.includes(id)) {
    if (!b.price || s.currency.coins < b.price) return false;
    s.currency.coins -= b.price; s.cosmetics.push(id);
  }
  s.bmx = id; return true;
}
