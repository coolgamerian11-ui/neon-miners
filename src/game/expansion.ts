// Procedurally generated extra hardware: 50 more of each kind. Pure data, no React.
import type { CoolerModel, Facility, GearTier, GpuModel, GpuTier, PowerModel } from "./types";

const pick = <T,>(a: T[], i: number): T => {
  const value = a[i % a.length];
  if (value === undefined) throw new Error("Hardware catalog contains an empty group");
  return value;
};
const round = (n: number) => Number(n.toPrecision(3));
const GEAR_TIERS: GearTier[] = ["basic", "standard", "advanced", "elite", "mythic"];
const GEAR_COLORS = ["var(--neon-blue)", "var(--neon-cyan)", "var(--neon-purple)", "var(--neon-orange)", "var(--neon-green)"];
const RARITIES: GpuModel["rarity"][] = ["Common", "Rare", "Epic", "Legendary", "Mythic"];

const GPU_BRANDS = ["Bitforge", "NeonCore", "HexaVolt", "Gridlock", "ShardTech", "VaporByte", "IronHash", "Lumen", "Cryptix", "Pulsar"];
const GPU_LINES = ["Spark", "Rogue", "Viper", "Nimbus", "Raptor", "Specter", "Helix", "Nova", "Zenith", "Paradox"];
export const EXTRA_GPUS: GpuModel[] = Array.from({ length: 50 }, (_, i) => {
  const price = 0.002 * 1.5 ** i;
  const tier: GpuTier = i < 12 ? "starter" : i < 25 ? "mid" : i < 38 ? "high" : "quantum";
  const asic = i >= 20 && i % 5 === 0;
  return {
    id: `x-gpu-${i}`,
    name: `${pick(GPU_BRANDS, i)} ${asic ? "ASIC" : pick(GPU_LINES, i * 3 + 1)}-${100 + i * 37}`,
    tier, hashrate: round(9.1 * price ** 0.729), power: round(0.1 * 1.09 ** i),
    heat: 3 + (i % 12), basePrice: round(price),
    color: pick(GEAR_COLORS, Math.floor(i / 10)), rarity: pick(RARITIES, Math.floor(i / 10)),
  };
});
export const EXTRA_ASIC_IDS = EXTRA_GPUS.filter(g => g.name.includes("ASIC")).map(g => g.id);

const COOL_NAMES = ["FrostBite", "GlacierFlow", "ChillWave", "Polar", "IceVein", "SubZero", "Blizzard", "Tundra", "CryoNet", "Permafrost"];
const COOL_KINDS = ["Fan", "Tower", "Loop", "Rad", "Chamber", "Plate", "Vortex", "Array"];
export const EXTRA_COOLERS: CoolerModel[] = Array.from({ length: 50 }, (_, i) => {
  const price = 0.012 * 1.45 ** i, t = Math.floor(i / 10);
  return { id: `x-cool-${i}`, name: `${pick(COOL_NAMES, i)} ${pick(COOL_KINDS, i * 3)} ${i + 1}`,
    tier: pick(GEAR_TIERS, t), cooling: Math.round(53.7 * price ** 0.413), basePrice: round(price), color: pick(GEAR_COLORS, t) };
});

const GEN_NAMES = ["VoltStack", "Dynamo", "SunForge", "ArcCell", "TorqueGen", "Ion", "Reactor", "Tesla", "Flux", "Helios"];
const GEN_KINDS = ["PSU", "Genset", "Battery", "Turbine", "Array", "Core", "Coil", "Cell"];
export const EXTRA_POWER: PowerModel[] = Array.from({ length: 50 }, (_, i) => {
  const price = 0.01 * 1.45 ** i, t = Math.floor(i / 10);
  return { id: `x-pow-${i}`, name: `${pick(GEN_NAMES, i)} ${pick(GEN_KINDS, i * 3)} ${i + 1}`,
    tier: pick(GEAR_TIERS, t), capacity: round(3.2 * price ** 0.385), basePrice: round(price), color: pick(GEAR_COLORS, t) };
});

const PART_WORDS: Record<string, [string[], string[]]> = {
  motherboard: [["Volt", "Grid", "Hex", "Arc", "Nexus", "Prime", "Omni"], ["Board", "Deck", "Base", "Mainframe"]],
  cpu: [["Rizon", "Corex", "Quark", "Neutro", "Synapse", "Tesser", "Axiom"], ["Core", "Chip", "Processor", "Brain"]],
  ram: [["Flash", "Echo", "Stream", "Hyper", "Holo", "Photon", "Infini"], ["RAM", "DIMM", "Stick", "Memory"]],
  psu: [["Watt", "Surge", "Ampere", "Fusion", "Plasma", "Ion", "Zero"], ["PSU", "Supply", "Cell", "Unit"]],
};
/** 50 extra part names per category, ordered from weakest to strongest. */
export const extraPartNames = (cat: string) => {
  const words = PART_WORDS[cat];
  if (!words) throw new Error(`Unknown part category: ${cat}`);
  return Array.from({ length: 50 }, (_, i) => `${pick(words[0], i)} ${pick(words[1], i * 2 + 1)} ${pick(["Mk", "X", "Pro", "Ultra", "Ω"], Math.floor(i / 10))}${(i % 10) + 1}`);
};

/** Ultra-endgame ASICs, each worth 9,999,999,999,999,999+ BTC. Stable IDs. */
const MEGA_NAMES = ["Hyperion", "Eternity", "Cosmos", "Infinity", "Godhash", "Big Bang", "Multiverse", "Apex Prime", "Celestial", "Absolute"];
export const MEGA_ASICS: GpuModel[] = MEGA_NAMES.map((n, i) => ({
  id: `mega-asic-${i}`, name: `${n} ASIC ${["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][i]}`,
  tier: "quantum", hashrate: round(5e12 * 4 ** i), power: round(10 + i * 2), heat: 20 + i * 3,
  basePrice: 9999999999999999 * 5 ** i, color: pick(GEAR_COLORS, i), rarity: "Mythic",
}));

const FAC_PLACES = ["Orbital Ring", "Lunar Base", "Mars Colony", "Asteroid Mine", "Gas Giant Rig", "Dyson Swarm", "Nebula Forge", "Pulsar Array", "Black Hole Tap", "Galactic Core"];
const FAC_BG = ["facility-garage", "facility-basement", "facility-warehouse", "facility-vault", "facility-datacenter", "facility-quantum", "facility-space"];
/** 50 extra facilities after the Space Station, each pricier and stronger than the last. */
export const EXTRA_FACILITIES: Facility[] = Array.from({ length: 50 }, (_, i) => {
  const mult = round(25 * 1.35 ** (i + 1));
  return {
    id: `x-fac-${i}`, name: `${pick(FAC_PLACES, i)} ${["Mk", "X", "Pro", "Ultra", "Ω"][Math.floor(i / 10)]}${(i % 10) + 1}`,
    desc: "A bigger, stranger mining outpost further from Earth.",
    unlockBtc: round(200000 * 3 ** (i + 1)), capacity: 9999 + (i + 1) * 2000, mult,
    perk: `+${Math.round((mult - 1) * 100)}% income`, bgClass: pick(FAC_BG, i),
  };
});
