import { describe, it, expect } from "vitest";
import { LEVELS, BOOKS, validateLevels, laneX, UPGRADES, ENEMIES, type LevelDef } from "../src/game/defs";
import { drive } from "../src/game/autopilot";
import { Sim } from "../src/game/sim";
import { settleRun, buyUpgrade, wibDate, ensureDaily, chooseBmx, syncProgress } from "../src/game/progress";
import { SaveStore, defaultSave, SAVE_KEY, type KV } from "../src/core/save";
import { fmt, fmt1 } from "../src/core/format";

const run = (s: Sim, sec: number) => { for (let i = 0; i < sec * 60; i++) s.step(1 / 60); };
const empty = (L: LevelDef) => { const s = new Sim(L); s.actors = []; s.pickups = []; return s; };

/** Bot sederhana untuk memainkan level sampai selesai. */
function autoplay(s: Sim) {
  for (let i = 0; i < 60 * 400 && s.status === "run"; i++) { drive(s); s.step(1 / 60); s.events.length = 0; }
  return s;
}

describe("data", () => {
  it("level valid", () => expect(validateLevels(LEVELS, BOOKS)).toEqual([]));
  it("tanpa buku terlarang", () => { for (const b of BOOKS) expect(["Mindset", "Essentialism", "Principles", "Start with Why"]).not.toContain(b.title); });
  it("format angka", () => { expect(fmt(2450)).toBe("2.450"); expect(fmt1(3.2)).toBe("3,2"); });
});

describe("skor", () => {
  const L = LEVELS[0];
  it("kotak pos 100", () => { const s = empty(L); const h = s.houses.find((h) => h.customer)!; s.d = h.d - 8; s.throwPaper(); run(s, 0.6); expect(s.score).toBe(100); expect(s.wages).toBe(8); });
  it("teras 50", () => { const s = empty(L); const h = s.houses.find((h) => h.customer)!; s.d = h.d - 16; s.throwPaper(); run(s, 0.6); expect(s.score).toBe(50); expect(s.wages).toBe(4); });
  it("bukan pelanggan -50 dan -5 koin", () => {
    const s = empty(L); const h = s.houses.find((h) => !h.customer)!; s.houses = [h]; s.boxes = 8; s.score = 200; s.d = h.d - 7;
    s.throwPaper(h.side); run(s, 0.6); expect(s.score).toBe(150); expect(s.wages).toBe(64 - 5);
  });
  it("kombo x2 dan x3", () => { const s = empty(L); s.combo = 5; expect(s.mult).toBe(2); s.combo = 10; expect(s.mult).toBe(3); });
});

describe("rintangan", () => {
  it("lonceng menghentikan anjing 2 detik", () => {
    const s = empty(LEVELS[0]); const a = s.addActor("anjing", 20, 2); s.bell();
    run(s, 1.9); expect(a.d).toBe(20); expect(a.stopT).toBeGreaterThan(0);
    run(s, 0.3); expect(a.stopT).toBe(0); expect(a.d).toBeLessThan(20);
  });
  it("becak bisa dihindari", () => {
    const hit = empty(LEVELS[0]); hit.addActor("becak", 15, 2); run(hit, 4); expect(hit.lives).toBe(2);
    const s = empty(LEVELS[0]); s.addActor("becak", 15, 2); s.laneStep(1); s.laneStep(1); run(s, 4); expect(s.lives).toBe(3);
  });
  it("skater bisa dihindari, dilompati, atau dikagetkan", () => {
    const s = empty(LEVELS[1]); s.addActor("skater", 15, 0); s.tx = laneX(4); run(s, 4); expect(s.lives).toBe(3);
    const t = empty(LEVELS[1]); const a = t.addActor("skater", 10, 2); t.throwPaper(); run(t, 3); expect(a.mode).toBe("stop"); expect(t.lives).toBe(3);
  });
  it("lubang dan jemuran", () => {
    const s = empty(LEVELS[3]); s.addActor("lubang", 2.5, 0, 5); s.jump(); run(s, 1); expect(s.lives).toBe(3);
    s.addActor("jemuran", s.d + 3, 0, 5); s.duck(); run(s, 1); expect(s.lives).toBe(3);
    s.addActor("jemuran", s.d + 3, 0, 5); run(s, 1); expect(s.lives).toBe(2);
  });
  it("power-up otomatis", () => { const s = empty(LEVELS[0]); s.pickups.push({ id: 1, kind: "magnet", d: 3, x: 0, taken: false }); run(s, 1); expect(s.active.magnet).toBeGreaterThan(0); expect(s.status).toBe("run"); });
});

