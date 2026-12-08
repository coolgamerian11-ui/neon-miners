import { memo } from "react";
import type { GpuModel } from "./types";
import { PixelFan } from "./PixelSprites";

/** Native-grid metal enclosure inspired by real air/hydro mining units. */
export const PixelAsic = memo(function PixelAsic({ model, large = false }: {
  model: GpuModel; large?: boolean;
}) {
  const scale = large ? 2 : 1;
  const hydro = model.tier === "quantum";
  return (
    <div className="relative" style={{ width: 124 * scale, height: 76 * scale }}>
      <svg viewBox="0 0 124 76" width={124 * scale} height={76 * scale}
        shapeRendering="crispEdges" role="img" aria-label={`${model.name} ${hydro ? "hydro-cooled" : "dual-fan"} silver ASIC miner`}>
        <path d="M8 68h100v4H8z" fill="var(--asic-shadow)" />
        {/* Stepped isometric roof, front and deep aluminum side. */}
        <path d="M12 15h8v-2h8v-2h8V9h8V7h8V5h56v2h4v54h-8v2h-8v2h-8v2H12z" fill="var(--asic-edge)" />
        <path d="M14 16h7v-2h8v-2h8v-2h8V8h8V6h53v2h4v3h-8v2h-8v2h-8v2H14z" fill="var(--asic-roof)" />
        <path d="M57 19h26v-2h8v-2h8v-2h11v47h-7v2h-8v2h-8v2H57z" fill="var(--asic-side)" />
        <path d="M59 22h25v-2h8v-2h8v-2h8v2h-7v2h-8v2h-8v2H59zM59 53h25v-2h8v-2h8v-2h8v2h-7v2h-8v2h-8v2H59z" fill="var(--asic-edge)" />
        <path d="M59 25h25v-2h8v-2h8v-2h8v1h-7v2h-8v2h-8v2H59zM59 56h25v-2h8v-2h8v-2h8v1h-7v2h-8v2h-8v2H59z" fill="var(--asic-highlight)" />
        <rect x="13" y="18" width="43" height="48" fill="var(--asic-front)" />
        <rect x="14" y="18" width="41" height="7" fill="var(--asic-roof)" />
        <rect x="38" y="19" width="6" height="4" fill="var(--asic-shadow)" />
        <rect x="39" y="22" width="4" height="1" fill="var(--asic-edge)" />
        <rect x="47" y="20" width="2" height="2" fill="var(--neon-green)" className="led-blink" />
        <rect x="51" y="20" width="2" height="2" fill="var(--neon-red)" />
        {hydro ? (
          <g>
            {[29, 46, 60].map((y, i) => (
              <g key={y}>
                <rect x="16" y={y - 2} width="6" height="5" fill="var(--asic-edge)" />
                <rect x="43" y={y - 2} width="7" height="5" fill="var(--asic-highlight)" />
                <path d={`M18 ${y}h-7v4H7v6h4v4h12v-4h4v-5h8v-4h9`}
                  fill="none" stroke="var(--asic-hose)" strokeWidth="3" />
                <path d={`M18 ${y}h-7v4H7v6h4v4h12v-4h4v-5h8v-4h9`}
                  fill="none" stroke="var(--asic-highlight)" strokeWidth="1" strokeDasharray="1 2" />
                <rect x="17" y={y - 1} width="3" height="3" fill="var(--asic-shadow)" />
                <rect x="45" y={y - 1} width="3" height="3" fill={i === 1 ? "var(--asic-shadow)" : "var(--asic-edge)"} />
              </g>
            ))}
          </g>
        ) : (
          <g>
            {[26, 46].map(y => (
              <g key={y}>
                <rect x="14" y={y} width="25" height="21" fill="var(--asic-shadow)" />
                <PixelFan x={17} y={y + 1} size={19} color="var(--asic-edge)" trim="var(--asic-highlight)" />
                {[15, 37].map(x => <rect key={x} x={x} y={y + 1} width="1" height="1" fill="var(--asic-highlight)" />)}
              </g>
            ))}
            <rect x="40" y="26" width="14" height="40" fill="var(--asic-roof)" />
            {[28, 38, 48].map(y => <PixelFan key={y} x={43} y={y} size={8} color="var(--asic-edge)" trim="var(--asic-shadow)" slow />)}
            <rect x="43" y="59" width="4" height="5" fill="var(--asic-shadow)" />
            <rect x="49" y="59" width="4" height="5" fill="var(--asic-shadow)" />
            <path d="M39 27h2v6h-2v9h2v8h-2v7" stroke="var(--neon-orange)" fill="none" />
          </g>
        )}
        {[19, 63].map(y => <rect key={y} x="54" y={y} width="2" height="2" fill="var(--asic-highlight)" />)}
        <rect x="66" y="58" width="16" height="3" fill="var(--asic-roof)" />
        <rect x="66" y="58" width="2" height="3" fill={model.color} />
        <path d="M17 68h7v2h-7zM93 65h7v2h-7z" fill="var(--asic-shadow)" />
      </svg>
    </div>
  );
});