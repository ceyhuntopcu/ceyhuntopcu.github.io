import type { CSSProperties } from "react";
import roomSvg from "./room.svg?raw";
import "./room.css";
import { roomObjects, type PanelId, type RoomObject, type RoomObjectId } from "../content/room";
import type { Light } from "./light";
import { ObjectNote } from "./ObjectNote";

interface RoomSceneProps {
  light: Light;
  snow: boolean;
  selected: RoomObjectId;
  onSelect: (id: RoomObjectId) => void;
  onOpen: (panel: PanelId) => void;
}

/** Keeps the note beside its pin, flipping left near the right edge. */
function notePosition(o: RoomObject): CSSProperties {
  const top = `calc(${Math.min(o.pin.top, 62)}% - 24px)`;
  return o.pin.left > 55
    ? { right: `calc(${(100 - o.pin.left).toFixed(1)}% + 26px)`, top }
    : { left: `calc(${o.pin.left}% + 26px)`, top };
}

/** The 2D room: SVG art, a pin per object, and a note for the selected one. */
export function RoomScene({ light, snow, selected, onSelect, onOpen }: RoomSceneProps) {
  const current = roomObjects.find((o) => o.id === selected) ?? roomObjects[0];

  return (
    <div className="room relative aspect-[740/720] w-full" data-light={light} data-snow={snow}>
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
            onClick={() => onSelect(o.id)}
            onMouseEnter={() => onSelect(o.id)}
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

      <ObjectNote
        object={current}
        onOpen={onOpen}
        className="absolute z-10 hidden w-[252px] lg:flex"
        style={notePosition(current)}
      />
    </div>
  );
}
