import "@fontsource-variable/fredoka";
import "./ui/style.css";
import { FixedLoop } from "./core/loop";
import { Input } from "./core/input";
import { SaveStore, totalStars, type Quality } from "./core/save";
import { Sound } from "./core/audio";
import { StateMachine, type Screen } from "./core/state";
import { fmt } from "./core/format";
import type { Book, BookReward } from "./core/rewards";
import { LEVELS, BOOKS, UPGRADES, BMX, DIFFICULTY, upgradePrice, type LevelDef } from "./game/defs";
import { drive } from "./game/autopilot";
import { Sim, type GameEvent } from "./game/sim";
import { settleRun, buyUpgrade, ensureDaily, MISSIONS, chooseBmx, syncProgress, type RunResult } from "./game/progress";
import { World } from "./render/scene";
import { Hud } from "./ui/hud";
import { I } from "./ui/icons";

declare const __COVERS__: Record<string, string>;
const $ = (id: string) => document.getElementById(id)!;
const screenEl = $("screen");
const store = new SaveStore();
const S = () => store.data;
syncProgress(store.data);
const sound = new Sound();
const sm = new StateMachine<Screen>("menu");

function fatal(msg: string) {
  screenEl.className = "dim";
  screenEl.innerHTML = `<div class="wrap center"><div class="card tc"><h2>Waduh!</h2><p>${msg}</p><button class="btn go" onclick="location.reload()">Muat ulang</button></div></div>`;
}
let world: World;
try { world = new World($("game") as HTMLCanvasElement); }
catch { fatal("Grafis 3D (WebGL) tidak dapat dijalankan di perangkat ini. Coba perbarui peramban atau aktifkan akselerasi perangkat keras."); throw new Error("WebGL tidak tersedia"); }
$("game").addEventListener("webglcontextlost", (e) => { e.preventDefault(); store.save(); loop.stop(); fatal("Tampilan 3D terhenti. Progresmu sudah tersimpan."); });

const hud = new Hud($("hud"));
let sim: Sim; let level: LevelDef = LEVELS[0]; let endT = 0; let result: RunResult | null = null; let back: () => void = showMenu;

const toast = (t: string) => { const e = $("toast"); e.textContent = t; e.hidden = false; setTimeout(() => (e.hidden = true), 3500); };
const buzz = (ms: number) => { if (S().settings.vibration) navigator.vibrate?.(ms); };
const book = (id: string) => BOOKS.find((b) => b.id === id)!;
const stars = (n: number, lg = false) => `<span class="stars ${lg ? "lg" : ""}">${[1, 2, 3].map((i) => `<span class="${i <= n ? "" : "off"}">${I.star}</span>`).join("")}</span>`;
const cover = (b: Book, lg = false) => { const src = b.cover || __COVERS__[b.id]; return src ? `<img class="cover ${lg ? "lg" : ""}" loading="lazy" src="${src}" alt="Sampul ${b.title}">` : `<div class="cover ph ${lg ? "lg" : ""}"><span>${b.title}</span><span>${b.author}</span><em>sampul asli menyusul</em></div>`; };
const coinPill = () => `<div class="pill small">${I.coin}${fmt(S().currency.coins)}</div>`;
const header = (t: string) => `<div class="bar2"><button class="btn" data-a="back" aria-label="Kembali">‹</button><h2>${t}</h2>${coinPill()}</div>`;

let actions: Record<string, (v: string) => void> = {};
screenEl.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>("[data-a]"); if (!b || (b as HTMLButtonElement).disabled) return;
  sound.unlock(); sound.play("click");
  const a = b.dataset.a!; if (a === "back") back(); else actions[a]?.(b.dataset.v ?? "");
});
function show(s: Screen, html: string, acts: typeof actions = {}, cls = "dim", keep = false) {
  sm.set(s); actions = acts; const top = screenEl.scrollTop;
  screenEl.className = cls; screenEl.innerHTML = html; screenEl.scrollTop = keep ? top : 0;
  hud.el.hidden = !(s === "play" || s === "pause"); input.enabled = s === "play"; if (s !== "play") input.reset();
}

