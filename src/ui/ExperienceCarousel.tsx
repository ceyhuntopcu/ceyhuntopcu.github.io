import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { carouselRoles, type Company } from "../content/experience";
import { carouselDistance, swipeTarget, wrapIndex } from "./carousel";
import { Icon } from "./Icons";
import { reducedMotion } from "./motion";

const themes = { hai: "broadcast", planned: "night", bot: "day" };

function CardArtwork({ company }: { company: Company }) {
  if (company === "hai")
    return (
      <>
        <svg className="signal" aria-hidden="true">
          <use href="#wave" />
        </svg>
        <img className="edge-icon" draggable={false} alt="" src="/portfolio/haivision-mark.webp" />
      </>
    );
  return (
    <>
      <svg className="edge-icon" aria-hidden="true">
        <use href={"#" + company + "-mark"} />
      </svg>
      {company === "planned" ? (
        <>
          <span className="cloudbank" aria-hidden="true" />
          <span className="current-role">Current role</span>
        </>
      ) : (
        ["large", "small", "tiny"].map((size) => (
          <svg key={size} className={"cube " + size} aria-hidden="true">
            <use href="#cube" />
          </svg>
        ))
      )}
    </>
  );
}

interface CarouselProps {
  index: number;
  onSelect: (index: number) => void;
  onOpen: (company: Company) => void;
}

export function ExperienceCarousel({ index, onSelect, onOpen }: CarouselProps) {
  const [position, setPosition] = useState(index);
  const frame = useRef(0);
  const pointer = useRef<{ id: number; startX: number; from: number; width: number } | null>(null);
  const dragged = useRef(false);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const current = carouselRoles[index];

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function select(target: number) {
    cancelAnimationFrame(frame.current);
    const next = wrapIndex(target);
    onSelect(next);
    const delta = carouselDistance(position, next);
    if (reducedMotion() || Math.abs(delta) < 0.001) {
      setPosition(next);
      return;
    }
    const start = performance.now();
    function animate(now: number) {
      const progress = Math.max(0, (now - start) / 480);
      if (progress >= 1) {
        setPosition(next);
        return;
      }
      setPosition(position + delta * (1 - (1 - progress) ** 4));
      frame.current = requestAnimationFrame(animate);
    }
    frame.current = requestAnimationFrame(animate);
  }

  function startDrag(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    dragged.current = false;
    pointer.current = {
      id: e.pointerId,
      startX: e.clientX,
      from: position,
      width: buttons.current[index]?.offsetWidth || 1,
    };
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const drag = pointer.current;
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    if (!dragged.current) {
      if (Math.abs(dx) < 6) return;
      cancelAnimationFrame(frame.current);
      drag.from = position;
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!reducedMotion()) setPosition(drag.from - Math.max(-1, Math.min(1, dx / drag.width)));
  }

  function endDrag(e: PointerEvent<HTMLDivElement>) {
    const drag = pointer.current;
    if (!drag || drag.id !== e.pointerId) return;
    pointer.current = null;
    if (dragged.current) select(e.type === "pointerup" ? swipeTarget(index, e.clientX - drag.startX) : index);
  }

  return (
    <div
      className="passes"
      aria-label="Work experience"
      role="group"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const next = wrapIndex(index + (e.key === "ArrowLeft" ? -1 : 1));
        select(next);
        buttons.current[next]?.focus({ preventScroll: true });
      }}
    >
      <span className="active-company" aria-live="polite" aria-atomic="true">
        {current.company}, {index + 1} of {carouselRoles.length}
      </span>
      <div
        className="pass-window"
        onPointerDown={startDrag}
        onPointerMove={move}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={(event) => {
          // Touch transfers implicit capture from the button to the window during a swipe.
          if (event.target === event.currentTarget) endDrag(event);
        }}
      >
        {carouselRoles.map((role, i) => {
          const active = index === i;
          const offset = carouselDistance(position, i);
          const style = {
            "--offset": offset,
            "--edge": Math.min(1, Math.abs(offset)),
            "--side": Math.max(0, Math.min(1, -offset)),
            zIndex: Math.round(100 - Math.abs(offset) * 50),
          } as CSSProperties;
          return (
            <button
              key={role.key}
              className={"pass " + themes[role.key]}
              style={style}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              aria-label={(active ? "Explore experience at " : "Bring to front: ") + role.company}
              aria-haspopup={active ? "dialog" : undefined}
              onClick={(e) => {
                if (e.detail && dragged.current) return;
                if (active) onOpen(role.key);
                else select(i);
              }}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse" || pointer.current || reducedMotion()) return;
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--light", ((e.clientX - rect.left) / rect.width) * 100 + "%");
              }}
            >
              <CardArtwork company={role.key} />
              <svg className="word" role="img" aria-label={role.company}>
                <use href={"#" + role.key + "-word"} />
              </svg>
              <span className="pass-role">{role.role}</span>
              <span className="tenure">{role.period}</span>
              <span className="open-mark">
                <Icon name="go-work" />
              </span>
            </button>
          );
        })}
      </div>
      <div className="role-picker" role="group" aria-label="Choose a company">
        <button className="previous" aria-label="Previous company" onClick={() => select(index - 1)}>
          <Icon name="go-work" />
        </button>
        {carouselRoles.map((role, i) => (
          <button
            key={role.key}
            className="choice"
            aria-label={"Show " + role.company}
            aria-pressed={i === index}
            onClick={() => select(i)}
          />
        ))}
        <button aria-label="Next company" onClick={() => select(index + 1)}>
          <Icon name="go-work" />
        </button>
      </div>
    </div>
  );
}
