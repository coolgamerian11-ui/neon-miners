import { useEffect, useState } from "react";
import { EVENT_INFO, type GameEvent } from "./events";

export function EventBanner({ event, onAction }: { event: GameEvent | null; onAction: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!event) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [event]);
  if (!event) return null;
  const info = EVENT_INFO[event.kind];
  const left = Math.max(0, Math.ceil((event.endsAt - now) / 1000));
  const color = event.kind === "spike" ? "var(--btc-gold)" : event.kind === "outage" ? "var(--neon-orange)" : "var(--neon-red)";
  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 metal-panel px-4 py-2 flex items-center gap-3"
      style={{ borderColor: color, boxShadow: `0 0 14px ${color}` }}>
      <div>
        <div className="font-pixel text-[11px]" style={{ color }}>{info.title}</div>
        <div className="font-mono-pixel text-[14px] text-muted-foreground">{info.desc} · {left}s</div>
      </div>
      {info.action && (
        <button onClick={onAction} className="btn-buy px-3 py-2 font-pixel text-[10px]">{info.action}</button>
      )}
    </div>
  );
}
