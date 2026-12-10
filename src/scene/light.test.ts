import { describe, expect, it } from "vitest";
import { isSnowSeason, lightFor, montrealTime } from "./light";

describe("lightFor", () => {
  it("follows winter daylight in December", () => {
    expect(lightFor(3, 12)).toBe("night");
    expect(lightFor(7.6, 12)).toBe("golden");
    expect(lightFor(12, 12)).toBe("day");
    expect(lightFor(15.5, 12)).toBe("golden");
    expect(lightFor(17, 12)).toBe("night");
  });

  it("keeps summer evenings light longer", () => {
    expect(lightFor(17, 6)).toBe("day");
    expect(lightFor(20, 6)).toBe("golden");
    expect(lightFor(21.5, 6)).toBe("night");
  });
});

describe("isSnowSeason", () => {
  it("snows from November to March only", () => {
    expect([1, 2, 3, 11, 12].every(isSnowSeason)).toBe(true);
    expect([4, 6, 8, 10].some(isSnowSeason)).toBe(false);
  });
});

describe("montrealTime", () => {
  it("reads the clock in Montréal, not the visitor's zone", () => {
    // 2026-12-10 04:41 UTC is 23:41 the night before in Montréal (UTC−5)
    const t = montrealTime(new Date("2026-12-10T04:41:00Z"));
    expect(t.clock).toBe("23:41");
    expect(t.month).toBe(12);
    expect(t.hour).toBeCloseTo(23.683, 2);
  });
});
