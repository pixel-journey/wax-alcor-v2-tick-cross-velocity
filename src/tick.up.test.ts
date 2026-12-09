import { describe, expect, it } from "vitest";
import { isFlat, isUp, ticksCrossed } from "./tick";

describe("isUp", () => {
  it("is true for 100→140 even with zero whole ticks", () => {
    expect(ticksCrossed(100n, 140n, 50n)).toEqual({ ticks: 0n, direction: "up" });
    expect(isUp(100n, 140n, 50n)).toBe(true);
    expect(isFlat(100n, 100n, 50n)).toBe(true);
    expect(isUp(100n, 100n, 50n)).toBe(false);
  });
});
