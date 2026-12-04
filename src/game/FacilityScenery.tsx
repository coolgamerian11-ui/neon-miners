const SCENE_NAMES = [
  "ORBITAL RING", "LUNAR BASE", "MARS COLONY", "ASTEROID MINE", "GAS GIANT RIG",
  "DYSON SWARM", "NEBULA FORGE", "PULSAR ARRAY", "BLACK HOLE TAP", "GALACTIC CORE",
] as const;
const VARIANT_NAMES = ["MK-I", "MK-II", "PRO", "ULTRA", "OMEGA"] as const;
const PALETTES = [
  { accent: "var(--neon-cyan)", secondary: "var(--neon-blue)", surface: "var(--metal-mid)" },
  { accent: "var(--neon-green)", secondary: "var(--neon-cyan)", surface: "var(--metal-light)" },
  { accent: "var(--neon-orange)", secondary: "var(--btc-gold)", surface: "var(--neon-orange)" },
  { accent: "var(--neon-purple)", secondary: "var(--neon-cyan)", surface: "var(--neon-purple)" },
  { accent: "var(--btc-gold)", secondary: "var(--neon-green)", surface: "var(--btc-gold)" },
] as const;

interface ExpandedScene {
  index: number;
  kind: number;
  variant: number;
  name: string;
  accent: string;
  secondary: string;
  surface: string;
}

export function getExpandedFacilityScene(id: string): ExpandedScene | null {
  const match = /^x-fac-(\d+)$/.exec(id);
  if (!match) return null;
  const index = Number(match[1]);
  if (!Number.isInteger(index) || index < 0 || index >= 50) return null;
  const kind = index % 10;
  const variant = Math.floor(index / 10);
  const palette = PALETTES[variant]!;
  return {
    index, kind, variant,
    name: `${SCENE_NAMES[kind]!} · ${VARIANT_NAMES[variant]!}`,
    ...palette,
  };
}

export function getExpandedFacilityVisuals(id: string) {
  const scene = getExpandedFacilityScene(id);
  if (!scene) return null;
  return {
    background: `linear-gradient(180deg, color-mix(in oklab, ${scene.accent} 12%, var(--background)) 0 58%, var(--background) 58% 100%)`,
    accent: scene.accent,
    glow: `color-mix(in oklab, ${scene.accent} 65%, transparent)`,
    floor: `linear-gradient(180deg, color-mix(in oklab, ${scene.surface} 22%, var(--background)) 0 30%, var(--background) 30% 100%)`,
    label: `// ${scene.name}`,
  };
}

const stars = Array.from({ length: 52 }, (_, i) => ({
  x: (i * 137 + 31) % 790,
  y: (i * 71 + 19) % 390,
  size: i % 9 === 0 ? 4 : 2,
}));

function StarField({ accent, secondary }: { accent: string; secondary: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      {stars.map((star, i) => (
        <rect key={i} x={star.x} y={star.y} width={star.size} height={star.size}
          fill={i % 5 === 0 ? accent : i % 7 === 0 ? secondary : "var(--foreground)"}
          opacity={i % 3 === 0 ? 0.9 : 0.45}
          className={i % 6 === 0 ? "pulse-glow" : undefined}
          style={{ animationDelay: `${-i * 0.11}s` }} />
      ))}
    </svg>
  );
}

