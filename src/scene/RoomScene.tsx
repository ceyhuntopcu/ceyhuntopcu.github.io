import { lazy, Suspense, useEffect, useState, type CSSProperties } from "react";
import roomSvg from "./room.svg?raw";
import "./room.css";
import { roomObjects, type PanelId, type RoomObject, type RoomObjectId } from "../content/room";
import type { Light } from "./light";
import { ObjectNote } from "./ObjectNote";
import type { Weather } from "./useMontrealWeather";

const Room3D = lazy(() => import("./Room3D"));

interface RoomSceneProps {
  light: Light;
  snow: boolean;
  weather: Weather | null;
  selected: RoomObjectId | null;
  onSelect: (id: RoomObjectId | null) => void;
  onOpen: (panel: PanelId) => void;
}

const DESKTOP = "(min-width: 1024px) and (hover: hover)";
const CALM = "(prefers-reduced-motion: reduce)";

function hasWebGL(): boolean {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/** 3D only on desktops that can draw it and haven't asked for less motion. */
function useWants3D(): boolean {
  const check = () => matchMedia(DESKTOP).matches && !matchMedia(CALM).matches && hasWebGL();
  const [wants, setWants] = useState(check);
  useEffect(() => {
    const queries = [matchMedia(DESKTOP), matchMedia(CALM)];
    const update = () => setWants(check());
    queries.forEach((q) => q.addEventListener("change", update));
    return () => queries.forEach((q) => q.removeEventListener("change", update));
  }, []);
  return wants;
}

/** Keeps the note beside its pin, flipping left near the right edge. */
function notePosition(o: RoomObject): CSSProperties {
  const top = `calc(${Math.min(o.pin.top, 62)}% - 24px)`;
  return o.pin.left > 55
    ? { right: `calc(${(100 - o.pin.left).toFixed(1)}% + 26px)`, top }
    : { left: `calc(${o.pin.left}% + 26px)`, top };
}

/** The flat room: SVG art, a pin per object, and a note for the selected one. */
function Room2D({ light, snow, weather, selected, onSelect, onOpen }: RoomSceneProps) {
  const current = roomObjects.find((o) => o.id === selected);

  return (
    <div
      className="room relative aspect-[740/720] w-full"
      data-light={light}
      data-snow={snow}
      onClick={(e) => (e.target as Element).closest(".room-art") && onSelect(null)}
    >
      {/* static art from our own generator, no user input */}
      <div className="room-art absolute inset-0" dangerouslySetInnerHTML={{ __html: roomSvg }} />

      {roomObjects.map((o) => {
        const active = o.id === selected;
        return (
          <button
            key={o.id}
            type="button"
            aria-label={`${o.name}: ${o.kicker}`}
            aria-pressed={active}
            onClick={() => onSelect(o.id === selected ? null : o.id)}
            className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full"
            style={{ left: `${o.pin.left}%`, top: `${o.pin.top}%` }}
          >
            <span
              className={`room-pin-dot block rounded-full border-2 border-[#2a1d18] transition-all ${
                active ? "size-[18px] bg-honey" : "size-3 bg-paper"
              }`}
            />
          </button>
        );
      })}

      {current && (
        <ObjectNote
          object={current}
          extra={current.id === "window" ? weather?.line : undefined}
          onOpen={onOpen}
          className="absolute z-10 hidden w-[252px] lg:flex"
          style={notePosition(current)}
        />
      )}
    </div>
  );
}

/** The room: 3D on capable desktops, the flat drawing everywhere else and while 3D loads. */
export function RoomScene(props: RoomSceneProps) {
  const wants3D = useWants3D();
  if (!wants3D) return <Room2D {...props} />;

  return (
    <Suspense fallback={<Room2D {...props} />}>
      <div className="room relative aspect-[740/720] w-full">
        <Room3D {...props} />
      </div>
    </Suspense>
  );
}
