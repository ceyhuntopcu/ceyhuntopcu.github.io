import { work } from "../content/work";
import { AskCeyhun } from "./AskCeyhun";

const dots = ["#f5b461", "#c9776a", "#9cc5a1", "#a7b4d6"];

export function WorkPanel() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
      <ol className="flex flex-col gap-7">
        {work.map((job, i) => (
          <li
            key={job.company}
            className="grid grid-cols-[14px_minmax(0,1fr)] gap-3.5"
          >
            <span
              className="mt-2 size-2.5 rounded-full"
              style={{ background: dots[i % dots.length] }}
            />
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-black">
                  {job.url ? (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-rust"
                    >
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                <span className="text-[15px] font-semibold text-ink-soft">
                  {job.role}
                </span>
                <span className="ml-auto text-[13px] font-bold text-ink-faint">
                  {job.period}
                </span>
              </div>
              <p className="text-[15px] leading-relaxed text-ink-soft">
                {job.summary}
              </p>
              {job.highlights && (
                <ul className="flex flex-col gap-1 pl-4 text-[14.5px] leading-normal text-ink-soft marker:text-rose [list-style:disc]">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              {job.tech && (
                <p className="text-[13px] font-bold text-ink-faint">
                  {job.tech}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <AskCeyhun />
    </div>
  );
}
