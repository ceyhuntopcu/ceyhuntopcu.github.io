import { useState } from "react";
import { profile } from "../content/profile";

export function ContactPanel() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the address is still selectable */
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
        Questions, opportunities, or Japan trip tips are all welcome.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <a href={`mailto:${profile.email}`} className="select-all text-xl font-black hover:text-rust sm:text-2xl">
          {profile.email}
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-10 cursor-pointer items-center rounded-full border border-ink/20 px-4 text-sm font-extrabold"
        >
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>
      <div className="flex gap-6 text-base font-extrabold text-rust">
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:underline">
          GitHub ↗
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
          LinkedIn ↗
        </a>
        <a href="/Ceyhun_Topcu_Resume.pdf" download className="hover:underline">
          CV (PDF) ↓
        </a>
      </div>
    </div>
  );
}
