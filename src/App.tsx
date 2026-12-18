import { useEffect, useEffectEvent, useState } from "react";
import { flushSync } from "react-dom";
import { demos, projectIndex } from "./content/demos";
import { profile } from "./content/profile";
import { Home } from "./ui/Home";
import { reducedMotion } from "./ui/motion";
import { Icons } from "./ui/Icons";
import { NotesDialog, type Note } from "./ui/NotesDialog";
import { ProjectSidebar } from "./ui/ProjectSidebar";
import { ProjectViewer } from "./ui/ProjectViewer";

export default function App() {
  const [index, setIndex] = useState(() => projectIndex(location.hash));
  const [returning, setReturning] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [trying, setTrying] = useState(false);
  const [modal, setModal] = useState<{ initial: Note; open: boolean; session: number } | null>(null);
  const demo = demos[index];
  function open(initial: Note) {
    setModal((last) => ({ initial, open: true, session: (last?.session ?? 0) + 1 }));
  }

  useEffect(() => {
    document.title = demo ? demo.name + " — " + profile.name : profile.name + " — Software Engineer";
  }, [demo]);

  function selectProject(i: number) {
    if (i === index) {
      const video = document.querySelector<HTMLVideoElement>(".window video:not([hidden])");
      if (video) {
        video.currentTime = 0;
        if (!trying) void video.play().catch(() => {});
      }
    }
    setTrying(false);
    setIndex(i);
    history.replaceState(null, "", "#projects/" + demos[i].slug);
  }

  const followHash = useEffectEvent(() => {
    const destination = projectIndex(location.hash);
    const opening = destination >= 0;
    function render() {
      flushSync(() => {
        setModal(null);
        setTrying(false);
        setExpanded(false);
        setReturning(true);
        setIndex(destination);
      });
      window.scrollTo(0, 0);
      document.getElementById(opening ? "title" : "hello")?.focus({ preventScroll: true });
    }
    if (opening === !!demo || !document.startViewTransition || reducedMotion()) {
      render();
      return;
    }
    const reel = `[data-reel="${opening ? destination : index}"]`;
    const source = document.querySelector<HTMLElement>(opening ? reel : ".viewer");
    if (source) source.style.viewTransitionName = "feature";
    let target: HTMLElement | null = null;
    const transition = document.startViewTransition(() => {
      render();
      target = document.querySelector<HTMLElement>(opening ? ".viewer" : reel);
      if (target) target.style.viewTransitionName = "feature";
    });
    void transition.finished.finally(() => target?.style.removeProperty("view-transition-name"));
  });

  useEffect(() => {
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  return (
    <>
      <Icons />
      <main>
        {demo ? (
          <section className="demos" aria-label="Project demos">
            <ProjectSidebar index={index} onSelect={selectProject} expanded={expanded} open={open} />
            <ProjectViewer
              index={index}
              dialogOpen={!!modal?.open}
              trying={trying}
              onTryingChange={setTrying}
              onExpandChange={setExpanded}
              onNotes={() => open("project")}
            />
          </section>
        ) : (
          <Home open={open} showProjects={returning} />
        )}
      </main>
      {modal && (
        <NotesDialog
          key={modal.session}
          initial={modal.initial}
          demo={demo ?? demos[0]}
          trying={trying}
          onClose={() => setModal((current) => (current === modal ? { ...modal, open: false } : current))}
          onToggle={() => setTrying(!trying)}
        />
      )}
    </>
  );
}
