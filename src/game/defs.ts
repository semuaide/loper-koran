import levelData from "../data/levels.json";
import bookData from "../data/books.json";
import type { Book } from "../core/rewards";

export const LANE_W = 1.3;
export const laneX = (l: number) => (l - 2) * LANE_W;
export const MAILBOX_X = 3.9;
export const PORCH_X = 5.6;
export const BALCONY_Y = 3.6;

export type EnemyType = "anjing" | "becak" | "skater" | "gerobak" | "ayam" | "monyet" | "liar" | "drone";
export type ObstacleType = "lubang" | "ramp" | "jemuran" | "lumpur" | "listrik" | "angkot" | "palang" | "barikade";
export type PowerType = "kopi" | "magnet" | "pelangi" | "gelembung" | "roti" | "paket";
export const ENEMIES: Record<EnemyType, string> = { anjing: "Si Belang", becak: "Becak Pak Udin", skater: "Skater Jeki", gerobak: "Penjual Gorengan", ayam: "Ayam Kadut", monyet: "Monyet Pencuri Momon", liar: "Pengendara Liar", drone: "Drone Selebaran" };
export const OBSTACLES: ObstacleType[] = ["lubang", "ramp", "jemuran", "lumpur", "listrik", "angkot", "palang", "barikade"];
export const POWERS: Record<PowerType, { name: string; dur: number; color: string; desc: string }> = {
  kopi: { name: "Kopi Sachet", dur: 5, color: "#c8743a", desc: "Lebih cepat dan menembus rintangan ringan" },
  magnet: { name: "Magnet Sedot", dur: 8, color: "#e53935", desc: "Menarik koin dan koran" },
  pelangi: { name: "Koran Pelangi", dur: 6, color: "#b04fe0", desc: "Setiap lemparan tepat sasaran" },
  gelembung: { name: "Helm Gelembung", dur: 15, color: "#38b6ff", desc: "Menahan 1 tabrakan" },
  roti: { name: "Roti Bakar", dur: 0, color: "#e8a33d", desc: "+1 nyawa" },
  paket: { name: "Paket Koran", dur: 0, color: "#8d99a6", desc: "+8 koran" },
};
export const UPGRADES = [
  { id: "rangka", name: "Rangka Bambu Ringan", max: 4, base: 300, desc: "+1 nyawa di tingkat 2 dan 4. Tingkat 1 dan 3 menambah waktu kebal 0,3 detik." },
  { id: "tas", name: "Tas Selempang", max: 5, base: 200, desc: "+3 koran cadangan per tingkat." },
  { id: "sarung", name: "Sarung Tangan Bidik", max: 4, base: 250, desc: "Area tangkap kotak pos +15% per tingkat." },
  { id: "roda", name: "Roda Empuk", max: 5, base: 200, desc: "Kecepatan maksimal +4% dan pulih dari lumpur 15% lebih cepat per tingkat." },
  { id: "lonceng", name: "Lonceng Kuningan", max: 3, base: 350, desc: "Jeda lonceng −0,4 detik per tingkat. Tingkat 3 membuat skater menjauh." },
  { id: "ganda", name: "Koran Ganda", max: 3, base: 500, desc: "+10% peluang per tingkat agar lemparan memantul ke pelanggan kedua di sisi yang sama." },
];
export const upgradePrice = (base: number, next: number) => base * next;

export interface BmxDef { id: string; name: string; color: number; accent: number; price?: number; stars?: number; level?: number; req: string }
export const BMX: BmxDef[] = [
  { id: "hijau-todak", name: "BMX Hijau Todak", color: 0x2f9e5b, accent: 0xc9d1d9, req: "Sepeda awal" },
  { id: "merah-cabe", name: "Merah Cabe", color: 0xe0302a, accent: 0x2a2a2a, price: 1500, req: "1.500 koin" },
  { id: "biru-langit", name: "Biru Langit", color: 0x3fb4ff, accent: 0xffffff, stars: 25, req: "Kumpulkan 25 bintang" },
  { id: "emas-warga", name: "Emas Warga", color: 0xffc21a, accent: 0x7a4a10, level: 20, req: "Menangkan rute 20" },
];
export const DIFFICULTY: Record<string, string> = { mudah: "Mudah", sedang: "Sedang", sulit: "Sulit", "sangat-sulit": "Sangat sulit", bos: "Bos", "bos-akhir": "Bos akhir" };

