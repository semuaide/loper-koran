// Membuat data level 6-20 di src/data/levels.json. Level 1-5 dipertahankan.
import { readFileSync, writeFileSync } from "node:fs";
const FILE = "src/data/levels.json";
const data = JSON.parse(readFileSync(FILE, "utf8"));
const rng = (seed) => { let a = seed; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

const Z = (type, from, to, dir) => (dir ? { type, from, to, dir } : { type, from, to });
const SPEC = [
  { id: 6, name: "Kampung Tepi Sungai", subtitle: "Jembatan kayu di atas sungai", mechanic: "Jembatan sempit 3 lajur", theme: "sungai", diff: "sedang", t: 13, c: 16, len: 840, sp: 9.6,
    zones: [Z("jembatan", 160, 260), Z("jembatan", 420, 520), Z("jembatan", 660, 740)],
    mix: ["becak", "lubang", "ayam", "anjing", "skater", "gerobak"], hint: "Jembatan hanya 3 lajur. Merapat ke tengah!" },
  { id: 7, name: "Sawah Pagi", subtitle: "Hamparan padi hijau", mechanic: "Lumpur memperlambat 30%", theme: "sawah", diff: "sedang", t: 14, c: 17, len: 880, sp: 9.8,
    mix: ["lumpur", "ayam", "lumpur", "becak", "lubang", "lumpur", "anjing"], hint: "Hindari atau lompati lumpur agar tidak melambat" },
  { id: 8, name: "Desa Perbukitan", subtitle: "Jalan menurun di lereng", mechanic: "Turunan cepat dan lemparan melambung", theme: "bukit", diff: "sedang", t: 15, c: 18, len: 900, sp: 9.6, book: "the-kite-runner", high: 0.4,
    zones: [Z("turunan", 300, 400), Z("turunan", 620, 720)],
    mix: ["monyet", "lubang", "ayam", "monyet", "lumpur", "anjing", "becak"], hint: "Rumah tinggi: tahan LEMPAR lalu lepas untuk melambung", hint2: "Momon si monyet! Lempar koran ke arahnya" },
  { id: 9, name: "Kompleks Rumah Susun", subtitle: "Deretan balkon warga", mechanic: "Pelanggan balkon dan lempar berantai", theme: "rusun", diff: "sedang", t: 15, c: 18, len: 900, sp: 10, high: 0.7, rules: { chain: true },
    mix: ["skater", "jemuran", "gerobak", "monyet", "lubang", "becak"], hint: "Tahan LEMPAR ke balkon. Tepat sasaran = lempar berantai!" },
  { id: 10, name: "Gudang Koran Bekas", subtitle: "Bos: Nyonya Gunting Warsi", mechanic: "Bos kedua: Nyonya Gunting Warsi", theme: "gudang", diff: "bos", t: 12, c: 15, len: 640, sp: 10, book: "the-boy-who-harnessed-the-wind",
    mix: ["gerobak", "lubang", "monyet", "skater", "anjing"], hint: "Gudang Warsi di ujung jalan. Kirim koran dulu!",
    boss: { id: "warsi", name: "Nyonya Gunting Warsi", short: "Warsi", hp: 20, maxThrowsPerSec: 3, guardSec: 1.3, intro: "Hindari gunting di lajur merah dan LEMPAR Warsi!", win: "Warsi Kalah!",
      phases: [{ from: 20, attack: "gunting" }, { from: 10, attack: "payung", count: 3, hint: "Warsi membuka payung! Lempar 3 kali untuk menghancurkannya" }] } },
  { id: 11, name: "Kota Lama Saat Hujan", subtitle: "Hujan di jalan berbatu", mechanic: "Jalan licin dan genangan listrik", theme: "hujan", diff: "sedang", t: 16, c: 19, len: 940, sp: 10, rules: { slippery: true },
    mix: ["listrik", "becak", "listrik", "gerobak", "jemuran", "listrik", "anjing"], hint: "Jalan licin! Lompati genangan berlistrik" },
  { id: 12, name: "Terminal Angkot", subtitle: "Lalu lintas padat", mechanic: "Angkot berpindah lajur", theme: "terminal", diff: "sulit", t: 17, c: 20, len: 980, sp: 10.4,
    mix: ["angkot", "liar", "angkot", "gerobak", "angkot", "lubang", "skater"], hint: "Perhatikan lampu sein angkot sebelum ia pindah lajur", hint2: "Panah merah: Pengendara Liar mau menyenggol. Lompat!" },
  { id: 13, name: "Pesisir Nelayan", subtitle: "Angin laut berembus", mechanic: "Angin samping membelokkan lemparan", theme: "pesisir", diff: "sulit", t: 17, c: 20, len: 980, sp: 10.4, book: "atomic-habits",
    zones: [Z("angin", 120, 340, 1), Z("angin", 420, 640, -1), Z("angin", 700, 920, 1)],
    mix: ["lubang", "ayam", "jemuran", "monyet", "becak", "gerobak"], hint: "Angin menggeser bidikan. Ikuti garis emas!" },
  { id: 14, name: "Pasar Malam Lampion", subtitle: "Malam penuh lampion", mechanic: "Malam hari dengan lampu sepeda", theme: "malam", diff: "sulit", t: 18, c: 21, len: 1000, sp: 10.5, rules: { night: true },
    mix: ["gerobak", "skater", "liar", "jemuran", "listrik", "anjing", "monyet"], hint: "Lampu sepeda menyala. Awasi jalan di depan!" },
  { id: 15, name: "Alun-Alun Festival", subtitle: "Bos: Bimo dan Bayu", mechanic: "Bos ketiga: Si Kembar Dua Roda", theme: "festival", diff: "bos", t: 13, c: 16, len: 680, sp: 10.5, book: "rich-dad-poor-dad",
    mix: ["skater", "liar", "gerobak", "lubang", "angkot"], hint: "Si Kembar menunggu di alun-alun!",
    boss: { id: "kembar", name: "Bimo dan Bayu", short: "Si Kembar", hp: 24, maxThrowsPerSec: 3, guardSec: 1.4, intro: "Bimo dan Bayu bertukar lajur tiap 3 detik. LEMPAR keduanya!", win: "Si Kembar Kalah!",
      phases: [{ from: 24, attack: "bola", count: 1 }, { from: 12, attack: "bola", count: 2, hint: "Tinggal satu! Ia makin cepat dan melempar dua bola" }] } },
  { id: 16, name: "Kawasan Industri", subtitle: "Jejak Cetak Gelap", mechanic: "Hancurkan tumpukan koran palsu", theme: "industri", diff: "sulit", t: 16, c: 19, len: 1040, sp: 10.6, fake: 10,
    mix: ["drone", "barikade", "angkot", "lubang", "drone", "liar", "barikade"], hint: "Lempar tumpukan koran palsu bertanda merah!", hint2: "Drone Selebaran! Lempar 2 kali dan jauhi area merah" },
  { id: 17, name: "Jalur Kereta Desa", subtitle: "Rel dan persimpangan", mechanic: "Palang kereta dan dua jalur bercabang", theme: "rel", diff: "sulit", t: 18, c: 21, len: 1060, sp: 10.6, book: "i-am-malala",
    zones: [Z("cabang", 260, 420), Z("cabang", 640, 800)],
    mix: ["palang", "ayam", "palang", "becak", "lubang", "palang", "monyet"], hint: "Usap ke bawah untuk merunduk di bawah palang kereta" },
  { id: 18, name: "Kabut Pegunungan", subtitle: "Kabut tebal di lereng", mechanic: "Temukan pelanggan dengan lonceng", theme: "kabut", diff: "sangat-sulit", t: 19, c: 22, len: 1060, sp: 10.4, book: "bumi-manusia", rules: { fog: true },
    mix: ["lumpur", "lubang", "monyet", "becak", "anjing", "drone"], hint: "Kabut tebal! Bunyikan LONCENG untuk menandai pelanggan" },
  { id: 19, name: "Pengejaran ke Percetakan", subtitle: "Dikejar mobil Cetak Gelap", mechanic: "Lolos dari mobil pengejar dalam 120 detik", theme: "kejar", diff: "sangat-sulit", t: 19, c: 22, len: 1040, sp: 11, time: 120, rules: { chase: true },
    mix: ["barikade", "angkot", "liar", "lumpur", "drone", "lubang", "barikade"], hint: "Jangan sampai tersusul! Kiriman dan Kopi Sachet menjauhkan pengejar" },
  { id: 20, name: "Percetakan Cetak Gelap", subtitle: "Bos akhir: Bos Timbul", mechanic: "Bos akhir tiga fase", theme: "percetakan", diff: "bos-akhir", t: 15, c: 18, len: 760, sp: 10.8, book: "ready-player-one", rules: { special: true },
    mix: ["barikade", "drone", "liar", "listrik", "angkot"], hint: "Antar 15 edisi khusus, lalu hadapi Bos Timbul!",
    boss: { id: "timbul", name: "Bos Timbul", short: "Bos Timbul", hp: 40, maxThrowsPerSec: 3, guardSec: 1.0, intro: "Truk Si Gading! Hindari tumpukan koran palsu dan LEMPAR!", win: "Cetak Gelap Tumbang!",
      phases: [{ from: 40, attack: "tumpukan" }, { from: 26, attack: "drone_barikade", hint: "Fase 2: drone dan barikade! Lompati barikade" }, { from: 12, attack: "cerobong", hint: "Fase 3: lempar saat cerobong belakang terbuka!" }] } },
];

function build(S) {
  const seed = 6000 + S.id * 17, r = rng(seed), ri = (n) => Math.floor(r() * n);
  const zones = S.zones ?? [];
  const zoneNear = (d, m = 0) => zones.find((z) => d >= z.from - m && d <= z.to + m);
  const blocked = (d) => { const z = zoneNear(d, 14); return z && (z.type === "jembatan" || z.type === "cabang"); };
  const E = [{ type: "petunjuk", d: 6, text: S.hint }];
  for (const z of zones) {
    if (z.type === "jembatan") E.push({ type: "petunjuk", d: z.from - 40, text: "Jembatan sempit di depan" });
    if (z.type === "cabang") E.push({ type: "petunjuk", d: z.from - 45, text: "Jalan bercabang! Kiri penuh koin, kanan ada bantuan" });
  }
  // rumah
  const slots = [];
  for (let d = 60; d <= S.len - 40; d += 16) if (!blocked(d)) slots.push(d);
  const need = S.c + (S.fake ? 13 : 0);
  const used = new Set();
  const put = (i, side, e) => { used.add(i + ":" + side); E.push({ d: slots[i], side, ...e }); };
  const free = (i, side) => i >= 0 && i < slots.length && !used.has(i + ":" + side) && !used.has((i - 1) + ":" + side);
  const house = (i, side, customer, high) => put(i, side, { type: "rumah", customer, variant: ri(6), ...(high ? { high: true } : {}) });
  let placed = 0, fakes = 0, side = r() < 0.5 ? -1 : 1;
  const nFake = S.fake ? 13 : 0;
  for (let k = 0; k < need && (placed < S.c || fakes < nFake); k++) {
    let i = Math.floor(((k + 0.2) / need) * slots.length);
    side = -side;
    const wantFake = fakes < nFake && (placed >= S.c || Math.floor(((k + 1) * nFake) / need) > fakes);
    const find = (s) => { for (let j = 0; j < slots.length; j++) { const q = (i + j) % slots.length; if (free(q, s) && !used.has((q + 1) + ":" + s)) return q; } return -1; };
    let q = find(side); if (q < 0) { side = -side; q = find(side); }
    if (S.rules?.chain && !wantFake && q >= 0 && !free(q + 1, side)) { const alt = find(-side); if (alt >= 0 && free(alt + 1, -side)) { side = -side; q = alt; } }
    if (wantFake) { put(q, side, { type: "palsu" }); fakes++; continue; }
    const high = !!S.high && (placed === 0 || r() < S.high);
    house(q, side, true, high); placed++;
    if (high && S.rules?.chain && placed < S.c && q + 1 < slots.length && !used.has((q + 1) + ":" + side) && !used.has((q + 2) + ":" + side)) { house(q + 1, side, true, true); placed++; k++; }
  }
  for (let i = 0; i < slots.length; i++) for (const s of [-1, 1]) if (free(i, s) && !used.has((i + 1) + ":" + s) && r() < 0.35) house(i, s, false);
  // rintangan
  const gap = Math.max(2.7, 3.5 - (S.id - 6) * 0.06) * S.sp;
  let n = 0, hinted = false;
  for (let d = 80; d < S.len - 50; d += gap + r() * 6) {
    d = Math.round(d);
    let type = S.mix[n++ % S.mix.length];
    if (n > S.mix.length && r() < 0.3) type = S.mix[ri(S.mix.length)];
    const z = zoneNear(d, 25);
    if (z?.type === "jembatan") {
      if (d > z.from + 15 && d < z.to - 10) E.push({ type: "lubang", d, lane: 1 + ri(3), lanes: 1 });
      continue;
    }
    if (z?.type === "cabang") {
      if (d > z.from + 25 && d < z.to - 15) { E.push({ type: "lubang", d, lane: ri(2), lanes: 1 }); E.push({ type: "lubang", d: d + 8, lane: 3 + ri(2), lanes: 1 }); }
      continue;
    }
    if (S.hint2 && !hinted && ["monyet", "liar", "drone"].includes(type)) { hinted = true; E.push({ type: "petunjuk", d: d - 45, text: S.hint2 }); }
    const e = { type, d, lane: ri(5) };
    if (type === "skater" || type === "gerobak") { e.lane = ri(4); if (type === "gerobak" && r() < 0.3) e.cross = true; }
    if (type === "lubang" || type === "lumpur" || type === "listrik") { e.lanes = 1 + ri(2); e.lane = ri(6 - e.lanes); }
    if (type === "barikade") { e.lanes = 2 + ri(2); e.lane = ri(6 - e.lanes); }
    if (type === "jemuran" || type === "palang") { e.lane = 0; e.lanes = 5; }
    if (type === "angkot") e.dir = e.lane === 0 ? 1 : e.lane === 4 ? -1 : r() < 0.5 ? -1 : 1;
    if (type === "monyet" || type === "drone") e.lane = 1 + ri(3);
    E.push(e);
    // pasangan rintangan di level sulit, selalu sisakan lajur
    if (S.id >= 12 && ["lubang", "listrik", "lumpur"].includes(type) && r() < 0.5) E.push({ type: "lubang", d: d + 2, lane: e.lane <= 1 ? 4 : 0, lanes: 1 });
    if (type === "lubang" && r() < 0.25 && !zoneNear(d, 40)) E.push({ type: "ramp", d: d - 5, lane: e.lane });
  }
  // koin & power-up
  const obst = E.filter((e) => e.lane !== undefined);
  const clear = (d, l) => !obst.some((o) => Math.abs(o.d - d) < 6 && l >= o.lane - 0 && l < o.lane + (o.lanes ?? (o.type === "gerobak" ? 2 : 1)));
  const laneFor = (d) => { const z = zoneNear(d, 10); for (let k = 0; k < 8; k++) { const l = z?.type === "jembatan" ? 1 + ri(3) : z?.type === "cabang" ? [0, 1, 3, 4][ri(4)] : ri(5); if (clear(d, l)) return l; } return z?.type === "cabang" ? 1 : 2; };
  let coins = 0;
  for (const z of zones) if (z.type === "cabang") for (let k = 0; k < 8; k++) { E.push({ type: "koin", d: z.from + 8 + k * 2, lane: 1 }); coins++; }
  const groups = Math.floor((48 - coins) / 4);
  for (let g = 0; g < groups; g++) {
    const d = Math.round(70 + (g / groups) * (S.len - 130)), z = zoneNear(d, 12);
    if (z?.type === "cabang") continue;
    const l = laneFor(d);
    for (let k = 0; k < 4; k++) E.push({ type: "koin", d: d + k * 2.5, lane: l });
  }
  const pw = S.rules?.chase ? ["kopi", "gelembung", "kopi", "roti", "pelangi", "kopi", "paket"] : ["gelembung", "magnet", "paket", "pelangi", "roti", "kopi"];
  if (S.rules?.fog) pw[5] = "pelangi";
  const forks = zones.filter((z) => z.type === "cabang");
  pw.forEach((item, k) => {
    let d = Math.round(120 + (k / pw.length) * (S.len - 200));
    let l = laneFor(d);
    if (forks[k]) { d = forks[k].from + 12; l = 3; }
    else if (zoneNear(d, 12)?.type === "cabang") d = zoneNear(d, 12).to + 15;
    E.push({ type: "powerup", item, d, lane: l });
  });
  E.sort((a, b) => a.d - b.d);
  const objectives = [{ type: "deliver", target: S.t }];
  if (S.fake) objectives.push({ type: "destroy_fake", target: S.fake });
  objectives.push({ type: S.boss ? "defeat_boss" : "reach_goal", target: 1 });
  const lose = ["no_lives", "target_unreachable"];
  if (S.time) lose.push("time_out");
  if (S.rules?.chase) lose.push("caught");
  return {
    id: S.id, name: S.name, subtitle: S.subtitle, mechanic: S.mechanic, theme: S.theme, difficulty: S.diff, camera: "behind-high", seed, timeLimitSec: S.time ?? null,
    objectives, lose,
    stars: [{ type: "complete" }, { type: "deliver_percent", value: 90 }, { type: "deliver_percent_max_crashes", value: 100, maxCrashes: 2 }],
    spawn: [0, 0, 0], checkpoints: [],
    layout: { length: S.len, lanes: 5, speed: S.sp, customers: S.c, segments: Array.from({ length: S.len / 20 }, (_, i) => ({ type: zones.find((z) => i * 20 >= z.from && i * 20 < z.to)?.type ?? S.theme, length: 20 })), zones },
    entities: E, waves: [], boss: S.boss ?? null, powerups: [...new Set(pw)],
    rewards: { coins: 150 + 25 * S.id, bookId: S.book ?? null, bossBonus: S.boss ? 500 : 0 },
    rules: { lives: 3, sparePapers: 6, invulnSec: 1.5, bellCooldownSec: 3, dogStopSec: 2, ...(S.rules ?? {}) },
  };
}
const base = data.levels.filter((l) => l.id <= 5);
base[1].rewards.bookId = "wonder";
// Ayam Kadut muncul sejak level 3.
for (const l of base.slice(2)) {
  l.entities = l.entities.filter((e) => e.type !== "ayam");
  for (const f of [0.3, 0.62]) l.entities.push({ type: "ayam", d: Math.round(l.layout.length * f), lane: f < 0.5 ? 0 : 4 });
  l.entities.sort((a, b) => a.d - b.d);
}
Object.assign(base[4].boss, { short: "Darto", guardSec: 1.8, intro: "Sejajarkan posisi dengan Darto lalu LEMPAR! Koran tak terbatas", win: "Darto Kalah!" });
base[4].boss.phases[1].hint = "Darto memanggil anjing! Pakai LONCENG";
data.levels = [...base, ...SPEC.map(build)];
delete data.plannedLevels;
writeFileSync(FILE, JSON.stringify(data));
console.log(data.levels.map((l) => l.id + ":" + l.entities.filter((e) => e.customer).length + "/" + l.layout.customers + " k" + l.entities.filter((e) => e.type === "koin").length).join(" "));
