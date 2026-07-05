import { now } from "../content/now";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function OffHours() {
  return (
    <Section id="off-hours" label="off hours">
      <Reveal>
        <dl className="space-y-4">
          {now.items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <dt className="w-24 shrink-0 font-mono text-xs text-faint">
                {item.label}
              </dt>
              <dd className="leading-relaxed text-muted">
                <em>{item.value}</em>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-[32rem] leading-relaxed text-muted">
          {now.line}
        </p>
        <p className="mt-6 font-mono text-[11px] text-faint">
          as of {now.updated}
        </p>
      </Reveal>
    </Section>
  );
}
