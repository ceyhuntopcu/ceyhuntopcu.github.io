import { profile } from "../content/profile";
import { useLocalClock } from "../hooks/useLocalClock";
import { useTimeOfDay } from "../hooks/useTimeOfDay";
import { HankoSeal } from "./HankoSeal";
import { Reveal } from "./Reveal";
import { ThemeToggle } from "./ThemeToggle";

const anchors = [
  { n: "01", label: "work", href: "#work" },
  { n: "02", label: "projects", href: "#projects" },
  { n: "03", label: "off hours", href: "#off-hours" },
  { n: "04", label: "contact", href: "#contact" },
];

export function Hero() {
  const { greeting } = useTimeOfDay();
  const clock = useLocalClock();

  return (
    <header className="pt-8 sm:pt-10">
      <Reveal>
        <div className="flex items-baseline justify-between gap-4 font-mono text-xs text-muted">
          <p>
            {greeting} — it’s <time className="tabular-nums">{clock}</time> in
            montréal
          </p>
          <ThemeToggle />
        </div>
      </Reveal>

      <div className="mt-20 sm:mt-28">
        <Reveal delay={0.08}>
          <div className="flex items-end justify-between gap-6">
            <h1 className="text-[clamp(2.9rem,10vw,5.4rem)] font-medium leading-[0.98] tracking-tight">
              Ceyhun
              <br />
              <em className="font-normal">Topcu</em>
            </h1>
            <HankoSeal />
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mt-8 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-faint">
            {profile.role} · {profile.location}
          </p>
        </Reveal>

        <Reveal delay={0.26}>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">
            I build product end to end — the interface people touch, the API
            underneath, and the pipeline that ships it. These days that means{" "}
            <a
              href="https://planned.com"
              target="_blank"
              rel="noreferrer"
              className="u-link text-ink hover:text-accent"
            >
              Planned
            </a>
            , the AI operating system for corporate events. Before that,
            agentic chatbots at{" "}
            <a
              href="https://botpress.com"
              target="_blank"
              rel="noreferrer"
              className="u-link text-ink hover:text-accent"
            >
              Botpress
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={0.34}>
          <nav
            aria-label="sections"
            className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-14 font-mono text-sm"
          >
            {anchors.map((a) => (
              <a key={a.href} href={a.href} className="u-link hover:text-accent">
                <span aria-hidden className="mr-2 text-[11px] text-faint">
                  {a.n}
                </span>
                {a.label}
              </a>
            ))}
          </nav>
        </Reveal>
      </div>
    </header>
  );
}
