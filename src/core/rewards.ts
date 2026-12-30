import type { SaveData } from "./save";
export interface Book { id: string; title: string; author: string; cover: string | null; synopsis: string; summary: string[] }
export interface BookReward { bookId: string; kind: "full" | "card" | "duplicate"; cards: number; completed: boolean; coins: number }
export const CARDS_PER_BOOK = 3;
export const DUPLICATE_COINS = 100;

function mark(s: SaveData, id: string) { if (!s.portalBookIds.includes(id)) s.portalBookIds.push(id); }

export function grantFullBook(s: SaveData, id: string): BookReward {
  mark(s, id);
  if (s.unlockedBookIds.includes(id)) { s.currency.coins += DUPLICATE_COINS; return { bookId: id, kind: "duplicate", cards: CARDS_PER_BOOK, completed: false, coins: DUPLICATE_COINS }; }
  s.unlockedBookIds.push(id);
  delete s.synopsisCards[id];
  return { bookId: id, kind: "full", cards: CARDS_PER_BOOK, completed: true, coins: 0 };
}

/** Utamakan buku yang belum dimiliki; lanjutkan buku yang kartunya sudah terkumpul. */
export function pickCardBook(s: SaveData, books: Book[], prefer: string[] = []): string {
  const open = books.filter((b) => !s.unlockedBookIds.includes(b.id)).map((b) => b.id);
  if (!open.length) return books[s.rewardedRunIds.length % books.length].id;
  const partial = open.filter((id) => (s.synopsisCards[id] ?? 0) > 0).sort((a, b) => s.synopsisCards[b] - s.synopsisCards[a]);
  if (partial.length) return partial[0];
  return prefer.find((id) => open.includes(id)) ?? open[0];
}

export function grantCard(s: SaveData, id: string): BookReward {
  mark(s, id);
  if (s.unlockedBookIds.includes(id)) { s.currency.coins += DUPLICATE_COINS; return { bookId: id, kind: "duplicate", cards: CARDS_PER_BOOK, completed: false, coins: DUPLICATE_COINS }; }
  const n = (s.synopsisCards[id] ?? 0) + 1;
  if (n >= CARDS_PER_BOOK) { delete s.synopsisCards[id]; s.unlockedBookIds.push(id); return { bookId: id, kind: "card", cards: n, completed: true, coins: 0 }; }
  s.synopsisCards[id] = n;
  return { bookId: id, kind: "card", cards: n, completed: false, coins: 0 };
}

/** true jika runId ini belum pernah diberi hadiah. */
export function claimRun(s: SaveData, runId: string): boolean {
  if (s.rewardedRunIds.includes(runId)) return false;
  s.rewardedRunIds.push(runId);
  if (s.rewardedRunIds.length > 100) s.rewardedRunIds.splice(0, s.rewardedRunIds.length - 100);
  return true;
}
