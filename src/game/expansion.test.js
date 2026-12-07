import { expect, test } from "bun:test";
import { EXTRA_GPUS, EXTRA_COOLERS, EXTRA_POWER, EXTRA_ASIC_IDS } from "./expansion";
import { GPU_MODELS, COOLER_MODELS, POWER_MODELS, ASIC_GPU_IDS } from "./data";
import { PARTS, partOf, rigBonus } from "./rigs";
import { getExpandedFacilityScene, getExpandedFacilityVisuals } from "./FacilityScenery";

for (const [label, extras, catalog] of [
  ["GPUs", EXTRA_GPUS, GPU_MODELS],
  ["coolers", EXTRA_COOLERS, COOLER_MODELS],
  ["generators", EXTRA_POWER, POWER_MODELS],
]) {
  test(`adds exactly 50 new ${label} with unique identities and valid stats`, () => {
    expect(extras).toHaveLength(50);
    expect(new Set(catalog.map(item => item.id)).size).toBe(catalog.length);
    expect(new Set(extras.map(item => item.name)).size).toBe(50);
    for (const item of extras) {
      expect(catalog).toContainEqual(item);
      expect(Number.isFinite(item.basePrice) && item.basePrice > 0).toBe(true);
      const output = item.hashrate ?? item.cooling ?? item.capacity;
      expect(Number.isFinite(output) && output > 0).toBe(true);
    }
  });
}

for (const cat of ["cpu", "ram", "psu", "motherboard"]) {
  test(`adds exactly 50 new ${cat} parts without replacing existing tiers`, () => {
    const parts = PARTS.filter(part => part.cat === cat);
    expect(parts.filter(part => part.tier >= 5)).toHaveLength(50);
    expect(parts).toHaveLength(55);
    expect(new Set(parts.map(part => part.name)).size).toBe(55);
    expect(partOf(cat, 0).price).toBe(0.01);
    expect(partOf(cat, 4).price).toBe(220);
    for (const part of parts) {
      expect(Number.isFinite(part.price) && part.price > 0).toBe(true);
      expect(Number.isFinite(part.bonus) && part.bonus > 0).toBe(true);
    }
    expect(partOf(cat, 54).price).toBeGreaterThan(partOf(cat, 53).price);
  });
}

test("expanded ASICs retain dedicated shelf requirements", () => {
  expect(EXTRA_ASIC_IDS.length).toBeGreaterThan(0);
  for (const id of EXTRA_ASIC_IDS) expect(ASIC_GPU_IDS.has(id)).toBe(true);
});

test("highest new rig tier calculates a finite matching-set bonus", () => {
  const bonus = rigBonus({ motherboard: 54, cpu: 54, ram: 54, psu: 54 });
  expect(Number.isFinite(bonus)).toBe(true);
  expect(bonus).toBeCloseTo(partOf("cpu", 54).bonus * 6);
});
test("mega ASICs cost at least 9,999,999,999,999,999 BTC and need ASIC shelves", async () => {
  const { MEGA_ASICS, EXTRA_FACILITIES } = await import("./expansion");
  const { FACILITIES } = await import("./data");
  for (const g of MEGA_ASICS) { expect(g.basePrice).toBeGreaterThanOrEqual(9999999999999999); expect(ASIC_GPU_IDS.has(g.id)).toBe(true); }
  expect(EXTRA_FACILITIES).toHaveLength(50);
  expect(new Set(FACILITIES.map(f => f.id)).size).toBe(FACILITIES.length);
});

test("all 50 expanded facilities have distinct scenery and visual identities", async () => {
  const { EXTRA_FACILITIES } = await import("./expansion");
  const labels = EXTRA_FACILITIES.map(f => getExpandedFacilityVisuals(f.id)?.label);
  expect(new Set(labels).size).toBe(50);
  expect(labels.every(Boolean)).toBe(true);
  expect(EXTRA_FACILITIES.map(f => getExpandedFacilityScene(f.id)?.kind)).toEqual(
    Array.from({ length: 50 }, (_, i) => i % 10),
  );
});
