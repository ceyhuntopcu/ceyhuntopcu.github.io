import { useEffect, useRef, useState } from "react";
import { earlierProjects, projects, type Project } from "../content/projects";

const calm = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const tilts = ["-rotate-1", "rotate-1", "rotate-[0.6deg]", "-rotate-[0.8deg]"];

/** The whole clip, never cropped: wide clips fill a 16:10 frame, phone clips sit centred in it. */
function Media({ project, large = false }: { project: Project; large?: boolean }) {
  const { clip } = project;
  return (
    <div
      className={`relative grid w-full place-items-center overflow-hidden rounded-sm ${
        clip?.shape === "phone" && large ? "py-6" : "aspect-[16/10]"
      }`}
      style={{ background: project.tint }}
    >
      {clip ? (
        <video
          key={clip.video}
          src={calm ? undefined : clip.video}
          poster={clip.poster}
          autoPlay
          muted
          loop
          playsInline
          aria-label={`${project.name}: ${project.caption}`}
          className={
            clip.shape === "phone"
              ? large
                ? "h-[min(620px,70dvh)] w-auto rounded-2xl shadow-xl"
                : "absolute inset-y-3 left-1/2 h-[calc(100%-24px)] w-auto -translate-x-1/2 rounded-xl shadow-xl"
              : "h-full w-full object-contain"
          }
        />
      ) : (
        <p className="px-6 text-center font-hand text-5xl font-bold leading-none text-ink/80">{project.caption}</p>
      )}
    </div>
  );
}

function Card({ project, tilt, onOpen }: { project: Project; tilt: string; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative flex cursor-pointer flex-col gap-3 rounded-md bg-[#fbf6ec] p-3.5 pb-5 text-left text-ink shadow-[0_24px_50px_rgb(0_0_0/0.4)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-0 focus-visible:rotate-0 ${tilt}`}
    >
      <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-honey/75" aria-hidden="true" />
      <Media project={project} />
      <span className="flex items-baseline justify-between gap-3 px-1">
        <span className="font-hand text-[32px] font-bold leading-none">{project.name}</span>
        <span className="shrink-0 text-sm font-extrabold text-rust group-hover:underline">See the project →</span>
      </span>
      <span className="px-1 text-[15px] leading-normal text-ink-soft">{project.description}</span>
    </button>
  );
}

function Detail({ project, onBack }: { project: Project; onBack: () => void }) {
  return (
    <article className="flex flex-col gap-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-11 w-fit cursor-pointer items-center rounded-full border border-line px-4 text-sm font-extrabold"
      >
        ← all projects
      </button>

      <header className="flex flex-col gap-2">
        <p className="font-hand text-2xl leading-none text-honey">{project.caption}</p>
        <h3 className="text-4xl font-black tracking-tight sm:text-5xl">{project.name}</h3>
        <p className="max-w-2xl text-lg leading-relaxed text-latte">{project.description}</p>
        {project.credit && <p className="text-[15px] font-bold text-mocha">{project.credit}</p>}
      </header>

      <div className="rounded-md bg-[#fbf6ec] p-3 shadow-[0_24px_50px_rgb(0_0_0/0.4)]">
        <Media project={project} large />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
        <div className="flex flex-col gap-7">
          <section className="flex flex-col gap-2">
            <h4 className="font-hand text-[28px] leading-none text-honey">why I built it</h4>
            <p className="text-[16.5px] leading-relaxed text-cream">{project.why}</p>
          </section>
          <section className="flex flex-col gap-2">
            <h4 className="font-hand text-[28px] leading-none text-honey">how it works</h4>
            <p className="text-[16.5px] leading-relaxed text-cream">{project.how}</p>
          </section>
        </div>
        <aside className="flex flex-col gap-5 rounded-2xl bg-bark p-5">
          <section className="flex flex-col gap-2.5">
            <h4 className="font-hand text-2xl leading-none text-latte">what it does</h4>
            <ul className="flex flex-col gap-1.5 pl-5 text-[15px] leading-normal text-cream marker:text-honey [list-style:disc]">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
          <section className="flex flex-col gap-2">
            <h4 className="font-hand text-2xl leading-none text-latte">built with</h4>
            <p className="text-[15px] font-bold text-cream">{project.tech}</p>
          </section>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 w-fit items-center rounded-full bg-honey px-5 font-extrabold text-[#2a1d18]"
            >
              Source on GitHub ↗
            </a>
          )}
        </aside>
      </div>

      {project.shots && (
        <section className="flex flex-col gap-3">
          <h4 className="font-hand text-[28px] leading-none text-honey">a closer look</h4>
          <div className={`grid gap-4 ${project.clip?.shape === "phone" ? "grid-cols-3 sm:max-w-2xl" : "sm:grid-cols-3"}`}>
            {project.shots.map((s) => (
              <a key={s.src} href={s.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg ring-1 ring-line">
                <img src={s.src} alt={s.alt} loading="lazy" className="w-full transition-transform duration-300 hover:scale-[1.03]" />
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

/** The corkboard: every project as a polaroid; each one opens its own page, linkable as #projects/<slug>. */
export function ProjectsPanel({ initial }: { initial?: string }) {
  const [open, setOpen] = useState<Project | null>(() => projects.find((p) => p.slug === initial) ?? null);
  const root = useRef<HTMLDivElement>(null);

  const show = (p: Project | null) => {
    setOpen(p);
    history.replaceState(null, "", p ? `#projects/${p.slug}` : "#projects");
    root.current?.closest("dialog")?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    setOpen(projects.find((p) => p.slug === initial) ?? null);
  }, [initial]);

  return (
    <div ref={root}>
      {open ? (
        <Detail project={open} onBack={() => show(null)} />
      ) : (
        <div className="flex flex-col gap-10">
          <div className="grid gap-x-8 gap-y-12 pt-3 md:grid-cols-2">
            {projects.map((p, i) => (
              <Card key={p.slug} project={p} tilt={tilts[i % tilts.length]} onOpen={() => show(p)} />
            ))}
          </div>
          <p className="max-w-3xl text-[15px] leading-relaxed text-mocha">{earlierProjects}</p>
        </div>
      )}
    </div>
  );
}
