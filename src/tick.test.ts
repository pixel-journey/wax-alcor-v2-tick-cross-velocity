import { describe, expect, it } from "vitest";
import { isExactTick, priceAfterTicks, tickRemainder, ticksCrossed } from "./tick";

describe("ticks crossed", () => {
  it("divides the gap and keeps a short move at zero ticks", () => {
    expect(ticksCrossed(100n, 250n, 50n)).toEqual({ ticks: 3n, direction: "up" });
    expect(ticksCrossed(100n, 140n, 50n)).toEqual({ ticks: 0n, direction: "up" });
    expect(ticksCrossed(250n, 100n, 50n)).toEqual({ ticks: 3n, direction: "down" });
    expect(ticksCrossed(100n, 100n, 50n)).toEqual({ ticks: 0n, direction: "flat" });
  });

  it("drops the remainder (integer division)", () => {
    expect(ticksCrossed(100n, 140n, 50n).ticks).toBe(0n);
    expect(ticksCrossed(100n, 199n, 50n)).toEqual({ ticks: 1n, direction: "up" });
  });

  it("refuses non-positive prices", () => {
    expect(() => ticksCrossed(0n, 100n, 50n)).toThrow(/prices must be positive/);
    expect(() => ticksCrossed(100n, 0n, 50n)).toThrow(/prices must be positive/);
    expect(() => ticksCrossed(-1n, 100n, 50n)).toThrow(/prices must be positive/);
  });

  it("refuses non-positive tick spacing", () => {
    expect(() => ticksCrossed(100n, 200n, 0n)).toThrow(/tick must be positive/);
    expect(() => ticksCrossed(100n, 200n, -5n)).toThrow(/tick must be positive/);
  });

  it("100 to 140 at spacing 50 leaves remainder 40", () => {
    expect(tickRemainder(100n, 140n, 50n)).toBe(40n);
    expect(tickRemainder(100n, 250n, 50n)).toBe(0n);
    expect(isExactTick(100n, 250n, 50n)).toBe(true);
    expect(isExactTick(100n, 140n, 50n)).toBe(false);
  });

  it("priceAfterTicks moves 3 steps of 50 from 100 to 250", () => {
    expect(priceAfterTicks(100n, 50n, 3n, "up")).toBe(250n);
    expect(priceAfterTicks(250n, 50n, 3n, "down")).toBe(100n);
  });

  it("a zero step stays put, and two steps down from 100 at 50 is not a price", () => {
    expect(priceAfterTicks(100n, 50n, 0n, "up")).toBe(100n);
    expect(priceAfterTicks(100n, 50n, 1n, "down")).toBe(50n);
    expect(() => priceAfterTicks(100n, 50n, 2n, "down")).toThrow(/prices must be positive/);
    expect(() => priceAfterTicks(100n, 50n, -1n, "up")).toThrow(/steps must be non-negative/);
  });

  it("the remainder is the same when the move is reversed", () => {
    expect(tickRemainder(140n, 100n, 50n)).toBe(40n);
    expect(ticksCrossed(140n, 100n, 50n)).toEqual({ ticks: 0n, direction: "down" });
  });

  it("walking the steps lands on the price the division counted", () => {
    const crossed = ticksCrossed(100n, 250n, 50n);
    expect(priceAfterTicks(100n, 50n, crossed.ticks, "up")).toBe(250n);
  });
});