function SceneArt({ scene }: { scene: ExpandedScene }) {
  const { kind, variant, accent, secondary, surface } = scene;
  const common = { stroke: accent, strokeWidth: 2, fill: "none" } as const;
  const modules = Array.from({ length: variant + 1 }, (_, i) => i);

  if (kind === 0) return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      <path d="M0 390h70v-8h80v-8h90v8h80v8h90v10h100v100H0z" fill="color-mix(in oklab, var(--neon-blue) 28%, var(--background))" />
      <path d="M0 410h100v-6h90v8h110v-5h100v93H0z" fill="color-mix(in oklab, var(--neon-cyan) 16%, var(--background))" />
      <g className="scene-orbit" style={{ transformOrigin: "210px 220px" }}>
        <ellipse cx="210" cy="220" rx="150" ry="70" {...common} strokeWidth="12" strokeDasharray="34 12" />
        <ellipse cx="210" cy="220" rx="112" ry="48" {...common} opacity="0.45" />
      </g>
      <path d="M170 180h80v18h20v44h-20v18h-80v-18h-20v-44h20z" fill="var(--metal-dark)" stroke={accent} strokeWidth="3" />
      <rect x="184" y="198" width="52" height="40" fill="var(--background)" stroke={secondary} />
      {modules.map(i => <rect key={i} x={190 + i * 10} y="208" width="6" height="18" fill={i % 2 ? secondary : accent} className="pulse-glow" />)}
      <path d="M150 205H70v30h80m120-30h80v30h-80" {...common} strokeWidth="5" />
      {[70, 350].map(x => <g key={x}><rect x={x - 55} y="198" width="55" height="44" fill="color-mix(in oklab, var(--neon-blue) 30%, var(--background))" stroke={secondary} /><path d={`M${x - 44} 198v44m11-44v44m11-44v44m11-44v44m11-44v44`} {...common} opacity="0.45" /></g>)}
    </svg>
  );

  if (kind === 1 || kind === 2) {
    const mars = kind === 2;
    return (
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
        <path d={mars ? "M0 330h90v-20h90v10h80v-30h110v20h90v-10h110v30h130v170H0z" : "M0 360h80v-12h70v8h110v-20h90v14h110v-8h120v18h120v140H0z"}
          fill={`color-mix(in oklab, ${mars ? "var(--neon-orange)" : "var(--metal-light)"} 32%, var(--background))`} />
        <path d="M0 410h130v-14h100v10h120v-18h130v12h140v100H0z" fill="var(--metal-dark)" opacity="0.7" />
        {mars && <><rect x="610" y="65" width="18" height="18" fill={secondary} opacity="0.5" /><rect x="660" y="105" width="10" height="10" fill={secondary} opacity="0.35" /></>}
        {!mars && <path d="M610 55h30v4h12v10h6v24h-6v10h-12v4h-30v-4h-12V93h-6V69h6V59h12z" fill="var(--neon-blue)" opacity="0.65" />}
        {[75, 245].map((x, i) => <g key={x}>
          <path d={`M${x} 350v-58h12v-20h16v-12h48v12h16v20h12v58z`} fill="var(--metal-dark)" stroke={accent} strokeWidth="3" />
          <path d={`M${x + 20} 292h84v58h-84z`} fill={`color-mix(in oklab, ${secondary} 20%, var(--background))`} />
          <path d={`M${x + 30} 300v42m18-42v42m18-42v42m18-42v42`} {...common} opacity="0.5" />
          <rect x={x + 40} y="326" width="24" height="24" fill={i ? secondary : accent} className="pulse-glow" />
        </g>)}
        <g className="scene-drift">
          <rect x="390" y="340" width="72" height="26" fill="var(--metal-mid)" stroke={accent} />
          <rect x="404" y="320" width="30" height="20" fill="var(--background)" stroke={secondary} />
          <path d="M420 320v-32h18" {...common} /><rect x="436" y="282" width="8" height="8" fill={accent} className="flicker" />
          {[398, 446].map(x => <rect key={x} x={x} y="366" width="18" height="18" fill="var(--background)" stroke={surface} strokeWidth="5" />)}
        </g>
      </svg>
    );
  }

  if (kind === 3) return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      {[[90,110,58],[510,100,34],[610,290,46],[380,245,24]].map(([x,y,s], i) => <path key={i} d={`M${x!-s!} ${y}v-${s!/2}h${s!/3}v-${s!/3}h${s!}v${s!/4}h${s!/2}v${s!}h-${s!/2}v${s!/3}h-${s!}v-${s!/2}h-${s!/3}z`} fill="var(--metal-dark)" stroke={i % 2 ? secondary : surface} strokeWidth="3" />)}
      <path d="M20 390h90v-20h80v-30h100v20h90v30h100v110H20z" fill="color-mix(in oklab, var(--metal-light) 24%, var(--background))" />
      <path d="M120 340V180h24v160m-36-160h48v16h-48z" fill="var(--metal-mid)" stroke={accent} strokeWidth="3" />
      <g className="scene-drill"><path d="M132 196h120v20H132z" fill={secondary} /><path d="M252 196h20v20h16v20h16v20h-20v-12h-20v-16h-16z" fill={accent} /></g>
      <path d="M150 360h180v18H150z" fill="var(--background)" stroke={accent} /><path d="M160 360v18m24-18v18m24-18v18m24-18v18m24-18v18m24-18v18" {...common} />
      {modules.map(i => <rect key={i} x={310 + i * 16} y={300 - i * 9} width="8" height="8" fill={accent} className="pixel-flash" />)}
    </svg>
  );

  if (kind === 4) return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      <path d="M40 60h240v10h50v24h30v40h20v220h-20v40h-30v24h-50v10H40v-10H10v-24h-20v-40h-20V134h20V94h20V70h30z" fill={`color-mix(in oklab, ${surface} 48%, var(--background))`} />
      {[120,180,250,320].map((y,i) => <path key={y} d={`M-10 ${y}h80v-8h90v12h100v-10h110`} stroke={i % 2 ? secondary : accent} strokeWidth="14" opacity="0.35" fill="none" />)}
      <path d="M190 260h30v10h20v24h-20v10h-30v-10h-20v-24h20z" fill="var(--background)" stroke={accent} className="pulse-glow" />
      <g className="scene-drift"><path d="M330 260h160v20h20v50H330z" fill="var(--metal-dark)" stroke={accent} strokeWidth="3" /><path d="M350 260v-50h20v50m80 0v-80h20v80" {...common} strokeWidth="5" /><path d="M350 330v30m120-30v30" {...common} strokeWidth="8" />{modules.map(i => <rect key={i} x={350 + i * 24} y="282" width="14" height="20" fill={secondary} className="pulse-glow" />)}</g>
      <path d="M560 110h12v20h10v30h-10v20h-12v-20h-10v-30h10z" fill={secondary} className="flicker" />
    </svg>
  );

  if (kind === 5) return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      <path d="M150 100h100v10h40v20h24v30h16v40h10v100h-10v40h-16v30h-24v20h-40v10H150v-10h-40v-20h-24v-30H70v-40H60V200h10v-40h16v-30h24v-20h40z" fill={secondary} opacity="0.85" />
      <path d="M150 130h100v10h30v20h20v30h10v120h-10v30h-20v20h-30v10H150v-10h-30v-20h-20v-30H90V190h10v-30h20v-20h30z" fill={accent} className="pulse-glow" />
      <g className="scene-orbit" style={{ transformOrigin: "200px 250px" }}>
        <ellipse cx="200" cy="250" rx="260" ry="130" {...common} strokeDasharray="8 14" opacity="0.65" />
        {[[0,210],[390,160],[420,340],[40,360],[250,80]].map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`}><rect width="70" height="34" fill="color-mix(in oklab, var(--neon-blue) 32%, var(--background))" stroke={secondary} strokeWidth="2" /><path d="M14 0v34M28 0v34M42 0v34M56 0v34M0 17h70" {...common} opacity="0.5" /></g>)}
      </g>
    </svg>
  );

  if (kind === 6) return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      <path d="M0 80h90V60h80v30h70v50h60v80h-40v70H150v50H60v-40H0z" fill={`color-mix(in oklab, ${accent} 20%, transparent)`} />
      <path d="M800 40h-90v40h-80v60h-60v80h50v70h90v60h90z" fill={`color-mix(in oklab, ${secondary} 20%, transparent)`} />
      <path d="M90 350h250v-30h40v-70h-30v-40h-60v-30H180v30h-60v40H90z" fill="var(--metal-dark)" stroke={accent} strokeWidth="3" />
      <path d="M160 220h130v100H160z" fill="var(--background)" stroke={secondary} strokeWidth="3" />
      <path d="M185 240h80v60h-80z" fill={accent} opacity="0.65" className="pulse-glow" />
      <path d="M100 350v50m260-80v80M140 180v-50h30v50m100 0v-70h30v70" {...common} strokeWidth="6" />
      {modules.map(i => <path key={i} d={`M${330 + i * 24} ${180 + i * 15}h8v8h-8z`} fill={secondary} className="scene-drift" />)}
    </svg>
  );

  if (kind === 7) return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      <g className="scene-beam" style={{ transformOrigin: "210px 200px" }}><path d="M200 190L40 0h80l100 180m0 20L100 470h90l50-260" fill={accent} opacity="0.22" /><path d="M220 190L360 0h70L230 200m0 20l110 240h-80l-50-250" fill={secondary} opacity="0.18" /></g>
      <path d="M200 160h20v10h14v16h6v28h-6v16h-14v10h-20v-10h-14v-16h-6v-28h6v-16h14z" fill="var(--foreground)" stroke={accent} strokeWidth="5" className="pulse-glow" />
      {[70,260,440].map((x,i) => <g key={x}><path d={`M${x} 380h100l-20-60h-60z`} fill="var(--metal-dark)" stroke={i % 2 ? secondary : accent} strokeWidth="3" /><path d={`M${x+50} 320v-60m-30 0h60`} {...common} strokeWidth="5" /><path d={`M${x+20} 260l30-30 30 30`} {...common} strokeWidth="8" /></g>)}
      <path d="M0 410h800v90H0z" fill="var(--metal-dark)" opacity="0.75" />
    </svg>
  );

  if (kind === 8) return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      <g className="scene-orbit" style={{ transformOrigin: "220px 230px" }}>
        <ellipse cx="220" cy="230" rx="190" ry="72" stroke={secondary} strokeWidth="24" fill="none" strokeDasharray="70 16" opacity="0.55" />
        <ellipse cx="220" cy="230" rx="150" ry="52" stroke={accent} strokeWidth="14" fill="none" strokeDasharray="35 10" />
      </g>
      <path d="M190 160h60v8h24v14h14v22h8v52h-8v22h-14v14h-24v8h-60v-8h-24v-14h-14v-22h-8v-52h8v-22h14v-22h24z" fill="var(--background)" stroke={accent} strokeWidth="3" />
      <path d="M410 140h100v180H410z" fill="var(--metal-dark)" stroke={secondary} strokeWidth="3" />
      <path d="M410 170H290m120 60H290m120 60H290" {...common} strokeWidth="5" strokeDasharray="12 8" className="pulse-glow" />
      {modules.map(i => <rect key={i} x={430 + i * 12} y="170" width="7" height="110" fill={i % 2 ? accent : secondary} opacity="0.55" />)}
    </svg>
  );

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      <g className="scene-orbit" style={{ transformOrigin: "210px 230px" }}>
        <ellipse cx="210" cy="230" rx="210" ry="80" {...common} strokeWidth="18" strokeDasharray="5 13" opacity="0.5" transform="rotate(25 210 230)" />
        <ellipse cx="210" cy="230" rx="170" ry="62" {...common} strokeWidth="12" strokeDasharray="4 11" opacity="0.55" transform="rotate(-30 210 230)" />
        <ellipse cx="210" cy="230" rx="120" ry="44" stroke={secondary} strokeWidth="10" strokeDasharray="3 9" fill="none" transform="rotate(65 210 230)" />
      </g>
      <path d="M190 170h40v10h22v18h14v24h8v40h-8v22h-14v16h-22v10h-40v-10h-22v-16h-14v-22h-8v-40h8v-24h14v-18h22z" fill={accent} className="pulse-glow" />
      <path d="M400 330h180v24H400zm30-24h120v24H430zm40-24h40v24h-40z" fill="var(--metal-dark)" stroke={secondary} strokeWidth="2" />
      {modules.map(i => <rect key={i} x={425 + i * 25} y="338" width="12" height="8" fill={accent} className="flicker" />)}
    </svg>
  );
}

/** Full-room scenery for the 50 expanded facilities. One deterministic scene per stable facility ID. */
export function ExpandedFacilityDecor({ facility }: { facility: string }) {
  const scene = getExpandedFacilityScene(facility);
  if (!scene) return null;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true"
      style={{ background: getExpandedFacilityVisuals(facility)!.background }}>
      <StarField accent={scene.accent} secondary={scene.secondary} />
      <SceneArt scene={scene} />
      <div className="absolute left-3 bottom-3 px-2 py-1 font-pixel text-[8px] metal-panel" style={{ color: scene.accent, borderColor: scene.accent }}>
        {scene.name}
      </div>
      <div className="absolute left-3 top-3 font-mono-pixel text-[12px]" style={{ color: scene.secondary }}>
        SECTOR {String(scene.index + 1).padStart(2, "0")} // DEEP SPACE MINING
      </div>
    </div>
  );
}
