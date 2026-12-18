import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { demos } from "../content/demos";
import { BudgetSample, RentalSample, ReviewSample } from "./ProjectSamples";
import { easeIn, reducedMotion } from "./motion";

interface ProjectViewerProps {
  index: number;
  onNotes: () => void;
  dialogOpen: boolean;
  trying: boolean;
  onTryingChange: (on: boolean) => void;
  onExpandChange: (on: boolean) => void;
}

function clock(seconds: number) {
  return `0:${String(Math.floor(seconds)).padStart(2, "0")}`;
}

function duration(video: HTMLVideoElement, index: number) {
  return Number.isFinite(video.duration) && video.duration > 0 ? video.duration : demos[index].duration;
}

function usePlayback(index: number, trying: boolean, dialogOpen: boolean) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [requested, setRequested] = useState(() => !reducedMotion());
  const [scrubbing, setScrubbing] = useState(false);
  const previous = useRef({ index, trying });
  const escaped = useRef(false);
  const suspended = trying || dialogOpen || scrubbing;
  const shouldPlay = requested && !suspended;

  useLayoutEffect(() => {
    // Watch demo explicitly plays; Escape restores the user's earlier play/pause choice.
    if (previous.current.index !== index || (previous.current.trying && !trying && !escaped.current)) {
      setRequested(true);
    }
    previous.current = { index, trying };
    escaped.current = false;
    setScrubbing(false);
  }, [index, trying]);

  useLayoutEffect(() => {
    const film = video.current;
    if (!film) return;
    film.muted = true;
    return () => film.pause();
  }, [index]);

  useLayoutEffect(() => {
    const film = video.current;
    if (!film) return;
    let active = true;

    const sync = () => {
      if (shouldPlay && !document.hidden) {
        film.play().catch(() => {
          if (active && film.paused && !document.hidden) setRequested(false);
        });
      } else {
        film.pause();
      }
      setPlaying(!film.paused);
    };

    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      active = false;
      document.removeEventListener("visibilitychange", sync);
    };
  }, [index, shouldPlay]);

  useLayoutEffect(() => {
    document.body.classList.toggle("running", playing);
    return () => document.body.classList.remove("running");
  }, [playing]);

  function syncState() {
    const paused = video.current?.paused ?? true;
    setPlaying(!paused);
    if (!suspended && !document.hidden) setRequested(!paused);
  }

  function step(seconds: number) {
    const film = video.current;
    if (!film) return;
    film.pause();
    setRequested(false);
    film.currentTime = Math.max(0, Math.min(duration(film, index) - 0.05, film.currentTime + seconds));
  }

  return { video, playing, syncState, setScrubbing, step, escaped, toggle: () => setRequested(!playing) };
}

interface TimelineProps {
  video: RefObject<HTMLVideoElement | null>;
  index: number;
  playing: boolean;
  onScrub: (on: boolean) => void;
}

