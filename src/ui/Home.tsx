import { useEffect, useState, type PointerEvent } from "react";
import { demos } from "../content/demos";
import { roles, type Role } from "../content/experience";
import { profile } from "../content/profile";
import { Icon } from "./Icons";
import { reducedMotion } from "./motion";
import { mailto, Pronounce, resumeUrl } from "./ProfileLinks";

const cityTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Toronto",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
});

function MontrealClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const [hour, minute, second, period] = cityTime.format(now).split(/[:\s]+/);
  return (
    <div className="city">
      <svg className="dial" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="#f5f5f4" stroke="#d9d9d7" strokeWidth="1" />
        <circle cx="16" cy="16" r="12.7" stroke="#989996" strokeDasharray=".8 5.85" strokeWidth="1.1" />
        <path
          d="M16 16V9.3"
          strokeWidth="2.2"
          style={{ transform: `rotate(${30 * Number(hour) + 0.5 * Number(minute)}deg)` }}
        />
        <path d="M16 16V5.4" style={{ transform: `rotate(${6 * Number(minute) + Number(second) / 10}deg)` }} />
        <path
          d="M16 19V5"
          stroke="#de4e22"
          strokeWidth="1"
          style={{ transform: `rotate(${Number(second) * 6}deg)` }}
        />
        <circle cx="16" cy="16" r="1.3" fill="#de4e22" stroke="none" />
      </svg>
      Montréal{" "}
      <time>
        {hour}:{minute} {period}
      </time>
    </div>
  );
}

type OpenRole = (key: Role["key"]) => void;
function WorkPass({ role, open }: { role: Role; open: OpenRole }) {
  const planned = role.key === "planned";
  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    const card = event.currentTarget,
      rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    card.style.setProperty("--light", x * 100 + "%");
    card.style.setProperty("--tilt", (x - 0.5) * 8 + "deg");
  }
  return (
    <button
      className={"pass " + (planned ? "night" : "day")}
      onPointerMove={tilt}
      aria-haspopup="dialog"
      onClick={() => open(role.key)}
    >
      {planned ? (
        <span className="cloudbank" aria-hidden="true" />
      ) : (
        ["large", "small", "tiny"].map((size) => (
          <svg key={size} className={"cube " + size} aria-hidden="true">
            <use href="#cube" />
          </svg>
        ))
      )}
      <svg className="word" role="img" aria-label={role.company}>
        <use href={"#" + role.key + "-word"} />
      </svg>
      <span className="pass-role">{role.role}</span>
      <span className="tenure">{role.period}</span>
      <span className="open-mark">
        <Icon name="go-work" />
      </span>
    </button>
  );
}

function Reel({ index }: { index: number }) {
  const project = demos[index];
  const [hovered, setHovered] = useState(false);
  return (
    <a
      className={hovered ? "reel previewing" : "reel"}
      data-reel={index}
      href={"#projects/" + project.slug}
      aria-label={"Watch " + project.name}
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse" && !reducedMotion())}
      onPointerLeave={() => setHovered(false)}
    >
      <span className={"print w" + index}>
        <span className="shot">
          <img src={project.cover} alt="" />
          {hovered && (
            <video
              src={project.video}
              muted
              playsInline
              autoPlay
              loop
              aria-hidden="true"
              onPlaying={(e) => e.currentTarget.classList.add("ready")}
            />
          )}
        </span>
        <span className="legend">
          <Icon name="play" />
          {project.name}
        </span>
      </span>
    </a>
  );
}

export function Home({ open, showProjects }: { open: OpenRole; showProjects: boolean }) {
  const [sideProjects, setSideProjects] = useState(showProjects);
  return (
    <section className="home" aria-labelledby="hello">
      <nav className="topline" aria-label="About Ceyhun">
        <MontrealClock />
        <div className="row">
          <a href={resumeUrl} target="_blank" rel="noopener">
            Résumé <Icon name="up" />
          </a>
          <a href={mailto} aria-label="Email me">
            <Icon name="mail" />
            <span>Email me</span>
          </a>
        </div>
      </nav>
      <div className="welcome">
        <div className="face">
          <img src="/portfolio/portrait.webp" width="96" height="96" alt="A pencil portrait of Ceyhun" />
          <svg viewBox="0 0 33 34" aria-hidden="true">
            <path d="M4 16Q4 10 7 3M13 20Q19 11 24 9M19 29Q25 26 31 26" />
          </svg>
        </div>
        <h1 id="hello" tabIndex={-1}>
          Hey, I’m {profile.name}.<Pronounce />
        </h1>
        <p className="intro-copy">
          {"I’m a software engineer "}
          <span>
            at{" "}
            <a href={profile.intro.current.url} target="_blank" rel="noopener">
              {profile.intro.current.name}
            </a>
            .
          </span>
          {
            " I work on everything from venue search to the AI assistant that helps teams plan events. Before that, I was a full-stack developer "
          }
          <span>
            at{" "}
            <a href={profile.intro.previous.url} target="_blank" rel="noopener">
              {profile.intro.previous.name}
            </a>
            ,
          </span>
          {" working on the platform for building and deploying AI agents."}
        </p>
        <p className="intro-copy">
          Outside of work, I’m usually playing basketball, gaming, or tinkering with a side project.
        </p>
        {sideProjects ? (
          <div className="reels" role="group" aria-label="Choose a project">
            {[1, 0, 2].map((i) => (
              <Reel key={i} index={i} />
            ))}
          </div>
        ) : (
          <div className="passes" aria-label="Work experience" role="group">
            {roles.map((role) => (
              <WorkPass key={role.key} role={role} open={open} />
            ))}
          </div>
        )}
        <div className="deck-actions">
          {sideProjects ? (
            <a className="explore" href="#projects/art-library">
              Explore projects <Icon name="go-work" />
            </a>
          ) : (
            <button className="explore" onClick={() => open("planned")}>
              Explore experience <Icon name="go-work" />
            </button>
          )}
          <button className="swap-deck" onClick={() => setSideProjects(!sideProjects)}>
            <span className="deck-mini" key={String(sideProjects)} aria-hidden="true">
              {(sideProjects ? ["night", "day"] : ["w1", "w0", "w2"]).map((c) => (
                <span key={c} className={c} />
              ))}
            </span>
            <span className="deck-label">{sideProjects ? "Experience" : "Side projects"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
