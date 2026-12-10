interface HeaderProps {
  clock: string;
  onOpenMenu: () => void;
}

const pill =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-sm font-bold text-cream transition-colors hover:border-honey/50";

export function Header({ clock, onOpenMenu }: HeaderProps) {
  return (
    <header className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-14">
      <a href="/" className="font-hand text-[30px] font-bold leading-none text-honey">
        ceyhun's room
      </a>
      <div className="flex items-center gap-2 sm:gap-3">
        <span className="hidden text-sm font-semibold text-latte md:inline">
          <time className="tabular-nums">{clock}</time> in Montréal
        </span>
        <button type="button" onClick={onOpenMenu} aria-label="Search the room" className={`${pill} px-3.5`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <kbd className="hidden font-sans lg:inline">⌘K</kbd>
        </button>
        <a
          href="/resume/"
          className="inline-flex min-h-11 items-center rounded-full bg-paper px-4 text-sm font-extrabold text-ink transition-transform hover:-translate-y-px"
        >
          <span className="sm:hidden">Résumé</span>
          <span className="hidden sm:inline">Just the résumé</span>
        </a>
      </div>
    </header>
  );
}