function Timeline({ video, index, playing, onScrub }: TimelineProps) {
  const demo = demos[index];
  const [time, setTime] = useState(0);
  const [max, setMax] = useState<number>(demo.duration);
  const [peek, setPeek] = useState(0);

  useLayoutEffect(() => {
    const film = video.current;
    if (!film) return;
    let frame = 0;
    const metadata = () => setMax(duration(film, index));
    const paint = () => setTime(film.currentTime);
    const tick = () => {
      paint();
      frame = requestAnimationFrame(tick);
    };
    metadata();
    paint();
    if (playing) frame = requestAnimationFrame(tick);
    film.addEventListener("loadedmetadata", metadata);
    film.addEventListener("seeking", paint);
    film.addEventListener("seeked", paint);
    return () => {
      cancelAnimationFrame(frame);
      film.removeEventListener("loadedmetadata", metadata);
      film.removeEventListener("seeking", paint);
      film.removeEventListener("seeked", paint);
    };
  }, [video, index, playing]);

  function hint(at: number) {
    const moment = demo.moments.filter(([start]) => start <= at).at(-1);
    return `${clock(at)}  ${moment?.[1] ?? ""}`;
  }

  return (
    <>
      <time className="now">{clock(time)}</time>
      <div
        className="seek"
        style={{ "--pos": `${(time / max) * 100}%`, "--peek": `${peek * 100}%` } as CSSProperties}
      >
        {demos.map(({ slug, strip }, i) => (
          <div key={slug} className="strip" hidden={index !== i} style={{ backgroundImage: `url("${strip}")` }} />
        ))}
        <div className="needle" />
        <span className="peek">{hint(peek * max)}</span>
        <input
          type="range"
          min={0}
          max={max}
          step={0.01}
          value={time}
          aria-label="Seek through demo"
          aria-valuetext={hint(time)}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            onScrub(true);
          }}
          onLostPointerCapture={() => onScrub(false)}
          onChange={(event) => {
            const next = event.currentTarget.valueAsNumber;
            if (video.current) video.current.currentTime = next;
            setTime(next);
            setPeek(next / max);
          }}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            setPeek(Math.max(0, Math.min(1, (event.clientX - box.left) / box.width)));
          }}
          onFocus={(event) => setPeek(event.currentTarget.valueAsNumber / max)}
        />
      </div>
      <time className="end">{clock(Math.round(demo.duration))}</time>
    </>
  );
}

