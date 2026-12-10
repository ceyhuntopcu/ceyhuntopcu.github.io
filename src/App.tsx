import { useEffect, useMemo, useState } from "react";
import { profile } from "./content/profile";
import { roomObjects, type PanelId, type RoomObjectId } from "./content/room";
import { isSnowSeason, lightFor, type Light } from "./scene/light";
import { ObjectNote } from "./scene/ObjectNote";
import { RoomScene } from "./scene/RoomScene";
import { useMontrealTime } from "./scene/useMontrealTime";
import { useMontrealWeather } from "./scene/useMontrealWeather";
import { CommandMenu, type Command } from "./ui/CommandMenu";
import { ContactPanel } from "./ui/ContactPanel";
import { Header } from "./ui/Header";
import { ObjectList } from "./ui/ObjectList";
import { Panel } from "./ui/Panel";
import { ProjectsPanel } from "./ui/ProjectsPanel";
import { canSpeak, SayMyName, sayName } from "./ui/SayMyName";
import { WorkPanel } from "./ui/WorkPanel";

// ?light=night|golden|day previews the room at another time of day
const lightOverride = new URLSearchParams(window.location.search).get("light") as Light | null;
const LIGHTS: Light[] = ["night", "golden", "day"];

export default function App() {
  const time = useMontrealTime();
  const weather = useMontrealWeather();
  const [selected, setSelected] = useState<RoomObjectId | null>(null);
  // #projects or #projects/<slug> opens the corkboard straight away, so project pages can be shared
  const [panel, setPanel] = useState<PanelId | null>(() => (window.location.hash.startsWith("#projects") ? "projects" : null));
  const projectSlug = window.location.hash.match(/^#projects\/([\w-]+)/)?.[1];
  const current = roomObjects.find((o) => o.id === selected);
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => {
    setPanel(null);
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen((o) => !o);
      }
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const commands = useMemo<Command[]>(() => {
    const look = (id: RoomObjectId) => () => setSelected(id);
    const list: Command[] = [
      { group: "go to", label: "Work", hint: "the monitor", run: () => setPanel("work") },
      { group: "go to", label: "Projects", hint: "the corkboard", run: () => setPanel("projects") },
      { group: "go to", label: "Say hi", hint: "the phone", run: () => setPanel("contact") },
      { group: "go to", label: "Music", hint: "the turntable", run: look("music") },
      { group: "go to", label: "Travel", hint: "the suitcase", run: look("travel") },
      { group: "go to", label: "Sports", hint: "the basketball", run: look("sports") },
      { group: "do something", label: "Copy my email", hint: "clipboard", run: () => void navigator.clipboard?.writeText(profile.email) },
      { group: "do something", label: "Just the résumé", hint: "plain page", run: () => window.location.assign("/resume/") },
      { group: "do something", label: "Download my CV", hint: "PDF", run: () => window.location.assign("/Ceyhun_Topcu_Resume.pdf") },
      { group: "for fun", label: "Check on the cat", hint: "gently", run: look("cat") },
    ];
    if (canSpeak) list.push({ group: "for fun", label: "Say my name", hint: "jay-hoon", run: sayName });
    return list;
  }, []);
  const { current: job, previous } = profile.intro;

  return (
    <div className="flex min-h-dvh flex-col">
      <Header clock={time.clock} onOpenMenu={() => setMenuOpen(true)} />

      <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-[minmax(0,1fr)] content-start items-start gap-6 px-4 pb-10 sm:px-8 lg:grid-cols-[minmax(0,520px)_minmax(0,760px)] lg:justify-between lg:gap-10 lg:px-14">
        <section className="rise-in flex min-w-0 flex-col gap-5 pt-2 lg:pt-10">
          <p className="font-hand text-[26px] font-bold leading-none text-honey">come in, it's warm in here</p>
          <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] font-black leading-[0.98] tracking-[-0.03em]">
            Hi, I'm Ceyhun.
          </h1>
          <SayMyName />
          <p className="max-w-[480px] text-lg leading-relaxed text-latte">
            I'm a full-stack engineer in Montréal. Right now I'm at{" "}
            <a href={job.url} target="_blank" rel="noreferrer" className="font-bold text-honey hover:underline">
              {job.name}
            </a>
            , {job.what}. Before that, agentic chatbots at{" "}
            <a href={previous.url} target="_blank" rel="noreferrer" className="font-bold text-honey hover:underline">
              {previous.name}
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPanel("work")}
              className="inline-flex min-h-12 cursor-pointer items-center rounded-full bg-honey px-5 text-[15px] font-extrabold text-[#2a1d18] transition-transform hover:-translate-y-px"
            >
              See my work →
            </button>
            <a
              href="/Ceyhun_Topcu_Resume.pdf"
              download
              className="inline-flex min-h-12 items-center rounded-full border border-line px-5 text-[15px] font-extrabold text-cream transition-colors hover:border-honey/50"
            >
              Download CV ↓
            </a>
            <button
              type="button"
              onClick={() => setPanel("contact")}
              className="inline-flex min-h-12 cursor-pointer items-center rounded-full border border-line px-5 text-[15px] font-extrabold text-cream transition-colors hover:border-honey/50"
            >
              Say hi
            </button>
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-full text-latte transition-colors hover:text-honey">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="-ml-1.5 grid size-10 place-items-center rounded-full text-latte transition-colors hover:text-honey">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
              </svg>
            </a>
          </div>
          <p className="flex items-start gap-2.5 text-[15px] leading-snug text-latte">
            <span className="relative mt-[7px] flex size-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8fb38f] opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-[#8fb38f]" />
            </span>
            <span>
              <span className="font-bold text-cream">Right now:</span> building AI features at {job.name}
            </span>
          </p>
          <div className="hidden flex-col gap-2.5 lg:flex">
            <p className="font-hand text-[22px] font-bold leading-none text-latte">or poke around my room ↘</p>
            <ObjectList variant="grid" selected={selected} onSelect={setSelected} />
          </div>
        </section>

        <section aria-label="My room" className="flex min-w-0 flex-col gap-3">
          <RoomScene
            light={lightOverride && LIGHTS.includes(lightOverride) ? lightOverride : lightFor(time.hour, time.month)}
            snow={weather ? weather.kind === "snow" : isSnowSeason(time.month)}
            weather={weather}
            selected={selected}
            onSelect={setSelected}
            onOpen={setPanel}
          />
          <div className="flex flex-col gap-3 lg:hidden">
            <ObjectList variant="chips" selected={selected} onSelect={setSelected} />
            {current && <ObjectNote object={current} extra={current.id === "window" ? weather?.line : undefined} onOpen={setPanel} />}
          </div>
        </section>
      </main>

      <CommandMenu open={menuOpen} onClose={() => setMenuOpen(false)} commands={commands} />
      <Panel open={panel === "work"} onClose={close} kicker="ceyhun's screen" title="Work">
        <WorkPanel />
      </Panel>
      <Panel open={panel === "projects"} onClose={close} kicker="the corkboard" title="Things I made after work" tone="cocoa">
        <ProjectsPanel initial={projectSlug} />
      </Panel>
      <Panel open={panel === "contact"} onClose={close} kicker="the phone" title="Say hi">
        <ContactPanel />
      </Panel>
    </div>
  );
}
