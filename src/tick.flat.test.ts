import { describe, expect, it } from "vitest";
import { isExactTick, isFlat, ticksCrossed } from "./tick";

describe("isFlat", () => {
  it("is true when prices are equal", () => {
    expect(ticksCrossed(100n, 100n, 50n)).toEqual({
      ticks: 0n,
      direction: "flat",
    });
    expect(isFlat(100n, 100n, 50n)).toBe(true);
    expect(isExactTick(100n, 100n, 50n)).toBe(true);
    expect(isFlat(100n, 140n, 50n)).toBe(false);
  });
});