export interface EntityDef { type: string; d: number; lane?: number; side?: number; customer?: boolean; variant?: number; lanes?: number; item?: string; cross?: boolean; text?: string; high?: boolean; dir?: number }
export interface ZoneDef { type: "jembatan" | "turunan" | "angin" | "cabang"; from: number; to: number; dir?: number }
export interface BossDef { id: string; name: string; short?: string; hp: number; maxThrowsPerSec: number; guardSec?: number; intro?: string; win?: string; phases: { from: number; attack: string; count?: number; hint?: string }[] }
export interface LevelDef {
  id: number; name: string; subtitle: string; mechanic: string; theme: string; difficulty: string; camera: string; seed: number; timeLimitSec: number | null;
  objectives: { type: string; target: number }[]; lose: string[];
  stars: { type: string; value?: number; maxCrashes?: number }[];
  layout: { length: number; lanes: number; speed: number; customers: number; segments: { type: string; length: number }[]; zones?: ZoneDef[] };
  entities: EntityDef[];
  boss: BossDef | null;
  powerups: string[];
  rewards: { coins: number; bookId: string | null; bossBonus: number };
  rules: { lives: number; sparePapers: number; invulnSec: number; bellCooldownSec: number; dogStopSec: number; chain?: boolean; slippery?: boolean; night?: boolean; fog?: boolean; chase?: boolean; special?: boolean };
}
export const LEVELS = levelData.levels as unknown as LevelDef[];
export const BOOKS = bookData as Book[];
export const BOSS_IDS = ["darto", "warsi", "kembar", "timbul"];

export function validateLevels(levels: LevelDef[], books: Book[], minLevels = 20): string[] {
  const err: string[] = [];
  if (levels.length < minLevels) err.push("Level kurang dari " + minLevels);
  const ids = new Set<number>();
  const ok = new Set<string>([...Object.keys(ENEMIES), ...OBSTACLES, "rumah", "koin", "powerup", "petunjuk", "palsu"]);
  for (const l of levels) {
    if (ids.has(l.id)) err.push("ID ganda " + l.id);
    ids.add(l.id);
    if (!l.objectives.length || !l.lose?.length) err.push("Level " + l.id + " tanpa syarat menang/kalah");
    const cust = l.entities.filter((e) => e.type === "rumah" && e.customer).length;
    const target = l.objectives.find((o) => o.type === "deliver")?.target ?? 0;
    if (cust !== l.layout.customers || target > cust || target <= 0) err.push("Level " + l.id + ": jumlah pelanggan tidak cocok");
    const fake = l.objectives.find((o) => o.type === "destroy_fake")?.target ?? 0;
    if (fake > l.entities.filter((e) => e.type === "palsu").length) err.push("Level " + l.id + ": tumpukan palsu kurang");
    if (l.boss && !BOSS_IDS.includes(l.boss.id)) err.push("Level " + l.id + ": bos tidak dikenal");
    for (const e of l.entities) {
      if (!ok.has(e.type)) err.push("Level " + l.id + ": entitas " + e.type + " tidak dikenal");
      if (e.type === "powerup" && !(e.item! in POWERS)) err.push("Level " + l.id + ": power-up " + e.item + " tidak dikenal");
    }
    if (l.rewards.bookId && !books.some((b) => b.id === l.rewards.bookId)) err.push("Level " + l.id + ": buku tidak dikenal");
  }
  return err;
}
