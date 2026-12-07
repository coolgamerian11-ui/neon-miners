import { expect, test } from "bun:test";
import { BTC_PER_TH, PASSIVE_BTC_PER_SEC, miningBtcPerSecond, offlineBtcEarned } from "./economy";

test("mining income uses the moderately slower base rates", () => {
  expect(BTC_PER_TH).toBe(0.000015);
  expect(PASSIVE_BTC_PER_SEC).toBe(0.000002);
  expect(miningBtcPerSecond(100, 1, 1, 1)).toBeCloseTo(0.001502, 12);
});

test("facility, rig and event multipliers still compound on mining income", () => {
  expect(miningBtcPerSecond(100, 2, 1.5, 3)).toBeCloseTo(0.013518, 12);
  expect(miningBtcPerSecond(0, 1, 1, 1)).toBe(0.000002);
});

test("offline earnings use the slower economy at half efficiency", () => {
  expect(offlineBtcEarned(2, 100)).toBeCloseTo(0.0004, 12);
  expect(offlineBtcEarned(2, -100)).toBe(0);
});
