export const SAVE_KEY = "semuaide_loper_koran_v1";
export type Quality = "auto" | "low" | "medium" | "high";
export interface Settings { music: boolean; sfx: boolean; vibration: boolean; leftHanded: boolean; quality: Quality; reduceMotion: boolean }
export interface DailyState { date: string; ids: string[]; progress: Record<string, number>; done: string[]; bonus: boolean }
export interface SaveData {
  version: 1;
  lastSaved: number;
  unlockedLevels: number[];
  levels: Record<string, { stars: number; bestScore: number; wins: number; lossStreak: number; recentWins: number[] }>;
  currency: { coins: number };
  upgrades: Record<string, number>;
  bmx: string;
  cosmetics: string[];
  unlockedBookIds: string[];
  synopsisCards: Record<string, number>;
  portalBookIds: string[];
  daily: DailyState;
  starBonusClaimed: number;
  settings: Settings;
  rewardedRunIds: string[];
}
export interface KV { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }

export function defaultSave(): SaveData {
  return {
    version: 1, lastSaved: 0, unlockedLevels: [1], levels: {}, currency: { coins: 0 }, upgrades: {},
    bmx: "hijau-todak", cosmetics: ["hijau-todak"], unlockedBookIds: [], synopsisCards: {}, portalBookIds: [],
    daily: { date: "", ids: [], progress: {}, done: [], bonus: false }, starBonusClaimed: 0,
    settings: { music: true, sfx: true, vibration: true, leftHanded: false, quality: "auto", reduceMotion: false },
    rewardedRunIds: [],
  };
}

export function browserStore(): KV | null {
  try { const s = window.localStorage; s.getItem(SAVE_KEY); return s; } catch { return null; }
}

export class SaveStore {
  data: SaveData;
  notice: string | null = null;
  constructor(private kv: KV | null = browserStore()) { this.data = this.load(); }
  private load(): SaveData {
    const base = defaultSave();
    if (!this.kv) { this.notice = "Penyimpanan tidak tersedia. Progres hanya bertahan selama halaman terbuka."; return base; }
    let raw: string | null = null;
    try {
      raw = this.kv.getItem(SAVE_KEY);
      if (!raw) return base;
      const p = JSON.parse(raw);
      if (!p || typeof p !== "object" || p.version !== 1 || !Array.isArray(p.unlockedLevels)) throw new Error("rusak");
      return { ...base, ...p, currency: { ...base.currency, ...p.currency }, settings: { ...base.settings, ...p.settings }, daily: { ...base.daily, ...p.daily } };
    } catch {
      try { if (raw) this.kv.setItem(SAVE_KEY + "_cadangan", raw); } catch { /* abaikan */ }
      this.notice = "Data simpanan rusak. Salinannya diamankan dan progres dimulai ulang.";
      return base;
    }
  }
  save() {
    this.data.lastSaved = Date.now();
    try { this.kv?.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch { this.notice = "Progres gagal disimpan di perangkat ini."; }
  }
  /** Hanya menghapus kunci milik game ini. */
  reset() {
    const settings = this.data.settings;
    try { this.kv?.removeItem(SAVE_KEY); } catch { /* abaikan */ }
    this.data = { ...defaultSave(), settings };
    this.save();
  }
}

export function levelRec(s: SaveData, id: number) {
  return (s.levels[id] ??= { stars: 0, bestScore: 0, wins: 0, lossStreak: 0, recentWins: [] });
}
export const totalStars = (s: SaveData) => Object.values(s.levels).reduce((a, l) => a + l.stars, 0);
