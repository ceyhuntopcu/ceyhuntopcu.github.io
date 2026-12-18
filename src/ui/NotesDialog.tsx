import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { roles, haivision, earlierRoles, type Role, type ExperienceTab } from "../content/experience";
import { profile } from "../content/profile";
import type { Demo } from "../content/demos";
import { GuestRequests, IntegrationsHub } from "./WorkExamples";
import { Icon } from "./Icons";
import { ProfileLinks, resumeUrl } from "./ProfileLinks";

export type Note = ExperienceTab | "menu" | "setup" | "project";

function RoleStory({ role, featured = false }: { role: Role; featured?: boolean }) {
  return (
    <>
      <h3>
        {featured ? (
          <svg className="word" role="img" aria-label={role.company}>
            <use href={"#" + role.key + "-word"} />
          </svg>
        ) : (
          role.company
        )}
        <small>{role.period}</small>
      </h3>
      <span className="role">{role.role}</span>
      <p>{role.summary}</p>
      {role.stories.map(({ title, body }, i) => (
        <details key={title} name={featured ? role.key : undefined} open={featured && i === 0}>
          <summary>{title}</summary>
          <p>{body}</p>
        </details>
      ))}
    </>
  );
}

function History() {
  return (
    <>
      {roles.map((role) => (
        <RoleStory key={role.key} role={role} />
      ))}
      {earlierRoles.map((job) => (
        <article key={job.company}>
          <h3>
            {job.company} <small>{job.period}</small>
          </h3>
          <span className="role">{job.role}</span>
          {"summary" in job && <p>{job.summary}</p>}
        </article>
      ))}
      <ProfileLinks />
    </>
  );
}

function Internships() {
  return (
    <>
      <div className="broadcast signal-banner">
        <svg className="word" role="img" aria-label={haivision.company}>
          <use href="#hai-word" />
        </svg>
        <svg className="signal" aria-hidden="true">
          <use href="#wave" />
        </svg>
      </div>
      <p>I spent two internships at Haivision, working on the software behind live video.</p>
      {haivision.internships.map((job) => (
        <section key={job.title}>
          <h3>
            {job.title} <small>{job.period}</small>
          </h3>
          <p>{job.body}</p>
        </section>
      ))}
      <div className="row">
        <a href={haivision.url} target="_blank" rel="noopener">
          Haivision ↗
        </a>
        <a href={resumeUrl} target="_blank" rel="noopener">
          Résumé
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noopener">
          LinkedIn
        </a>
      </div>
    </>
  );
}

function Experience({ tab, changed }: { tab: ExperienceTab; changed: boolean }) {
  const motion = changed ? " changed" : "";
  return (
    <>
      {roles.map((role) => (
        <section
          key={role.key}
          hidden={role.key !== tab}
          className={"role-page" + motion}
          aria-label={role.company}
        >
          <div className="story-copy">
            <RoleStory role={role} featured />
            <div className="row">
              <a href={resumeUrl} target="_blank" rel="noopener">
                Résumé
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
            </div>
          </div>
          {role.key === "planned" ? <GuestRequests /> : <IntegrationsHub />}
        </section>
      ))}
      <div className={"career-notes" + motion} hidden={tab !== haivision.key}>
        <Internships />
      </div>
      <div className={"history-list" + motion} hidden={tab !== "jobs"}>
        <History />
      </div>
    </>
  );
}

const tabs = [
  ...roles.map(({ key, company }) => ({ key, label: company })),
  { key: haivision.key, label: haivision.company },
  { key: "jobs", label: "All roles" },
] as const;

interface NotesProps {
  initial: Note;
  demo: Demo;
  trying: boolean;
  onClose: () => void;
  onToggle: () => void;
}

export function NotesDialog({ initial, demo, trying, onClose, onToggle }: NotesProps) {
  const [page, navigate] = useState(initial);
  const [changed, setChanged] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const isWork = page !== "project" && page !== "setup" && page !== "menu";
  const title =
    page === "project" ? demo.name : page === "setup" ? "My setup" : page === "menu" ? profile.name : "Experience";
  useLayoutEffect(() => {
    const modal = dialog.current!;
    if (!modal.open) modal.showModal();
    close.current?.focus({ preventScroll: true });
  }, []);
  useLayoutEffect(() => {
    if (body.current) body.current.scrollTop = 0;
    if (dialog.current) dialog.current.scrollTop = 0;
  }, [page]);

  return (
    <dialog
      className={"notes-dialog" + (isWork ? " case-study" : "")}
      ref={dialog}
      aria-labelledby="note-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          event.currentTarget.close();
      }}
    >
      <div className="dialog-head">
        <h2 id="note-title">{title}</h2>
        {isWork && (
          <div
            className="job-tabs"
            role="group"
            aria-label="Experience"
            style={{ "--tab": tabs.findIndex((t) => t.key === page), "--tabs": tabs.length } as CSSProperties}
          >
            {tabs.map(({ key, label }) => (
              <button
                key={key}
                aria-pressed={page === key}
                onClick={() => {
                  if (key !== page) {
                    setChanged(true);
                    navigate(key);
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        <button className="close-notes" aria-label="Close" ref={close} onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
      </div>
      <div className="notes" ref={body}>
        {isWork && <Experience tab={page} changed={changed} />}
        {page === "project" && (
          <>
            {demo.story.map((item, i) =>
              item.heading ? <h3 key={i}>{item.heading}</h3> : <p key={i}>{item.paragraph}</p>,
            )}
            <div className="row">
              <a href={demo.url} target="_blank" rel="noopener">
                Source on GitHub
              </a>
              <button
                onClick={() => {
                  dialog.current?.close();
                  onToggle();
                }}
              >
                {trying ? "Watch demo" : "Try it yourself"}
              </button>
            </div>
          </>
        )}
        {page === "setup" && (
          <>
            <p>After setting up one too many Macs by hand, I put my whole environment in one repo.</p>
            <h3>From a fresh machine</h3>
            <p>
              GNU Stow links each config file into place. I use zsh with a Starship prompt, Ghostty for my terminal
              and Zed for editing. The same repo holds my Git aliases and coding-agent setup.
            </p>
            <div className="row">
              <a href={profile.links.github + "/dotfiles"} target="_blank" rel="noopener">
                Browse my dotfiles
              </a>
            </div>
          </>
        )}
        {page === "menu" && (
          <>
            <p>
              It’s pronounced “{profile.pronunciation}.” I’m a software engineer based in Montréal. Outside of
              work, I’m usually playing basketball, gaming, or working on a side project.
            </p>
            <div className="row">
              <button
                onClick={() => {
                  navigate("setup");
                  close.current?.focus();
                }}
              >
                My setup
              </button>
            </div>
            <ProfileLinks />
          </>
        )}
      </div>
    </dialog>
  );
}
