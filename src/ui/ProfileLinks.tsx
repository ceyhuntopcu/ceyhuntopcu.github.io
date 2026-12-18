import { useEffect, useRef, useState } from "react";
import { profile } from "../content/profile";
import { Icon } from "./Icons";
import { sayName } from "./SayMyName";

export const resumeUrl = "/Ceyhun_Topcu_Resume.pdf";
export const mailto = "mailto:" + profile.email;

export function Pronounce() {
  const [show, setShow] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  function speak() {
    setShow(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShow(false), 2200);
    sayName();
  }
  return (
    <button
      className={show ? "say show" : "say"}
      aria-label={"Hear how to say Ceyhun: " + profile.pronunciation}
      onClick={speak}
    >
      <Icon name="voice" />
      <span className="phonetic">“{profile.pronunciation}”</span>
    </button>
  );
}

export function ProfileLinks() {
  return (
    <div className="row">
      <a href={resumeUrl} target="_blank" rel="noopener">
        Résumé
      </a>
      <a href={profile.links.github} target="_blank" rel="noopener">
        GitHub
      </a>
      <a href={profile.links.linkedin} target="_blank" rel="noopener">
        LinkedIn
      </a>
      <a href={mailto}>Email</a>
    </div>
  );
}
