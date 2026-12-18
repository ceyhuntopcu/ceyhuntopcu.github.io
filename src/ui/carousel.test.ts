import { expect, it } from "vitest";
import { carouselRoles } from "../content/experience";
import { carouselDistance, swipeTarget } from "./carousel";

it("loops from Botpress to Haivision in one step, and back", () => {
  const last = carouselRoles.length - 1;
  expect(swipeTarget(last, -100)).toBe(0);
  expect(carouselDistance(last, 0)).toBe(1);
  expect(swipeTarget(0, 100)).toBe(last);
  expect(carouselDistance(0, last)).toBe(-1);
});

it("snaps a short drag back and continues a committed swipe from its fractional position", () => {
  const halfway = carouselRoles.length - 0.5;
  expect(swipeTarget(0, 20)).toBe(0);
  expect(carouselDistance(halfway, 0)).toBe(0.5);
  expect(carouselDistance(halfway, carouselRoles.length - 1)).toBe(-0.5);
});
