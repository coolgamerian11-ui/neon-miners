// Central mining economy rules. Keep these browser-safe and shared with tests.
export const BTC_PER_TH = 0.000015;
export const PASSIVE_BTC_PER_SEC = 0.000002;

export function miningBtcPerSecond(
  totalHash: number,
  rewardMultiplier: number,
  rigMultiplier: number,
  eventMultiplier: number,
): number {
  return (totalHash * BTC_PER_TH + PASSIVE_BTC_PER_SEC)
    * rewardMultiplier * rigMultiplier * eventMultiplier;
}
