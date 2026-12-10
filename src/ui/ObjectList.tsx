import { roomObjects, type RoomObjectId } from "../content/room";

interface ObjectListProps {
  selected: RoomObjectId;
  onSelect: (id: RoomObjectId) => void;
  /** "grid" beside the room on desktop, "chips" under it on phones */
  variant: "grid" | "chips";
}

const listed = roomObjects.filter((o) => o.id !== "window");

/** Every clickable thing in the room, as plain buttons. */
export function ObjectList({ selected, onSelect, variant }: ObjectListProps) {
  if (variant === "chips") {
    return (
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {listed.map((o) => {
          const active = o.id === selected;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(o.id)}
              className={`min-h-10 shrink-0 cursor-pointer rounded-full px-4 text-sm font-extrabold ${
                active ? "bg-honey text-[#2a1d18]" : "bg-bark text-cream"
              }`}
            >
              {o.name}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      {listed.map((o) => {
        const active = o.id === selected;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(o.id)}
            onMouseEnter={() => onSelect(o.id)}
            className={`flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-[14px] border px-3.5 text-left transition-colors ${
              active ? "border-honey/55 bg-honey-soft" : "border-line/50 bg-bark hover:border-line"
            }`}
          >
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: o.dot }} />
            <span className="text-[14.5px] font-extrabold">{o.name}</span>
            <span className="ml-auto text-[13px] font-semibold text-mocha">{o.kicker}</span>
          </button>
        );
      })}
    </div>
  );
}