export function ProjectViewer({
  index,
  onNotes,
  dialogOpen,
  trying,
  onTryingChange,
  onExpandChange,
}: ProjectViewerProps) {
  const demo = demos[index];
  const viewer = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const caption = useRef<HTMLParagraphElement>(null);
  const modeButton = useRef<HTMLButtonElement>(null);
  const videoWindow = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const decide = useRef<(necessary: boolean) => void>(null);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [sample, setSample] = useState<{ at: number; key: number } | null>(null);
  const { video, playing, toggle, step, syncState, setScrubbing, escaped } = usePlayback(
    index,
    trying,
    dialogOpen,
  );
  const playLabel = playing ? "Pause video" : "Play video";
  const expandLabel = expanded ? "Exit expanded view" : "Expand video";
  const lastIndex = useRef(index);

  useLayoutEffect(() => {
    const changed = lastIndex.current !== index;
    lastIndex.current = index;
    if (changed) {
      void changeExpansion(false);
      easeIn(title.current);
    }
    easeIn(caption.current);
    setSample(trying ? { at: video.current?.currentTime ?? 0, key: 0 } : null);
    if ((changed || trying) && window.innerWidth <= 900) {
      const frame = requestAnimationFrame(() => {
        viewer.current?.scrollIntoView({ block: "nearest", behavior: reducedMotion() ? "instant" : "smooth" });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [index, trying, video]);

  function resetSample() {
    setSample((current) => current && { at: 0, key: current.key + 1 });
  }

  const notifyExpansion = useEffectEvent(onExpandChange);
  useLayoutEffect(() => {
    if (!expanded) return;
    notifyExpansion(true);
    return () => notifyExpansion(false);
  }, [expanded]);

  useEffect(() => {
    function fullscreenChanged() {
      setExpanded(document.fullscreenElement === viewer.current);
      setZoomed(false);
    }
    document.addEventListener("fullscreenchange", fullscreenChanged);
    return () => document.removeEventListener("fullscreenchange", fullscreenChanged);
  }, []);

  useLayoutEffect(() => {
    if (videoWindow.current) videoWindow.current.scrollLeft = 0;
  }, [expanded, zoomed]);

  async function changeExpansion(on: boolean) {
    setZoomed(false);
    setExpanded(on);
    try {
      if (on) await viewer.current?.requestFullscreen();
      else if (document.fullscreenElement === viewer.current) await document.exitFullscreen();
    } catch {
      // CSS expansion also works where the Fullscreen API is unavailable.
    }
  }

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (dialogOpen || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.key === "Escape") {
      if (expanded) void changeExpansion(false);
      else if (trying) {
        escaped.current = true;
        onTryingChange(false);
        modeButton.current?.focus();
      }
      return;
    }
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || target.matches("input,select,textarea")))
      return;
    const arrow = event.key === "ArrowLeft" || event.key === "ArrowRight";
    if (trying) {
      if (arrow) decide.current?.(event.key === "ArrowRight");
      return;
    }
    if (event.code === "Space" && !(target instanceof Element && target.closest("button,a"))) {
      event.preventDefault();
      toggle();
    }
    if (arrow) {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  });

  useEffect(() => {
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      ref={viewer}
      className={`viewer${trying ? " taking" : ""}${expanded ? " expand" : ""}${zoomed ? " zoomed" : ""}`}
      data-index={index}
      aria-labelledby="title"
    >
      <div className="wall w0" />
      <div className="wall w1" />
      <div className="wall w2" />
      <div ref={wall} className="wall detail-wall" />
      <div className="shade" />
      <header className="cap">
        <div className="caption" aria-live="polite">
          <h2 ref={title} id="title" tabIndex={-1}>
            {demo.name}
          </h2>
          <p ref={caption}>{trying ? demo.prompt : demo.desc}</p>
        </div>
        <div className="row">
          <button
            type="button"
            className="details"
            data-notes="project"
            aria-label="Project notes"
            onClick={onNotes}
          >
            <svg>
              <use href="#info" />
            </svg>
            <span>Project notes</span>
          </button>
          <button ref={modeButton} type="button" className="switch" onClick={() => onTryingChange(!trying)}>
            <svg>
              <use href={trying ? "#play" : "#pointer"} />
            </svg>
            <span>
              {trying ? "Watch" : "Try it"}
              <span className="wide">{trying ? " demo" : " yourself"}</span>
            </span>
          </button>
        </div>
      </header>
      <button
        type="button"
        className="zoom"
        hidden={!expanded || demo.slug === "yata"}
        aria-pressed={zoomed}
        onClick={() => setZoomed(!zoomed)}
      >
        {zoomed ? "Zoom out" : "Zoom in"}
      </button>
      <div className="viewport">
        <div ref={videoWindow} className="window" hidden={trying}>
          {demos.map((project, i) => (
            <video
              key={project.slug}
              ref={i === index ? video : undefined}
              hidden={i !== index}
              muted
              playsInline
              loop
              preload={i === index ? "auto" : "metadata"}
              poster={project.poster}
              src={project.video}
              aria-label={project.videoLabel}
              onPlay={i === index ? syncState : undefined}
              onPause={i === index ? syncState : undefined}
            />
          ))}
          <button type="button" className="hit" aria-label={playLabel} title={playLabel} onClick={toggle}>
            <span>
              <svg>
                <use href="#play" />
              </svg>
            </span>
          </button>
        </div>
        <div className="sandbox" hidden={!trying}>
          {sample && demo.slug === "art-library" && <RentalSample key={sample.key} at={sample.at} wall={wall} />}
          {sample && demo.slug === "ledger" && <BudgetSample key={sample.key} />}
          {sample && demo.slug === "yata" && <ReviewSample key={sample.key} ref={decide} onReset={resetSample} />}
        </div>
      </div>
      <div className="player" hidden={trying}>
        <button type="button" className="toggle" aria-label={playLabel} title={playLabel} onClick={toggle}>
          <svg>
            <use href={playing ? "#pause" : "#play"} />
          </svg>
        </button>
        <Timeline video={video} index={index} playing={playing} onScrub={setScrubbing} />
        <button
          type="button"
          className="full"
          aria-label={expandLabel}
          title={expandLabel}
          onClick={() => void changeExpansion(!expanded)}
        >
          <svg>
            <use href={expanded ? "#shrink" : "#expand"} />
          </svg>
        </button>
      </div>
      <div className="labfoot" hidden={!trying}>
        <span>
          Interactive sample<span className="extra"> with demo data</span>
        </span>
        <div className="row">
          <button
            type="button"
            className="icon"
            aria-label="Reset sample"
            title="Reset sample"
            onClick={resetSample}
          >
            <svg>
              <use href="#reset" />
            </svg>
          </button>
          <a className="code" target="_blank" rel="noopener" href={demo.url}>
            Source code{" "}
            <svg>
              <use href="#up" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
