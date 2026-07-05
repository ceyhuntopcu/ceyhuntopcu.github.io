import { useEffect, useState } from "react";

export const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
] as const;

/**
 * Returns the next progress index after seeing `key`, or -1 when the
 * sequence just completed.
 */
export function advanceKonami(progress: number, key: string): number {
  if (key === KONAMI[progress]) {
    const next = progress + 1;
    return next === KONAMI.length ? -1 : next;
  }
  // a mismatched ArrowUp can still continue an attempt: after ↑↑ an extra
  // ↑ keeps the last two as a valid prefix; anywhere else it starts fresh
  if (key === KONAMI[0]) return progress === 2 ? 2 : 1;
  return 0;
}

/** True once the visitor enters ↑↑↓↓←→←→BA. Entering it again toggles off. */
export function useKonami(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    let progress = 0;
    const onKeyDown = (event: KeyboardEvent) => {
      progress = advanceKonami(progress, event.key);
      if (progress === -1) {
        progress = 0;
        setActive((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return active;
}
