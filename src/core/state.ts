export type Screen = "menu" | "map" | "prep" | "play" | "pause" | "result" | "shop" | "books" | "book" | "missions" | "settings";
export class StateMachine<S extends string> {
  private listeners: ((s: S, prev: S) => void)[] = [];
  constructor(public current: S) {}
  on(fn: (s: S, prev: S) => void) { this.listeners.push(fn); }
  set(s: S) { const prev = this.current; this.current = s; this.listeners.forEach((f) => f(s, prev)); }
}
