import { useState } from "react";

const INK = "var(--ink)";
const PAPER = "var(--paper)";

/** A tiny pixel cat, drawn one rect at a time. Two leg frames = a gait. */
function CatSprite() {
  return (
    <svg
      viewBox="0 0 15 10"
      width="45"
      height="30"
      shapeRendering="crispEdges"
      aria-hidden
    >
      {/* tail */}
      <rect x="0" y="2" width="1" height="1" fill={INK} />
      <rect x="0" y="3" width="1" height="2" fill={INK} />
      <rect x="1" y="4" width="1" height="1" fill={INK} />
      {/* body */}
      <rect x="2" y="4" width="8" height="4" fill={INK} />
      {/* head */}
      <rect x="10" y="1" width="4" height="4" fill={INK} />
      <rect x="10" y="0" width="1" height="1" fill={INK} />
      <rect x="13" y="0" width="1" height="1" fill={INK} />
      <rect x="10" y="5" width="4" height="1" fill={INK} />
      {/* eye */}
      <rect x="12" y="2" width="1" height="1" fill={PAPER} />
      {/* legs, frame a */}
      <g className="frame-a">
        <rect x="3" y="8" width="1" height="2" fill={INK} />
        <rect x="8" y="8" width="1" height="2" fill={INK} />
      </g>
      {/* legs, frame b */}
      <g className="frame-b">
        <rect x="4" y="8" width="1" height="2" fill={INK} />
        <rect x="7" y="8" width="1" height="2" fill={INK} />
      </g>
    </svg>
  );
}

/**
 * Unlocked with the konami code: a stray pixel cat strolls across the
 * bottom of the page. Click it and it hops.
 */
export function PixelCompanion() {
  const [hopCount, setHopCount] = useState(0);

  return (
    <>
      <p
        className="toast pointer-events-none fixed inset-x-0 bottom-16 z-40 text-center font-mono text-xs text-muted"
        role="status"
      >
        a stray cat wandered in ・ にゃ〜
      </p>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40"
      >
        <div className="cat-walk absolute bottom-0 left-0 w-fit">
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setHopCount((n) => n + 1)}
            className="cat pointer-events-auto block cursor-pointer"
            title="にゃ"
          >
            <span
              key={hopCount}
              className={hopCount > 0 ? "cat-hop block" : "block"}
            >
              <CatSprite />
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
