import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { earlierProjects, projects, type Project } from "../content/projects";

const SWIPE_DISTANCE = 110;
const calm = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The corkboard: swipe right on a polaroid for its story, left to skip. */
export function ProjectsPanel() {
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState<Project[]>([]);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<-1 | 0 | 1>(0);
  const start = useRef<number | null>(null);

  const current = projects[index];
  const next = projects[index + 1];

  const swipe = (dir: -1 | 1) => {
    if (!current || leaving) return;
    setLeaving(dir);
    window.setTimeout(() => {
      if (dir === 1) setSaved((s) => [...s, current]);
      setIndex((i) => i + 1);
      setLeaving(0);
      setDx(0);
    }, 260);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    start.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (start.current !== null) setDx(e.clientX - start.current);
  };
  const onPointerUp = () => {
    start.current = null;
    if (Math.abs(dx) > SWIPE_DISTANCE) swipe(dx > 0 ? 1 : -1);
    else setDx(0);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") swipe(1);
    if (e.key === "ArrowLeft") swipe(-1);
  };

  const offset = leaving ? leaving * 640 : dx;
  const dragging = start.current !== null;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
      <div className="flex flex-col gap-5">
        <p className="text-[17px] leading-relaxed text-latte">
          Swipe right for the full story, left to skip. Arrow keys work too.
        </p>

        <div
          tabIndex={0}
          role="group"
          aria-roledescription="card stack"
          aria-label={current ? `${current.name}, ${index + 1} of ${projects.length}` : "All projects seen"}
          onKeyDown={onKeyDown}
          className="relative h-[540px] rounded-lg"
        >
          {next && (
            <div className="absolute inset-x-5 bottom-0 top-2.5 rotate-[4deg] rounded-md bg-[#efe4d2] shadow-[0_20px_40px_rgb(0_0_0/0.35)]" />
          )}

          {current ? (
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className={`absolute inset-0 flex cursor-grab touch-none select-none flex-col gap-3 rounded-md bg-[#fbf6ec] px-[18px] pb-[22px] pt-[18px] text-ink shadow-[0_30px_60px_rgb(0_0_0/0.45)] active:cursor-grabbing ${
                dragging ? "" : "transition-[transform,opacity] duration-300"
              }`}
              style={{
                transform: `translateX(${offset}px) rotate(${offset / 18 - 2}deg)`,
                opacity: leaving ? 0 : 1,
              }}
            >
              <div className="absolute -top-3.5 left-1/2 h-7 w-[110px] -translate-x-1/2 -rotate-3 bg-honey/75" />
              <div
                className="relative grid h-[290px] shrink-0 place-items-center overflow-hidden rounded-sm px-6 text-center"
                style={{ background: current.tint }}
              >
                {current.clip ? (
                  <video
                    key={current.clip.video}
                    src={calm ? undefined : current.clip.video}
                    poster={current.clip.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={`${current.name}: ${current.caption}`}
                    className={`pointer-events-none h-full ${current.clip.shape === "phone" ? "w-auto rounded-xl shadow-lg" : "w-full object-cover object-top"}`}
                  />
                ) : (
                  <p className="font-hand text-5xl font-bold leading-none text-ink/80">{current.caption}</p>
                )}
              </div>
              <p className="font-hand text-[34px] font-bold leading-none">{current.name}</p>
              <p className="text-[15.5px] leading-normal text-ink-soft">{current.description}</p>
              <p className="mt-auto text-[13px] font-bold text-ink-faint">{current.tech}</p>
            </div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 rounded-xl border-2 border-dashed border-line p-8 text-center">
              <p className="font-hand text-4xl font-bold text-honey">that's the whole board</p>
              <p className="text-latte">New polaroids go up as I ship things.</p>
              <button
                type="button"
                onClick={() => {
                  setIndex(0);
                  setSaved([]);
                }}
                className="min-h-11 cursor-pointer rounded-full border border-line px-5 font-extrabold"
              >
                Start over
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-center gap-3.5">
          <button
            type="button"
            onClick={() => swipe(-1)}
            disabled={!current}
            className="min-h-[52px] cursor-pointer rounded-full border border-line px-6 font-extrabold disabled:opacity-40"
          >
            ← Skip
          </button>
          <button
            type="button"
            onClick={() => swipe(1)}
            disabled={!current}
            className="min-h-[52px] cursor-pointer rounded-full bg-honey px-6 font-extrabold text-[#2a1d18] disabled:opacity-40"
          >
            Tell me more →
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3.5" aria-live="polite">
        <p className="font-hand text-2xl text-latte">full stories</p>
        {saved.length === 0 && (
          <p className="text-[15px] text-mocha">Swipe right on a polaroid and its story opens here.</p>
        )}
        {saved.map((p) => (
          <div key={p.name} className="flex flex-col gap-2 rounded-2xl bg-bark p-[18px]">
            <p className="text-[19px] font-black">{p.name}</p>
            <p className="text-[14.5px] leading-normal text-latte">{p.story}</p>
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer" className="text-sm font-extrabold text-honey hover:underline">
                Source on GitHub →
              </a>
            )}
          </div>
        ))}
        <p className="mt-auto pt-6 text-[14.5px] leading-relaxed text-mocha">{earlierProjects}</p>
      </div>
    </div>
  );
}
