import { expect, test } from "bun:test";
import { ASIC_SHELF_BASE_COST } from "./data";
import { SHELF_BASE_COST, ASIC_SHELF_GROWTH, SHELF_GROWTH, asicShelfCostFor, shelfCostFor, findGpuSlot, migrateGpuSlots, shelfAcceptsMiner } from "./hardware";

test("standard shelves start cheap and grow only slowly", () => {
  expect(shelfCostFor(2)).toBeCloseTo(0.005, 10);
  expect(shelfCostFor(10)).toBeCloseTo(0.005 * SHELF_GROWTH ** 8, 10);
  expect(shelfCostFor(20)).toBeLessThan(2);
  expect(shelfCostFor(20)).toBeGreaterThan(shelfCostFor(19));
});

test("asic shelves are pricier than standard ones but still affordable", () => {
  expect(ASIC_SHELF_BASE_COST).toBe(0.05);
  expect(asicShelfCostFor(2)).toBeCloseTo(0.05, 10);
  expect(asicShelfCostFor(10)).toBeCloseTo(0.05 * ASIC_SHELF_GROWTH ** 8, 10);
  expect(asicShelfCostFor(10)).toBeGreaterThan(shelfCostFor(10));
  expect(asicShelfCostFor(20)).toBeLessThan(20);
});

test("standard shelves accept only GPUs and ASIC shelves accept only ASICs", () => {
  expect(shelfAcceptsMiner("standard", "gtx750")).toBe(true);
  expect(shelfAcceptsMiner("standard", "asic-s19")).toBe(false);
  expect(shelfAcceptsMiner("asic", "asic-s19")).toBe(true);
  expect(shelfAcceptsMiner("asic", "gtx750")).toBe(false);
  expect(findGpuSlot([], "asic-s19", ["standard", "asic"])).toEqual({ shelf: 1, slot: 0 });
  expect(findGpuSlot([], "asic-s19", ["standard"])).toBeNull();
});

test("old mixed saves migrate GPUs and ASICs onto separate shelf types", () => {
  const migrated = migrateGpuSlots([
    { id: "gpu", modelId: "gtx750", equipped: true },
    { id: "asic", modelId: "asic-s19", equipped: true },
  ], ["standard", "asic"]);
  expect(migrated[0]).toMatchObject({ shelf: 0, slot: 0, equipped: true });
  expect(migrated[1]).toMatchObject({ shelf: 1, slot: 0, equipped: true });
});