const input = new Input($("touch"), hud.get("throwBtn"), hud.get("bellBtn"), {
  drag: (dx) => sim.moveBy((dx / innerWidth) * 9),
  step: (d) => sim.laneStep(d), up: () => sim.jump(), down: () => sim.duck(),
  tap: (side, upper, held) => { if (side > 0) sim.throwPaper(sim.boss ? 0 : upper ? 1 : -1, held); },
  action: (d, held) => sim.throwPaper(d, !!held && !sim.boss), hold: (on) => (world.aimLob = on), aim: (d) => (world.aimSide = d), secondary: () => sim.bell(),
  pause: () => { if (sm.current === "play") pause(); else if (sm.current === "pause") resume(); },
});
hud.get("pauseBtn").addEventListener("click", () => pause());
addEventListener("pointerdown", () => sound.unlock(), { capture: true });
addEventListener("keydown", () => sound.unlock());

function applySettings() {
  const st = S().settings; sound.musicOn = st.music; sound.sfxOn = st.sfx; sound.apply();
  input.leftHanded = st.leftHanded; hud.el.classList.toggle("lefty", st.leftHanded);
  world.reduceMotion = st.reduceMotion; document.body.classList.toggle("calm", st.reduceMotion);
  world.setQuality(st.quality); loop.minFrameMs = st.quality === "low" ? 1000 / 30 : 0;
}
function menuScene() {
  world.setBmx(S().bmx);
  if (sim && world.menuMode) return;
  sim = new Sim(LEVELS[0]); sim.actors = []; sim.pickups = []; sim.speed = 4; world.load(sim, true); sound.intense = false;
}
function showMenu() {
  menuScene(); back = showMenu;
  show("menu", `<div class="wrap"><div class="bar2"><div class="pill small">${I.star}${totalStars(S())}/${LEVELS.length * 3}</div>${coinPill()}</div>
  <h1>Loper Kampung</h1><div class="tag">BMX Koran Pagi</div><div class="spacer"></div>
  <button class="btn go" data-a="play">Main</button>
<a class="btn portal" href="https://semuaide.github.io/">Kembali ke Portal</a>
  <div class="grid2"><button class="btn" data-a="books">Koleksi Buku</button><button class="btn" data-a="shop">Bengkel</button><button class="btn" data-a="missions">Misi</button><button class="btn" data-a="settings">Pengaturan</button></div></div>`,
  { play: showMap, books: () => showBooks(showMenu), shop: () => showShop(showMenu), missions: showMissions, settings: showSettings }, "menu");
}
function showMap() {
  menuScene(); back = showMenu;
  const cur = Math.max(...S().unlockedLevels);
  const areas = ["Kampung Berkah", "Desa Seberang", "Kota Ramai", "Jejak Cetak Gelap"];
  show("map", `<div class="wrap">${header("Peta Kampung")}<div class="pill small" style="align-self:center">${I.star}${totalStars(S())}/${LEVELS.length * 3} bintang · ${LEVELS.length} rute</div>
${areas.map((a, i) => `<div class="area"><h3>${a}</h3><div class="route">${LEVELS.slice(i * 5, i * 5 + 5).map((l) => { const open = S().unlockedLevels.includes(l.id); return `<button class="node ${open ? "" : "locked"} ${l.id === cur ? "cur" : ""}" data-a="go" data-v="${l.id}" ${open ? "" : "disabled"} aria-label="Rute ${l.id} ${l.name}"><span class="num ${l.boss ? "boss" : ""}">${l.id}</span><span class="nm">${l.name}</span>${open ? stars(S().levels[l.id]?.stars ?? 0) : `<span class="lk">${I.lock}</span>`}</button>`; }).join("")}</div></div>`).join("")}</div>`,
    { go: (v) => showPrep(LEVELS[+v - 1]) });
}
function showPrep(l: LevelDef) {
  level = l; back = showMap; const rec = S().levels[l.id]; const t = l.objectives[0].target;
  const ups = UPGRADES.filter((u) => S().upgrades[u.id]).map((u) => `${u.name} ${S().upgrades[u.id]}`).join(", ") || "Belum ada peningkatan";
  show("prep", `<div class="wrap center"><div class="card"><p class="muted tc">Rute ${l.id} · ${DIFFICULTY[l.difficulty] ?? l.difficulty}</p><h2>${l.name}</h2><div class="tc">${stars(rec?.stars ?? 0)}</div>
  <div class="kv"><span>Target</span><b>Kirim ${t} dari ${l.layout.customers} ${l.rules.special ? "edisi khusus" : "koran"}</b></div>
${l.objectives.filter((o) => o.type === "destroy_fake").map((o) => `<div class="kv"><span>Hancurkan</span><b>${o.target} tumpukan koran palsu</b></div>`).join("")}
${l.timeLimitSec ? `<div class="kv"><span>Batas waktu</span><b>${l.timeLimitSec} detik</b></div>` : ""}
  ${l.boss ? `<div class="kv"><span>Lalu kalahkan</span><b>${l.boss.name}</b></div>` : ""}
  <div class="kv"><span>Tantangan baru</span><b style="text-align:right">${l.mechanic}</b></div>
  ${rec?.bestScore ? `<div class="kv"><span>Skor terbaik</span><b>${fmt(rec.bestScore)}</b></div>` : ""}
  ${l.rewards.bookId ? `<div class="kv"><span>Hadiah buku</span><b style="text-align:right">${book(l.rewards.bookId).title}</b></div>` : ""}
  <p class="muted">★ Selesaikan rute · ★★ Kirim 90% · ★★★ Kirim semua, tabrakan maks. 2</p>
  <p class="muted">Peningkatan: ${ups}</p>
  ${(rec?.lossStreak ?? 0) >= 2 ? `<p style="color:#8fe36a">Bu Sinta menyiapkan bantuan: +1 nyawa dan +4 koran.</p>` : ""}
  <button class="btn go" data-a="start">Mulai</button><div class="grid2"><button class="btn" data-a="back">Kembali</button><button class="btn" data-a="shop">Bengkel</button></div></div></div>`,
  { start: () => start(l), shop: () => showShop(() => showPrep(l)) });
}
function start(l: LevelDef) {
  level = l; sim = new Sim(l, S().upgrades, S().levels[l.id]?.lossStreak ?? 0); endT = 0; result = null; sound.intense = false;
  world.setBmx(S().bmx); world.load(sim, false); hud.reset(); hud.update(sim); show("play", "");
}
function pause() {
  if (sm.current !== "play" || sim.status !== "run") return;
  show("pause", `<div class="wrap center"><div class="card"><h2>Jeda</h2><p class="muted tc">${level.name}</p>
  <p class="muted">Seret layar untuk belok. Usap ke atas untuk melompat, ke bawah untuk merunduk. Ketuk LEMPAR untuk pelanggan terdekat, atau seret tombolnya untuk memilih arah.${level.id >= 8 ? " Tahan LEMPAR lalu lepas untuk lemparan melambung." : ""}</p>
  <button class="btn go" data-a="resume">Lanjutkan</button><button class="btn" data-a="again">Ulangi</button><button class="btn" data-a="quit">Ke Menu</button></div></div>`,
  { resume, again: () => start(level), quit: showMenu });
}
function resume() { sound.resume(); show("play", ""); }

