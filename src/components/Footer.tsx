import { profile } from "../content/profile";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 pb-14 pt-14 sm:pt-16">
      <Reveal>
        <h2 className="flex items-baseline gap-5 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-faint">
          contact
          <span aria-hidden className="h-px flex-1 self-center bg-line" />
        </h2>

        <p className="mt-10 text-2xl leading-snug sm:text-3xl">
          <em>Say hello — </em>
          <a
            href={`mailto:${profile.email}`}
            className="u-link font-medium hover:text-accent"
          >
            {profile.email}
          </a>
        </p>

        <p className="mt-8 flex gap-8 font-mono text-sm">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="u-link hover:text-accent"
          >
            github ↗
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="u-link hover:text-accent"
          >
            linkedin ↗
          </a>
        </p>

        <p className="mt-16 border-t border-line pt-6 font-mono text-[11px] leading-relaxed text-faint">
          © 2026 ceyhun topcu · set in newsreader &amp; plex mono · built with
          react in montréal
          <span aria-hidden className="opacity-60">
            {" "}
            · ↑ ↑ ↓ ↓ ← → ← → b a
          </span>
        </p>
      </Reveal>
    </footer>
  );
}
