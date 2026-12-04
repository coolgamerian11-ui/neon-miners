import { expect, test } from "bun:test";
import { ASIC_SHELF_BASE_COST } from "./data";
import { SHELF_BASE_COST, ASIC_SHELF_GROWTH, SHELF_GROWTH, asicShelfCostFor, shelfCostFor } from "./hardware";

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
