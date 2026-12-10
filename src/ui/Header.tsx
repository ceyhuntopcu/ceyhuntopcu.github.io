interface HeaderProps {
  clock: string;
}

export function Header({ clock }: HeaderProps) {
  return (
    <header className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-14">
      <a href="/" className="font-hand text-[30px] font-bold leading-none text-honey">
        ceyhun's room
      </a>
      <div className="flex items-center gap-3">
        <span className="hidden text-sm font-semibold text-latte sm:inline">
          <time className="tabular-nums">{clock}</time> in Montréal
        </span>
        <a
          href="/resume/"
          className="inline-flex min-h-11 items-center rounded-full bg-paper px-4 text-sm font-extrabold text-ink transition-transform hover:-translate-y-px"
        >
          Just the résumé
        </a>
      </div>
    </header>
  );
}
