import { useState, type CSSProperties } from "react";

interface Print {
  id: number;
  rotation: number;
}

function SealMark({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 72 72" className={className} style={style} aria-hidden>
      <rect x="3" y="3" width="66" height="66" rx="9" fill="var(--accent)" />
      {/* small chips of missing ink, like a well-used stamp */}
      <circle cx="9" cy="26" r="2.2" fill="var(--paper)" />
      <circle cx="63" cy="52" r="1.8" fill="var(--paper)" />
      <circle cx="40" cy="68.5" r="1.6" fill="var(--paper)" />
      <text
        x="36"
        y="47.5"
        textAnchor="middle"
        fontFamily="'Newsreader Variable', Georgia, serif"
        fontSize="33"
        fontWeight="600"
        letterSpacing="-2"
        fill="var(--paper)"
      >
        CT
      </text>
    </svg>
  );
}

/**
 * A hanko-style name seal. Click it and it stamps — leaving a fading
 * print behind, like ink that didn't quite take.
 */
export function HankoSeal() {
  const [pressCount, setPressCount] = useState(0);
  const [prints, setPrints] = useState<Print[]>([]);

  const stamp = () => {
    setPressCount((n) => n + 1);
    const id = Date.now() + Math.random();
    const rotation = Math.round((Math.random() - 0.5) * 14);
    setPrints((prev) => [...prev.slice(-4), { id, rotation }]);
  };

  return (
    <div className="relative size-14 sm:size-16">
      {prints.map((print) => (
        <SealMark
          key={print.id}
          className="seal-print pointer-events-none absolute inset-0"
          style={{ "--r": `${print.rotation}deg` } as CSSProperties}
        />
      ))}
      <button
        type="button"
        onClick={stamp}
        aria-label="a hanko seal — go on, stamp it"
        title="stamp"
        className="relative block size-full cursor-pointer"
      >
        <SealMark
          key={pressCount}
          className={pressCount > 0 ? "seal-press size-full" : "size-full"}
        />
      </button>
    </div>
  );
}