describe("alur", () => {
  for (const L of LEVELS) {
    it(`level ${L.id} bisa dimenangkan`, () => { const s = autoplay(new Sim(L)); expect(s.loseReason).toBe(""); expect(s.status).toBe("won"); });
    it(`level ${L.id} bisa kalah`, () => { const s = new Sim(L); run(s, 120); expect(s.status).toBe("lost"); });
  }
  it("hadiah sekali per percobaan dan progres terbuka", () => {
    const save = defaultSave();
    for (const L of LEVELS) {
      const s = autoplay(new Sim(L));
      const r = settleRun(save, s)!;
      expect(r.won).toBe(true);
      const c = save.currency.coins;
      expect(settleRun(save, s)).toBeNull();
      expect(save.currency.coins).toBe(c);
      if (L.rewards.bookId) expect(save.unlockedBookIds).toContain(L.rewards.bookId);
    }
    expect(save.unlockedLevels).toEqual(LEVELS.map((l) => l.id));
    expect(save.cosmetics).toContain("emas-warga");
    expect(buyUpgrade(save, "tas")).toBe(true);
    expect(new Sim(LEVELS[0], save.upgrades).papers).toBe(19);
  });
  it("kalah memberi 1 kartu; 3 kartu jadi buku", () => {
    const save = defaultSave();
    const lose = () => { const s = new Sim(LEVELS[0]); run(s, 120); return settleRun(save, s)!; };
    const r = lose(); expect(r.book.kind).toBe("card"); expect(save.synopsisCards[r.book.bookId]).toBe(1);
    lose(); const r3 = lose(); expect(r3.book.completed).toBe(true); expect(save.unlockedBookIds).toContain(r.book.bookId);
    expect(new Sim(LEVELS[0], {}, 2).lives).toBe(4);
  });
  it("misi harian WIB", () => { expect(wibDate(Date.UTC(2026, 0, 1, 17, 1))).toBe("2026-01-02"); expect(ensureDaily(defaultSave()).ids).toHaveLength(3); });
});

describe("simpanan", () => {
  const mem = (): KV & { m: Map<string, string> } => { const m = new Map<string, string>(); return { m, getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) }; };
  it("tersimpan dan reset hanya kunci sendiri", () => {
    const kv = mem(); kv.setItem("lain", "1");
    const a = new SaveStore(kv); a.data.currency.coins = 77; a.save();
    expect(new SaveStore(kv).data.currency.coins).toBe(77);
    a.reset(); expect(kv.getItem("lain")).toBe("1");
  });
  it("data rusak dicadangkan", () => { const kv = mem(); kv.setItem(SAVE_KEY, "{rusak"); const a = new SaveStore(kv); expect(a.notice).toBeTruthy(); expect(kv.getItem(SAVE_KEY + "_cadangan")).toBe("{rusak"); });
});