function rewardCard(r: BookReward) {
  const b = book(r.bookId);
  const kick = r.kind === "full" ? "Buku baru didapat!" : r.kind === "duplicate" ? `Buku sudah dimiliki · +${r.coins} koin` : r.completed ? "3/3 kartu · Buku lengkap terbuka!" : `Kartu sinopsis ${r.cards}/3`;
  return `<div class="book"><div class="kick">${kick}</div><div class="bookrow">${cover(b)}<div><h3>${b.title}</h3><p class="muted">${b.author}</p></div></div><p>${b.synopsis}</p>
  ${S().unlockedBookIds.includes(b.id) ? `<button class="btn gold" data-a="read" data-v="${b.id}">Baca ringkasan</button>` : `<p class="muted">Kumpulkan ${3 - r.cards} kartu lagi untuk membuka buku lengkap.</p>`}</div>`;
}
function showResult() {
  const r = result!; const next = LEVELS.find((l) => l.id === level.id + 1);
  show("result", `<div class="wrap center"><div class="card"><h2 style="color:${r.won ? "#FFC83D" : "#ff8a80"}">${r.won ? (level.boss ? level.boss.win ?? "Bos Kalah!" : "Rute Selesai!") : "Belum Berhasil"}</h2>
  ${r.won ? stars(r.stars, true) : `<p class="tc">${sim.loseReason}</p>`}
  <div class="kv"><span>Skor${r.best ? " (rekor baru)" : ""}</span><b>${fmt(r.score)}</b></div>
  <div class="kv"><span>Kotak pos / teras</span><b>${sim.boxes} / ${sim.porches}</b></div>
  ${sim.fakeTarget ? `<div class="kv"><span>Koran palsu dihancurkan</span><b>${sim.fakes}</b></div>` : ""}
${r.bmx.map((n) => `<p class="tc" style="color:#FFC83D">BMX baru terbuka: ${n}!</p>`).join("")}
${r.won ? "" : rewardCard(r.book)}
  ${r.lines.map((l) => `<div class="kv muted"><span>${l.label}</span><span>+${fmt(l.coins)}</span></div>`).join("")}
  <div class="kv tot"><span>Koin Warga</span><span>+${fmt(r.coins)}</span></div>
  ${r.won ? rewardCard(r.book) : ""}${r.extraBooks.map(rewardCard).join("")}
  ${r.won && !next ? `<p class="tc">Sindikat Cetak Gelap terbongkar! Kabar Warga kembali dipercaya seluruh kampung. Terima kasih, Raka!</p>` : ""}
  ${r.won && next ? `<button class="btn go" data-a="next">Rute Berikutnya</button>` : `<button class="btn go" data-a="again">Main Lagi</button>`}
  <div class="grid2"><button class="btn" data-a="shop">Bengkel</button><button class="btn" data-a="menu">Menu</button></div></div></div>`,
  { next: () => showPrep(next!), again: () => start(level), shop: () => showShop(showResult), menu: showMenu, read: (v) => showBook(v, showResult) });
}
function showShop(ret: () => void, keep = false) {
  back = ret;
  show("shop", `<div class="wrap">${header("Bengkel BMX")}${UPGRADES.map((u) => { const n = S().upgrades[u.id] ?? 0, p = upgradePrice(u.base, n + 1);
    return `<div class="card"><div class="row" style="gap:12px;align-items:center"><span class="upico">${I[u.id]}</span><div style="flex:1"><h3>${u.name}</h3><div class="pips">${Array.from({ length: u.max }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</div></div><b>${n}/${u.max}</b></div><p class="muted">${u.desc}</p>
    ${n >= u.max ? `<button class="btn" disabled>Maksimal</button>` : `<button class="btn gold" data-a="buy" data-v="${u.id}" ${S().currency.coins < p ? "disabled" : ""}>Tingkatkan · ${I.coin}${fmt(p)}</button>`}</div>`; }).join("")}<h2>BMX Kosmetik</h2><div class="grid2">${BMX.map((b) => { const own = S().cosmetics.includes(b.id), on = S().bmx === b.id, hex = "#" + b.color.toString(16).padStart(6, "0");
return `<div class="card tc"><div class="swatch" style="background:${hex}"></div><b>${b.name}</b>${on ? `<button class="btn" disabled>Dipakai</button>` : own ? `<button class="btn" data-a="bmx" data-v="${b.id}">Pakai</button>` : b.price ? `<button class="btn gold" data-a="bmx" data-v="${b.id}" ${S().currency.coins < b.price ? "disabled" : ""}>${I.coin}${fmt(b.price)}</button>` : `<span class="muted">${I.lock} ${b.req}</span>`}</div>`; }).join("")}</div></div>`,
    { buy: (v) => { if (buyUpgrade(S(), v)) { store.save(); sound.play("power"); showShop(ret, true); } }, bmx: (v) => { if (chooseBmx(S(), v)) { store.save(); world.setBmx(v); sound.play("power"); showShop(ret, true); } } }, "dim", keep);
}
function showBooks(ret: () => void) {
  back = ret;
  show("books", `<div class="wrap">${header("Koleksi Buku")}<p class="muted tc">${S().unlockedBookIds.length} dari ${BOOKS.length} buku terkumpul</p>
  ${BOOKS.map((b) => { const own = S().unlockedBookIds.includes(b.id), c = S().synopsisCards[b.id] ?? 0, lv = LEVELS.find((l) => l.rewards.bookId === b.id);
    return own || c ? `<button class="item" data-a="read" data-v="${b.id}">${cover(b)}<span class="grow"><b>${b.title}</b><br><span class="muted">${b.author}</span><br><span style="color:#FFC83D">${own ? "Buku lengkap" : `Kartu sinopsis ${c}/3`}</span></span></button>`
      : `<div class="item locked"><span class="num">${I.lock}</span><span class="grow"><b>Buku terkunci</b><br><span class="muted">${lv ? `Menangkan rute ${lv.id}` : "Kumpulkan kartu sinopsis"}</span></span></div>`; }).join("")}</div>`,
  { read: (v) => showBook(v, () => showBooks(ret)) });
}
function showBook(id: string, ret: () => void) {
  back = ret; const b = book(id), own = S().unlockedBookIds.includes(id);
  show("book", `<div class="wrap"><div class="book">${cover(b, true)}<h2>${b.title}</h2><p class="muted tc">${b.author}</p>
  ${own ? `<p class="kick tc">Ringkasan lengkap · ±4 menit baca</p>` + b.summary.map((p) => (p.startsWith("## ") ? `<h3>${p.slice(3)}</h3>` : `<p class="read">${p}</p>`)).join("") : `<p>${b.synopsis}</p><p class="muted">Kartu sinopsis ${S().synopsisCards[id] ?? 0}/3. Kumpulkan 3 kartu untuk membaca ringkasan lengkap.</p>`}</div><button class="btn" data-a="back">Kembali</button></div>`);
}
function showMissions() {
  back = showMenu; const d = ensureDaily(S()); store.save();
  show("missions", `<div class="wrap">${header("Misi Harian")}${d.ids.map((id) => { const m = MISSIONS[id], p = d.progress[id] ?? 0; return `<div class="item"><div class="grow"><b>${m.text}</b><div class="meter"><i style="width:${(p / m.goal) * 100}%"></i></div><span class="muted">${p}/${m.goal}</span></div><span class="pill small">${p >= m.goal ? "Selesai" : I.coin + m.coins}</span></div>`; }).join("")}
  <div class="card"><h3>Bonus semua misi</h3><p class="muted">${d.bonus ? "Sudah diterima hari ini." : "200 koin dan 1 kartu sinopsis."} Misi berganti setiap pukul 00.00 WIB.</p></div></div>`);
}
function showSettings(keep: unknown = false) {
  back = showMenu; const st = S().settings;
  const tog = (k: string, t: string) => `<div class="bar2"><span>${t}</span><button class="tog ${(st as any)[k] ? "on" : ""}" data-a="tog" data-v="${k}">${(st as any)[k] ? "Nyala" : "Mati"}</button></div>`;
  const qs: [Quality, string][] = [["auto", "Otomatis"], ["low", "Hemat"], ["medium", "Sedang"], ["high", "Tinggi"]];
  show("settings", `<div class="wrap">${header("Pengaturan")}<div class="card">${tog("music", "Musik")}${tog("sfx", "Efek suara")}${tog("vibration", "Getar")}${tog("leftHanded", "Mode kidal")}${tog("reduceMotion", "Kurangi gerakan")}
  <span>Kualitas grafis</span><div class="seg">${qs.map(([k, t]) => `<button class="${st.quality === k ? "on" : ""}" data-a="q" data-v="${k}">${t}</button>`).join("")}</div></div>
  <button class="btn red" data-a="reset">Hapus progres</button></div>`, {
    tog: (k) => { (st as any)[k] = !(st as any)[k]; store.save(); applySettings(); showSettings(true); },
    q: (k) => { st.quality = k as Quality; store.save(); applySettings(); showSettings(true); },
    reset: () => show("settings", `<div class="wrap center"><div class="card tc"><h2>Hapus progres?</h2><p>Semua rute, koin, dan buku di game ini akan hilang.</p><button class="btn red" data-a="yes">Ya, hapus</button><button class="btn" data-a="no">Batal</button></div></div>`, { yes: () => { store.reset(); showMenu(); }, no: () => showSettings() }),
  }, "dim", keep === true);
}

function onEvent(e: GameEvent) {
  world.onEvent(e);
  switch (e.k) {
    case "throw": sound.play("throw"); break;
    case "score": { const p = world.project(e.x, 2.2, e.d); hud.score(e.pts, e.label, e.good, p.x, p.y); sound.play(e.good ? "good" : "bad"); break; }
    case "coin": sound.play("coin"); break;
    case "power": sound.play("power"); hud.power(e.p, sim.t); break;
    case "crash": sound.play("crash"); hud.flash(); buzz(120); break;
    case "shield": sound.play("bad"); break;
    case "jump": sound.play("jump"); break;
    case "duck": sound.play("throw"); break;
    case "bell": sound.play("bell"); break;
    case "bark": sound.play("bark"); if (level.id <= 3 && sim.dogsStopped === 0) hud.hint("Si Belang datang! Tekan LONCENG atau menghindar", 2200); break;
    case "becak": sound.play("becak"); break;
    case "hint": hud.hint(e.text, e.text.startsWith("Tunggu") ? 1200 : 3400); break;
    case "warn": sound.play("warn"); break;
    case "bossStart": sound.intense = true; sound.play("warn"); hud.hint(level.boss!.intro ?? "LEMPAR!", 4500); break;
    case "splash": sound.play("splash"); break;
    case "bump": sound.play("bad"); buzz(60); break;
    case "bossPhase": sound.play("warn"); hud.hint(level.boss!.phases[sim.boss!.phase - 1]?.hint ?? "", 3200); break;
    case "bossHit": buzz(30); break;
    case "bossDown": hud.hint((level.boss!.short ?? "Bos") + " tumbang!", 1800); break;
    case "end": sound.play(e.won ? "win" : "lose"); sound.intense = false; result = settleRun(S(), sim); store.save(); endT = 1.3; input.enabled = false; break;
  }
}

const loop = new FixedLoop((dt) => {
  if (world.menuMode) { sim.d += 4 * dt; return; }
  if (sm.current !== "play") return;
  sim.step(dt);
  for (const e of sim.events) onEvent(e);
  sim.events.length = 0;
  if (endT > 0) { endT -= dt; if (endT <= 0 && result) showResult(); }
}, (dt) => {
  if (sm.current === "pause") return;
  world.render(dt);
  if (sm.current === "play") hud.update(sim);
  // kualitas otomatis: turunkan resolusi bila lambat
  if (S().settings.quality === "auto" && world.quality === "auto" && loop.frameTimes.length === 120 && sm.current === "play") {
    const avg = loop.frameTimes.reduce((a, b) => a + b, 0) / 120; if (avg > 28) world.setQuality("low"); loop.frameTimes.length = 0;
  }
});
const hide = () => { pause(); store.save(); sound.suspend(); };
document.addEventListener("visibilitychange", () => { if (document.hidden) hide(); else sound.resume(); });
addEventListener("blur", () => pause());
addEventListener("pagehide", () => store.save());
document.addEventListener("gesturestart", (e) => e.preventDefault());
document.addEventListener("dblclick", (e) => e.preventDefault());

applySettings(); showMenu(); loop.start();
if (store.notice) toast(store.notice);
if (new URLSearchParams(location.search).has("uji")) (window as any).__uji = { get sim() { return sim; }, start: (n: number) => start(LEVELS[n - 1]), store, world, LEVELS, showMap, drive, showBook: (id: string) => showBook(id, showMenu), showShop: () => showShop(showMenu), showPrep: (n: number) => showPrep(LEVELS[n - 1]), tick: (n: number) => { for (let i = 0; i < n && sim.status === "run"; i++) { drive(sim); sim.step(1 / 60); for (const e of sim.events) if (e.k === "end" || e.k === "bossStart" || e.k === "power") onEvent(e); sim.events.length = 0; } } };
