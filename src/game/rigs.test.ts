// @ts-nocheck -- run with `bun test`
import { expect, test } from "bun:test";
import { rigBonus, rigMultiplier } from "./rigs";

test("no rigs gives no bonus", () => expect(rigMultiplier([])).toBe(1));
test("matched tier set gets 1.5x part bonus", () =>
  expect(rigBonus({ motherboard: 0, cpu: 0, ram: 0, psu: 0 })).toBeCloseTo(0.06));
test("mixed tiers just sum", () =>
  expect(rigBonus({ motherboard: 0, cpu: 1, ram: 0, psu: 0 })).toBeCloseTo(0.055));
import { eventIncomeMult } from "./events";
test("spike triples, outage stops income", () => {
  expect(eventIncomeMult({ kind: "spike", endsAt: 0 })).toBe(3);
  expect(eventIncomeMult({ kind: "outage", endsAt: 0 })).toBe(0);
});
