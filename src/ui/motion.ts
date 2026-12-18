export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function easeIn(element: HTMLElement | null) {
  if (reducedMotion()) return;
  element?.animate(
    [
      { opacity: 0.4, translate: "0 4px" },
      { opacity: 1, translate: "0 0" },
    ],
    { duration: 240, easing: "cubic-bezier(.21,.85,.27,1)" },
  );
}
