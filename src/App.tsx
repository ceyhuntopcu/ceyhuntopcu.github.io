import { useEffect, useMemo, useState } from "react";
import { profile } from "./content/profile";
import { roomObjects, type PanelId, type RoomObjectId } from "./content/room";
import { isSnowSeason, lightFor, type Light } from "./scene/light";
import { ObjectNote } from "./scene/ObjectNote";
import { RoomScene } from "./scene/RoomScene";
import { useMontrealTime } from "./scene/useMontrealTime";
import { CommandMenu, type Command } from "./ui/CommandMenu";
import { ContactPanel } from "./ui/ContactPanel";
import { Header } from "./ui/Header";
import { ObjectList } from "./ui/ObjectList";
import { Panel } from "./ui/Panel";
import { ProjectsPanel } from "./ui/ProjectsPanel";
import { canSpeak, SayMyName, sayName } from "./ui/SayMyName";
import { useCozySounds } from "./ui/useCozySounds";
import { WorkPanel } from "./ui/WorkPanel";

// ?light=night|golden|day previews the room at another time of day
const lightOverride = new URLSearchParams(window.location.search).get("light") as Light | null;
const LIGHTS: Light[] = ["night", "golden", "day"];

export default function App() {
  const time = useMontrealTime();
  const [selected, setSelected] = useState<RoomObjectId>("monitor");
  // #projects or #projects/<slug> opens the corkboard straight away, so project pages can be shared
  const [panel, setPanel] = useState<PanelId | null>(() => (window.location.hash.startsWith("#projects") ? "projects" : null));
  const projectSlug = window.location.hash.match(/^#projects\/([\w-]+)/)?.[1];
  const current = roomObjects.find((o) => o.id === selected) ?? roomObjects[0];
  const [menuOpen, setMenuOpen] = useState(false);
  const sounds = useCozySounds();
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
      { group: "do something", label: sounds.on ? "Turn off cozy sounds" : "Turn on cozy sounds", hint: "wind + vinyl", run: sounds.toggle },
      { group: "for fun", label: "Check on the cat", hint: "gently", run: look("cat") },
    ];
    if (canSpeak) list.push({ group: "for fun", label: "Say my name", hint: "jay-hoon", run: sayName });
    return list;
  }, [sounds.on, sounds.toggle]);
  const { current: job, previous } = profile.intro;

  return (
    <div className="flex min-h-dvh flex-col">
      <Header clock={time.clock} soundOn={sounds.on} onToggleSound={sounds.toggle} onOpenMenu={() => setMenuOpen(true)} />

      <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-[minmax(0,1fr)] content-start items-start gap-6 px-4 pb-10 sm:px-8 lg:grid-cols-[minmax(0,520px)_minmax(0,760px)] lg:justify-between lg:gap-10 lg:px-14">
        <section className="flex min-w-0 flex-col gap-5 pt-2 lg:pt-10">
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
          <div className="hidden flex-col gap-2.5 lg:flex">
            <p className="font-hand text-[22px] font-bold leading-none text-latte">poke around my room ↘</p>
            <ObjectList variant="grid" selected={selected} onSelect={setSelected} />
          </div>
        </section>

        <section aria-label="My room" className="flex min-w-0 flex-col gap-3">
          <RoomScene
            light={lightOverride && LIGHTS.includes(lightOverride) ? lightOverride : lightFor(time.hour, time.month)}
            snow={isSnowSeason(time.month)}
            selected={selected}
            onSelect={setSelected}
            onOpen={setPanel}
          />
          <div className="flex flex-col gap-3 lg:hidden">
            <ObjectList variant="chips" selected={selected} onSelect={setSelected} />
            <ObjectNote object={current} onOpen={setPanel} />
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
