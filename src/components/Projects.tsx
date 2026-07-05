import { projects } from "../content/projects";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" label="projects">
      <ol className="space-y-11">
        {projects.map((project, i) => (
          <li key={project.name}>
            <Reveal delay={i * 0.06}>
              <h3 className="flex items-baseline gap-4 text-xl">
                <span
                  aria-hidden
                  className="font-mono text-[11px] text-faint"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="u-link font-medium hover:text-accent"
                  >
                    {project.name}
                  </a>
                ) : (
                  <span className="font-medium">{project.name}</span>
                )}
              </h3>
              <p className="mt-2 max-w-[32rem] leading-relaxed text-muted">
                {project.description}
              </p>
              <p className="mt-3 font-mono text-xs text-faint">
                {project.tech}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
