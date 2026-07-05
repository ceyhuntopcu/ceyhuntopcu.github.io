import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  label: string;
  children: ReactNode;
}

export function Section({ id, label, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-16 py-14 sm:py-16">
      <Reveal>
        <h2 className="flex items-baseline gap-5 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-faint">
          {label}
          <span aria-hidden className="h-px flex-1 self-center bg-line" />
        </h2>
        <div className="mt-10">{children}</div>
      </Reveal>
    </section>
  );
}
