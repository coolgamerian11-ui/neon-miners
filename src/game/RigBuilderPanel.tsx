import { PART_CATS, PARTS, MAX_RIGS, benchComplete, partOf, rigBonus, type Bench, type BuiltRig, type PartCat } from "./rigs";

const BASE_COLORS = ["var(--muted-foreground)", "var(--neon-blue)", "var(--neon-purple)", "var(--neon-orange)", "var(--neon-green)"];
const tierColor = (t: number) => BASE_COLORS[t < 5 ? t : Math.min(4, Math.floor((t - 5) / 10))] ?? "var(--muted-foreground)";
const fmt = (n: number) => (n >= 1e6 ? n.toExponential(2) : n >= 1 ? n.toFixed(2) : n.toFixed(3));

function PartSprite({ cat, tier, size = 28 }: { cat: PartCat; tier: number; size?: number }) {
  const c = tierColor(tier);
  const px: Record<PartCat, string[]> = {
    motherboard: ["gggggggg", "gccgsssg", "gccgsssg", "gggggggg", "gmmmmmmg", "gggggggg"],
    cpu: ["s.s.s.s.", "gggggggg", "gccccccg", "gccccccg", "gggggggg", "s.s.s.s."],
    ram: ["........", "gggggggg", "gcgcgcgc", "gggggggg", "sssssss.", "........"],
    psu: ["gggggggg", "gsssssgg", "gs.c.sgg", "gsssssgg", "gggggggc", "gggggggg"],
  };
  const pal: Record<string, string> = { g: "#1c2228", c, s: "#8a96a2", m: "#3a4450" };
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 8 6" shapeRendering="crispEdges">
      {px[cat].flatMap((row, y) => row.split("").map((ch, x) =>
        ch === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={pal[ch]} />))}
    </svg>
  );
}

export function RigBuilderPanel({ btc, bench, rigs, onBuyPart, onAssemble }:
  { btc: number; bench: Bench; rigs: BuiltRig[]; onBuyPart: (cat: PartCat, tier: number) => void; onAssemble: () => void }) {
  const ready = benchComplete(bench);
  const full = rigs.length >= MAX_RIGS;
  return (
    <div className="p-3 space-y-3">
      <h2 className="font-pixel text-[11px] text-neon-cyan">⚒ RIG BUILDER</h2>
      <div className="font-mono-pixel text-[13px] text-muted-foreground">
        Install a motherboard, CPU, RAM and PSU on the bench, then assemble the rig. Each rig adds permanent income. All four parts at the same tier = ×1.5 bonus.
      </div>
      <div className="metal-panel p-3 neon-frame">
        <div className="font-pixel text-[10px] text-neon-orange mb-2">▶ WORKBENCH</div>
        <div className="grid grid-cols-2 gap-2">
          {PART_CATS.map(c => {
            const t = bench[c.id];
            return (
              <div key={c.id} className="border border-[color:var(--metal-light)] bg-black/50 p-2 flex items-center gap-2 min-w-0">
                {t != null ? <PartSprite cat={c.id} tier={t} /> : <span className="font-pixel text-[12px] text-muted-foreground w-7 text-center">{c.icon}</span>}
                <div className="min-w-0">
                  <div className="font-pixel text-[8px] text-muted-foreground">{c.label}</div>
                  <div className="font-mono-pixel text-[12px] truncate" style={{ color: t != null ? tierColor(t) : undefined }}>
                    {t != null ? partOf(c.id, t).name : "empty"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="font-mono-pixel text-[13px] text-neon-green">
            {ready ? `+${(rigBonus(bench) * 100).toFixed(1)}% income` : "Fill all 4 slots"}
          </span>
          <button onClick={onAssemble} disabled={!ready || full} className="btn-buy px-3 py-2 font-pixel text-[10px]">
            {full ? "MAX RIGS" : "ASSEMBLE ▶"}
          </button>
        </div>
      </div>

      <div className="metal-panel p-3">
        <div className="font-pixel text-[10px] text-neon-cyan mb-2">▶ BUILT RIGS {rigs.length}/{MAX_RIGS}</div>
        {rigs.length === 0 ? <div className="font-mono-pixel text-[12px] text-muted-foreground">No rigs yet.</div> : (
          <div className="space-y-1">
            {rigs.map((r, i) => (
              <div key={r.id} className="flex items-center gap-1">
                <span className="font-pixel text-[9px] text-muted-foreground w-10">RIG {i + 1}</span>
                {PART_CATS.map(c => <PartSprite key={c.id} cat={c.id} tier={r.parts[c.id]} size={20} />)}
                <span className="ml-auto font-mono-pixel text-[12px] text-neon-green">+{(rigBonus(r.parts) * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {PART_CATS.map(c => (
        <div key={c.id} className="space-y-1">
          <div className="font-pixel text-[10px] text-neon-orange">▶ {c.label.toUpperCase()}</div>
          {PARTS.filter(p => p.cat === c.id).map(p => (
            <div key={p.name} className="metal-panel p-2 flex items-center gap-2">
              <PartSprite cat={p.cat} tier={p.tier} />
              <div className="flex-1 min-w-0">
                <div className="font-pixel text-[9px] truncate" style={{ color: tierColor(p.tier) }}>{p.name}</div>
                <div className="font-mono-pixel text-[11px] text-muted-foreground">+{(p.bonus * 100).toFixed(1)}%</div>
              </div>
              <div className="font-pixel text-[10px] btc-text">₿{fmt(p.price)}</div>
              <button onClick={() => onBuyPart(p.cat, p.tier)} disabled={btc < p.price || bench[p.cat] === p.tier}
                className="btn-buy px-2 py-1 font-pixel text-[9px]">{bench[p.cat] === p.tier ? "ON" : "BUY"}</button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