describe("konten v1", () => {
  const L = (n: number) => LEVELS[n - 1];
  const fight = (n: number) => { const s = empty(L(n)); s.d = L(n).layout.length; s.startBoss(); run(s, 2.3); s.boss!.atkT = 999; s.boss!.moveT = 999; return s; };
  const hitBoss = (s: Sim, x = s.boss!.x) => { s.x = s.tx = x; s.throwCd = 0; s.papers = 50; s.throwPaper(); run(s, 0.35); };
  it("20 level, 8 musuh, 4 bos, 6 peningkatan", () => {
    expect(LEVELS).toHaveLength(20);
    const used = new Set(LEVELS.flatMap((l) => l.entities.map((e) => e.type)));
    for (const e of Object.keys(ENEMIES)) expect(used.has(e)).toBe(true);
    expect(LEVELS.filter((l) => l.boss).map((l) => l.boss!.hp)).toEqual([12, 20, 24, 40]);
    expect(UPGRADES.reduce((a, u) => a + (u.base * u.max * (u.max + 1)) / 2, 0)).toBe(16600);
  });
  it("ringkasan buku ±4 menit", () => { for (const b of BOOKS) { const w = b.summary.join(" ").split(/\s+/).filter((x) => x !== "##").length; expect(w).toBeGreaterThanOrEqual(800); expect(w).toBeLessThanOrEqual(1000); } });
  it("jembatan 3 lajur dan lumpur", () => {
    const s = empty(L(6)); s.d = s.zones[0].from + 5; s.moveBy(5); expect(s.tx).toBeLessThan(1.5);
    const m = empty(L(7)); m.addActor("lumpur", 3, 2); run(m, 1); expect(m.speed).toBeLessThan(L(7).layout.speed * 0.8); expect(m.lives).toBe(3);
  });
  it("balkon butuh lemparan melambung dan bisa berantai", () => {
    const s = empty(L(9)); const h = s.houses.find((h) => h.high)!; s.d = h.d - 8;
    s.houses = s.houses.filter((o) => o.high); s.target = 1;
    expect(s.throwPaper()).toBe(false); s.throwCd = 0;
    expect(s.throwPaper(0, true)).toBe(true); run(s, 1.5); expect(s.delivered).toBe(2);
  });
  it("ayam, monyet, pengendara liar, drone", () => {
    const s = empty(L(16)); s.boxes = 16; s.fakes = 10;
    const c = s.addActor("ayam", 2, 2); c.mode = "done"; c.x = 0; c.dir = 0; run(s, 0.4); expect(s.lives).toBe(3); expect(s.slowT).toBeGreaterThan(0);
    const p = s.papers; s.addActor("monyet", s.d + 2, 2); run(s, 0.4); expect(s.papers).toBe(p - 2);
    s.actors = []; s.houses = []; s.addActor("liar", s.d + 10, 2); run(s, 1.8); expect(Math.abs(s.tx)).toBeGreaterThan(1);
    s.actors = []; const d = s.addActor("drone", s.d + 15, 2); d.x = s.x; d.baseX = s.x;
    s.throwPaper(); run(s, 0.4); expect(d.hp).toBe(1); s.throwPaper(); run(s, 0.4); expect(d.mode).toBe("stop");
  });
  it("kabut, pengejaran, dan waktu", () => {
    const f = empty(L(18)); const h = f.houses.find((h) => h.customer)!; f.d = h.d - 8;
    expect(f.aim()).toBeNull(); f.bell(); expect(f.aim()?.result).toBe("box");
    const c = empty(L(19)); c.chaseGap = 5; c.addActor("barikade", 2, 2); run(c, 1); expect(c.status).toBe("lost");
    const t = empty(L(19)); t.t = 121; run(t, 0.1); expect(t.loseReason).toContain("Waktu");
  });
  it("payung Warsi, si kembar, dan cerobong Timbul", () => {
    const w = fight(10); w.boss!.hp = 11; hitBoss(w); expect(w.boss!.shield).toBe(3);
    for (let i = 0; i < 3; i++) { w.boss!.guard = 0; w.boss!.tx = w.boss!.x; hitBoss(w); }
    expect(w.boss!.shield).toBe(0); expect(w.boss!.hp).toBe(10);
    const k = fight(15); k.boss!.riders[0].hp = 1; k.boss!.hp = 13; hitBoss(k, k.boss!.riders[0].x); expect(k.boss!.phase).toBe(2);
    const t = fight(20); t.boss!.hp = 13; t.boss!.phase = 2; hitBoss(t); expect(t.boss!.phase).toBe(3);
    t.boss!.guard = 0; t.boss!.vent = 2.5; hitBoss(t); expect(t.boss!.hp).toBe(12);
    t.boss!.vent = 0.2; hitBoss(t); expect(t.boss!.hp).toBe(11);
  });
  it("peningkatan baru dan BMX kosmetik", () => {
    const s = new Sim(L(1), { lonceng: 3 }); s.actors = []; const a = s.addActor("skater", 10, 2); s.bell();
    expect(s.bellCd).toBeCloseTo(1.8); expect(a.mode).toBe("stop");
    const save = defaultSave();
    expect(chooseBmx(save, "merah-cabe")).toBe(false);
    save.currency.coins = 1500; expect(chooseBmx(save, "merah-cabe")).toBe(true); expect(save.bmx).toBe("merah-cabe");
    for (let i = 1; i <= 9; i++) save.levels[i] = { stars: 3, bestScore: 0, wins: 1, lossStreak: 0, recentWins: [] };
    save.unlockedBookIds = ["diary-of-a-wimpy-kid"];
    syncProgress(save);
    expect(save.cosmetics).toContain("biru-langit"); expect(save.unlockedLevels).toContain(10); expect(save.unlockedBookIds).toEqual(["wonder"]);
  });
});

describe("penghitung terkirim", () => {
  it("pembilang tidak melebihi jumlah pelanggan dan target tercapai ditandai", () => {
    for (const L of LEVELS) {
      const s = new Sim(L); s.actors = []; s.pickups = [];
      for (let i = 0; i < 60 * 400 && s.status === "run"; i++) { drive(s); s.step(1 / 60); s.events.length = 0; }
      expect(s.status).toBe("won");
      expect(s.delivered).toBeLessThanOrEqual(s.total);
      expect(s.delivered).toBeGreaterThanOrEqual(s.target);
    }
  });
});
