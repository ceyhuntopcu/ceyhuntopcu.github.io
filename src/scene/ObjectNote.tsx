import type { CSSProperties } from "react";
import type { PanelId, RoomObject } from "../content/room";

interface ObjectNoteProps {
  object: RoomObject;
  /** a live line added under the body, like the weather */
  extra?: string;
  onOpen: (panel: PanelId) => void;
  className?: string;
  style?: CSSProperties;
}

/** The paper note that describes whatever is selected in the room. */
export function ObjectNote({ object, extra, onOpen, className = "", style }: ObjectNoteProps) {
  return (
    <div
      className={`flex flex-col gap-1.5 rounded-[18px] bg-paper px-[18px] pb-[18px] pt-4 text-ink shadow-[0_18px_40px_rgb(0_0_0/0.4)] ${className}`}
      style={style}
      aria-live="polite"
    >
      <p className="font-hand text-xl leading-none text-rust">{object.kicker}</p>
      <p className="text-[22px] font-black leading-tight">{object.name}</p>
      <p className="text-[14.5px] leading-normal text-ink-soft">{object.body}</p>
      {extra && <p className="text-[14.5px] font-bold leading-normal text-ink">{extra}</p>}
      {object.action && (
        <button
          type="button"
          onClick={() => onOpen(object.action!.panel)}
          className="mt-1.5 inline-flex min-h-10 cursor-pointer items-center self-start rounded-full bg-ink px-4 text-sm font-extrabold text-paper transition-transform hover:-translate-y-px"
        >
          {object.action.label} →
        </button>
      )}
    </div>
  );
}
