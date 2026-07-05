import { work } from "../content/work";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function WorkTimeline() {
  return (
    <Section id="work" label="work">
      <div className="relative">
        <div
          aria-hidden
          className="rail absolute inset-y-1 left-0 w-px bg-line"
        />
        <ol className="space-y-12">
          {work.map((entry, i) => (
            <li key={entry.company} className="relative pl-7 sm:pl-9">
              <span
                aria-hidden
                className={`absolute left-0 top-[0.45rem] size-[7px] -translate-x-1/2 rounded-full ${
                  entry.current ? "bg-accent" : "bg-faint"
                }`}
              />
              <Reveal delay={i * 0.06}>
                <p className="font-mono text-xs tracking-wide text-faint">
                  {entry.period}
                  {entry.current && (
                    <span className="ml-2 text-accent">●</span>
                  )}
                </p>
                <h3 className="mt-2 text-xl leading-snug">
                  {entry.url ? (
                    <a
                      href={entry.url}
                      target="_blank"
                      rel="noreferrer"
                      className="u-link font-medium hover:text-accent"
                    >
                      {entry.company}
                    </a>
                  ) : (
                    <span className="font-medium">{entry.company}</span>
                  )}{" "}
                  <em className="text-muted">— {entry.role}</em>
                </h3>
                <p className="mt-2 max-w-[32rem] leading-relaxed text-muted">
                  {entry.summary}
                </p>
                {entry.highlights && (
                  <ul className="mt-3 max-w-[32rem] space-y-2 leading-relaxed text-muted">
                    {entry.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span aria-hidden className="select-none text-faint">
                          —
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {entry.tech && (
                  <p className="mt-3 font-mono text-xs text-faint">
                    {entry.tech}
                  </p>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
