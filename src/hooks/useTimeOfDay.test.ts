import { describe, expect, it } from "vitest";
import { dayPartFor, greetingFor } from "./useTimeOfDay";

describe("dayPartFor", () => {
  it("maps hour buckets to day parts", () => {
    expect(dayPartFor(0)).toBe("night");
    expect(dayPartFor(4)).toBe("night");
    expect(dayPartFor(5)).toBe("dawn");
    expect(dayPartFor(7)).toBe("dawn");
    expect(dayPartFor(8)).toBe("day");
    expect(dayPartFor(16)).toBe("day");
    expect(dayPartFor(17)).toBe("dusk");
    expect(dayPartFor(20)).toBe("dusk");
    expect(dayPartFor(21)).toBe("night");
    expect(dayPartFor(23)).toBe("night");
  });
});

describe("greetingFor", () => {
  it("greets by time of day", () => {
    expect(greetingFor(6)).toBe("good morning");
    expect(greetingFor(11)).toBe("good morning");
    expect(greetingFor(12)).toBe("good afternoon");
    expect(greetingFor(16)).toBe("good afternoon");
    expect(greetingFor(17)).toBe("good evening");
    expect(greetingFor(20)).toBe("good evening");
    expect(greetingFor(21)).toBe("hello, night owl");
    expect(greetingFor(3)).toBe("hello, night owl");
  });
});
