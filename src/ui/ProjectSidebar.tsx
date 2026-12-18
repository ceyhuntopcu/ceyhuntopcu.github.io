import { useEffect, useRef, useState } from "react";
import { demos } from "../content/demos";
import { profile } from "../content/profile";
import { Icon } from "./Icons";
import { mailto, Pronounce, resumeUrl } from "./ProfileLinks";
import type { Note } from "./NotesDialog";

function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      window.prompt("Copy my email", profile.email);
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  }
  return (
    <footer className="reach">
      <div className="row">
        <a className="social" href={mailto}>
          <Icon name="mail" />
          Email me
        </a>
        <button className="copy" onClick={copy} title="Copy email address" aria-label="Copy email address">
          <Icon name="copy" />
        </button>
      </div>
      <div className="row">
        <a className="social" href={profile.links.github} target="_blank" rel="noopener" aria-label="GitHub">
          <Icon name="github" />
        </a>
        <a className="social" href={profile.links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
          <Icon name="linkedin" />
        </a>
      </div>
      {copied && (
        <div className="toast" role="status">
          Email copied
        </div>
      )}
    </footer>
  );
}

interface SidebarProps {
  index: number;
  expanded: boolean;
  onSelect: (index: number) => void;
  open: (note: Note) => void;
}

export function ProjectSidebar({ index, expanded, onSelect, open }: SidebarProps) {
  return (
    <aside className="col" inert={expanded}>
      <a className="home-link" href="#home">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 12H3m7-7-7 7 7 7" />
        </svg>
        Home
      </a>
      <header className="profile">
        <img className="portrait" src="/portfolio/portrait.webp" alt="A sketch of Ceyhun" width="76" height="76" />
        <div className="person">
          <h2 className="profile-name">{profile.name}</h2>
          <Pronounce />
        </div>
        <div className="mobile">
          <a href={mailto} aria-label="Email Ceyhun">
            <Icon name="mail" />
          </a>
          <button aria-label="More about Ceyhun" onClick={() => open("menu")}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 8h18M3 16h18" />
            </svg>
          </button>
        </div>
        <p className="bio">
          I’m a software engineer at{" "}
          <a href={profile.intro.current.url} target="_blank" rel="noopener">
            {profile.intro.current.name}
          </a>{" "}
          in Montréal. Here’s what I’ve been building after hours.
        </p>
      </header>
      <nav className="group projects" aria-label="Project demos">
        <h2 className="group-title">Side projects</h2>
        <div className="menu">
          {demos.map((demo, i) => (
            <button key={demo.slug} className="entry" aria-current={index === i} onClick={() => onSelect(i)}>
              <span className={"emblem " + ["art", "book", "cards"][i]} aria-hidden="true">
                <i>{demo.slug === "ledger" ? "L" : demo.slug === "yata" ? <Icon name="heart" /> : null}</i>
              </span>
              {demo.name}
              <span className="length">0:{Math.round(demo.duration).toString().padStart(2, "0")}</span>
              <span className="eq" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
            </button>
          ))}
        </div>
      </nav>
      <nav className="group more" aria-label="About me">
        <h2 className="group-title">More about me</h2>
        <div className="menu">
          <button className="mini" onClick={() => open("setup")}>
            <Icon name="terminal" />
            My setup
          </button>
          <a className="mini" href={resumeUrl} target="_blank" rel="noopener">
            <Icon name="file" />
            Résumé
            <svg className="arr" aria-hidden="true">
              <use href="#up" />
            </svg>
          </a>
        </div>
      </nav>
      <Contact />
    </aside>
  );
}
