import { useTheme } from "../hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`switch to ${next} theme`}
      title={`switch to ${next} theme`}
      className="u-link cursor-pointer font-mono text-xs text-muted transition-colors hover:text-ink"
    >
      {theme === "dark" ? "☀ light" : "☾ dark"}
    </button>
  );
}
