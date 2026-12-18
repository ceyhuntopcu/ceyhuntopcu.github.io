import type { ReactNode } from "react";
import { now } from "../content/now";
import { profile } from "../content/profile";
import { earlierProjects, projects } from "../content/projects";
import { skills, summary } from "../content/skills";
import { work } from "../content/work";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="border-b border-ink/15 pb-2.5 font-hand text-[28px] font-bold leading-none text-rust">{title}</h2>
      {children}
    </section>
  );
}

/** The no-frills version: everything on one plain page. */
export function Resume() {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <div className="mx-auto flex max-w-[800px] flex-col gap-11 px-6 pb-20 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a href="/" className="inline-flex min-h-11 items-center text-[15px] font-extrabold text-rust hover:underline">
            ← back to my portfolio
          </a>
          <a
            href="/Ceyhun_Topcu_Resume.pdf"
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-extrabold text-paper transition-transform hover:-translate-y-px"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v11" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 20h14" />
            </svg>
            Download PDF
          </a>
        </div>

        <header className="flex flex-col gap-3">
          <h1 className="text-5xl font-black tracking-[-0.03em] sm:text-[56px]">{profile.name}</h1>
          <p className="text-lg font-semibold text-ink-soft">
            Full-stack software engineer · {profile.location} · “{profile.pronunciation}”
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-bold">
            <a href={`mailto:${profile.email}`} className="select-all hover:text-rust">
              {profile.email}
            </a>
            <a href={profile.links.github} className="text-rust hover:underline">
              GitHub
            </a>
            <a href={profile.links.linkedin} className="text-rust hover:underline">
              LinkedIn
            </a>
          </div>
          <p className="max-w-[680px] text-[16px] leading-relaxed text-ink-soft">{summary}</p>
        </header>

        <Section title="Skills">
          <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-6 gap-y-2 text-[15px]">
            {skills.map((s) => (
              <div key={s.label} className="contents">
                <dt className="font-black">{s.label}</dt>
                <dd className="text-ink-soft">{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Experience">
          {work.map((job) => (
            <article key={`${job.company}-${job.role}`} className="flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-xl font-black">{job.company}</h3>
                <span className="font-semibold text-ink-soft">{job.role}</span>
                <span className="ml-auto text-sm font-bold text-ink-faint">{job.period}</span>
              </div>
              <p className="text-[15.5px] leading-relaxed text-ink-soft">{job.summary}</p>
              {job.highlights && (
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15.5px] leading-normal text-[#4e3830]">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              {job.tech && <p className="text-[13.5px] font-bold text-ink-faint">{job.tech}</p>}
            </article>
          ))}
        </Section>

        <Section title="Side projects">
          {projects.map((p) => (
            <article key={p.name} className="flex flex-col gap-1.5">
              <h3 className="text-lg font-black">
                {p.repo ? (
                  <a href={p.repo} className="hover:text-rust">
                    {p.name}
                  </a>
                ) : (
                  p.name
                )}
              </h3>
              <p className="text-[15.5px] leading-relaxed text-ink-soft">{p.description}</p>
              <p className="text-[13.5px] font-bold text-ink-faint">{p.tech}</p>
            </article>
          ))}
          <p className="text-[15px] leading-relaxed text-ink-soft">{earlierProjects}</p>
        </Section>

        <Section title="Off hours">
          <p className="text-[15.5px] leading-relaxed text-ink-soft">
            {now.items.map((i) => i.value).join(". ")}. {now.line}
          </p>
        </Section>
      </div>
    </div>
  );
}
