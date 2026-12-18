import { carouselRoles } from "../content/experience";

const count = carouselRoles.length;

export function wrapIndex(index: number) {
  return ((index % count) + count) % count;
}

// Crossing the seam should move one card, not slide through the entire deck.
export function carouselDistance(from: number, to: number) {
  const distance = to - from;
  return distance - Math.round(distance / count) * count;
}

export function swipeTarget(index: number, dx: number) {
  return wrapIndex(index - (Math.abs(dx) > 35 ? Math.sign(dx) : 0));
}
