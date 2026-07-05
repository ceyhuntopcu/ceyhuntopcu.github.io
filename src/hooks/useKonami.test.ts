import { describe, expect, it } from "vitest";
import { advanceKonami, KONAMI } from "./useKonami";

describe("advanceKonami", () => {
  it("completes after the full sequence", () => {
    let progress = 0;
    for (const key of KONAMI.slice(0, -1)) {
      progress = advanceKonami(progress, key);
      expect(progress).toBeGreaterThan(0);
    }
    expect(advanceKonami(progress, "a")).toBe(-1);
  });

  it("resets on a wrong key", () => {
    let progress = advanceKonami(0, "ArrowUp");
    progress = advanceKonami(progress, "ArrowUp");
    expect(advanceKonami(progress, "x")).toBe(0);
  });

  it("survives one ArrowUp too many (↑↑↑↓↓…)", () => {
    let progress = advanceKonami(0, "ArrowUp");
    progress = advanceKonami(progress, "ArrowUp");
    progress = advanceKonami(progress, "ArrowUp"); // one Up too many
    expect(progress).toBe(2); // the last two Ups still count
    for (const key of KONAMI.slice(2, -1)) {
      progress = advanceKonami(progress, key);
    }
    expect(advanceKonami(progress, "a")).toBe(-1);
  });

  it("ignores keys before the sequence starts", () => {
    expect(advanceKonami(0, "Enter")).toBe(0);
    expect(advanceKonami(0, "b")).toBe(0);
  });
});
