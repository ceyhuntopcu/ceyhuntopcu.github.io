import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

export interface Command {
  label: string;
  hint: string;
  group: "go to" | "do something" | "for fun";
  run: () => void;
}

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  commands: Command[];
}

const GROUPS: Command["group"][] = ["go to", "do something", "for fun"];

/** ⌘K: jump anywhere in the room or do something, by typing. */
export function CommandMenu({ open, onClose, commands }: CommandMenuProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery("");
      setActive(0);
      dialog.showModal();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return commands.filter((c) => !q || c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  }, [commands, query]);

  const run = (c: Command | undefined) => {
    if (!c) return;
    onClose();
    c.run();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, matches.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(matches[active]);
    }
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label="Search the room"
      className="mx-auto mt-[12vh] w-[min(600px,calc(100%-24px))] overflow-hidden rounded-[22px] bg-paper p-0 text-ink shadow-[0_30px_80px_rgb(0_0_0/0.6)]"
    >
      <div className="flex items-center gap-3 border-b border-ink/10 px-5">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8d7268" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Where to? Try “cat” or “music”"
          autoComplete="off"
          name="room-search"
          spellCheck={false}
          data-1p-ignore
          data-lpignore="true"
          aria-label="Search the room"
          role="combobox"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={matches[active] ? `command-${active}` : undefined}
          className="h-[60px] min-w-0 flex-1 bg-transparent text-[17px] font-semibold text-ink outline-none placeholder:text-ink-faint"
        />
        <kbd className="rounded-lg border border-ink/20 px-2 py-1 text-xs font-extrabold text-ink-faint">esc</kbd>
      </div>

      <ul id="command-list" role="listbox" className="scroll-soft flex max-h-[380px] flex-col gap-0.5 overflow-y-auto p-2">
        {GROUPS.map((group) => {
          const items = matches.filter((c) => c.group === group);
          if (!items.length) return null;
          return (
            <li key={group} role="presentation">
              <p className="px-3 pb-0.5 pt-2.5 font-hand text-xl leading-none text-rust">{group}</p>
              <ul role="presentation">
                {items.map((c) => {
                  const i = matches.indexOf(c);
                  return (
                    <li
                      key={c.label}
                      id={`command-${i}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => run(c)}
                      className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-[14px] px-3.5 text-[15.5px] font-bold ${
                        i === active ? "bg-[#f3e1c4]" : ""
                      }`}
                    >
                      {c.label}
                      <span className="ml-auto text-[13px] font-semibold text-ink-faint">{c.hint}</span>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
        {matches.length === 0 && (
          <li className="px-3 py-6 text-[15px] text-ink-soft">Nothing called “{query}” in here. Try “work”, “cat” or “email”.</li>
        )}
      </ul>

      <div className="flex gap-4 border-t border-ink/10 px-5 py-3 text-[12.5px] font-bold text-ink-faint">
        <span>↑↓ to move</span>
        <span>↵ to open</span>
        <span className="ml-auto">esc to close</span>
      </div>
    </dialog>
  );
}
