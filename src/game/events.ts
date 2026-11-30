export type EventKind = "spike" | "outage" | "hack";
export interface GameEvent { kind: EventKind; endsAt: number }
export const EVENT_INFO: Record<EventKind, { title: string; desc: string; secs: number; action?: string }> = {
  spike: { title: "₿ PRICE SPIKE!", desc: "Bitcoin is pumping — income ×3", secs: 20 },
  outage: { title: "⚠ POWER OUTAGE", desc: "All rigs are down — mining stopped", secs: 30, action: "RESTART POWER" },
  hack: { title: "☠ HACKER ATTACK", desc: "Block it or lose 10% of your BTC", secs: 10, action: "BLOCK HACK" },
};
export const HACK_LOSS = 0.1;
export const eventIncomeMult = (e: GameEvent | null) => !e ? 1 : e.kind === "spike" ? 3 : e.kind === "outage" ? 0 : 1;
export function rollEvent(now: number, r = Math.random()): GameEvent {
  const kind: EventKind = r < 0.4 ? "spike" : r < 0.7 ? "outage" : "hack";
  return { kind, endsAt: now + EVENT_INFO[kind].secs * 1000 };
}
