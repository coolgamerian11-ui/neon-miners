import { extraPartNames } from "./expansion";
export type PartCat = "motherboard" | "cpu" | "ram" | "psu";
export const PART_CATS: { id: PartCat; label: string; icon: string }[] = [
  { id: "motherboard", label: "Motherboard", icon: "▦" },
  { id: "cpu", label: "CPU", icon: "■" },
  { id: "ram", label: "RAM", icon: "▮" },
  { id: "psu", label: "PSU", icon: "⚡" },
];
const NAMES: Record<PartCat, string[]> = {
  motherboard: ["ScrapBoard H110", "SteelBoard B450", "NeonBoard X570", "TitanBoard TRX", "QuantumBoard Ω"],
  cpu: ["Celery 2-Core", "Rizon 5", "Rizon 9", "ThreadRipper X", "QubitCore Σ"],
  ram: ["4GB DDR3", "16GB DDR4", "32GB DDR5", "128GB DDR5 RGB", "1TB HoloRAM"],
  psu: ["300W Bronze", "650W Gold", "1000W Platinum", "1600W Titanium", "Fusion Cell"],
};
for (const c of PART_CATS) NAMES[c.id].push(...extraPartNames(c.id));
// First 5 tiers are hand-tuned; extra tiers keep scaling price ~1.6x and bonus ~1.25x per tier.
const PRICES = [0.01, 0.12, 1.5, 18, 220, ...Array.from({ length: 50 }, (_, i) => Number((300 * 1.6 ** i).toPrecision(3)))];
const BONUS = [0.01, 0.025, 0.06, 0.15, 0.4, ...Array.from({ length: 50 }, (_, i) => Number((0.45 * 1.25 ** i).toPrecision(3)))];

export interface Part { cat: PartCat; tier: number; name: string; price: number; bonus: number }
export const PARTS: Part[] = PART_CATS.flatMap(c =>
  NAMES[c.id].map((name, tier) => {
    const price = PRICES[tier];
    const bonus = BONUS[tier];
    if (price === undefined || bonus === undefined) throw new Error("Missing rig tier stats");
    return { cat: c.id, tier, name, price, bonus };
  }));

export type Bench = Partial<Record<PartCat, number>>;
export interface BuiltRig { id: string; parts: Record<PartCat, number> }
export const MAX_RIGS = 8;
/** Matching all four parts at the same tier gives this extra bonus factor. */
export const MATCHED_SET_FACTOR = 1.5;

export const partOf = (cat: PartCat, tier: number): Part => {
  const part = PARTS.find(p => p.cat === cat && p.tier === tier);
  if (!part) throw new Error(`Unknown ${cat} tier: ${tier}`);
  return part;
};
export const benchComplete = (b: Bench): b is Record<PartCat, number> => PART_CATS.every(c => b[c.id] != null);

export function rigBonus(parts: Record<PartCat, number>) {
  const sum = PART_CATS.reduce((a, c) => a + partOf(c.id, parts[c.id]).bonus, 0);
  const tiers = PART_CATS.map(c => parts[c.id]);
  return tiers.every(t => t === tiers[0]) ? sum * MATCHED_SET_FACTOR : sum;
}
/** Income multiplier from all assembled rigs. */
export const rigMultiplier = (rigs: BuiltRig[]) => 1 + rigs.reduce((a, r) => a + rigBonus(r.parts), 0);
