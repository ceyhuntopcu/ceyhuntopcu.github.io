import { profile } from "../content/profile";

export const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

export function sayName() {
  if (!canSpeak) return;
  const words = new SpeechSynthesisUtterance("jay hoon");
  words.rate = 0.85;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(words);
}

/** Says the name out loud where the browser can; otherwise just shows it. */
export function SayMyName() {
  const label = <>it's “{profile.pronunciation}”</>;
  const chip = "inline-flex min-h-10 items-center gap-2.5 self-start rounded-full bg-honey-soft pl-3 pr-4 text-sm font-extrabold text-honey";

  if (!canSpeak) return <span className={chip}>{label}</span>;

  return (
    <button type="button" onClick={sayName} className={`${chip} cursor-pointer`} aria-label={`Hear how to say Ceyhun: ${profile.pronunciation}`}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M19 5a10 10 0 0 1 0 14" />
      </svg>
      {label}
    </button>
  );
}
