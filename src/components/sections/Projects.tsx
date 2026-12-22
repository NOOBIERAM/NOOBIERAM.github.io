import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { projects } from "../../data/projects";
import { useReveal } from "../../hooks/useReveal";
import type { ProjectItem } from "../../types";

function ProjectRow({ project, index }: { project: ProjectItem; index: number }) {
  const { ref, visible } = useReveal();
  const mediaFirst = index % 2 === 1;

  return (
    <article
      ref={ref as React.RefObject<HTMLElement>}
      className={`project-row grid gap-6 py-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16 ${
        visible ? "is-visible" : ""
      }`}
    >
      <div
        className={`reveal lg:col-span-7 ${mediaFirst ? "lg:order-1" : "lg:order-2"}`}
      >
        <div className="project-media aspect-[16/10]">
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div
        className={`reveal lg:col-span-5 ${mediaFirst ? "lg:order-2" : "lg:order-1"}`}
        style={{ "--reveal-delay": "100ms" } as React.CSSProperties}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="eyebrow">Project {String(index + 1).padStart(2, "0")}</span>
          <ArrowUpRight size={18} className="text-muted" aria-hidden="true" />
        </div>

        <h3 className="project-title mt-5">{project.title}</h3>
        <p className="mt-4 max-w-[31rem] text-[0.9375rem] leading-[1.65] text-ink/75">
          {project.description}
        </p>

        <div className="mt-6 border-t border-line pt-4">
          <p className="eyebrow">Contribution</p>
          <p className="mt-1.5 text-sm text-ink/85">{project.contribution}</p>
        </div>

        <p className="mt-5 text-[0.6875rem] uppercase leading-relaxed tracking-[0.09em] text-muted">
          {project.stack.join(" / ")}
        </p>

        {(project.demo || project.github) && (
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Live demo
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                GitHub
                <Github size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="work"
      ref={ref as React.RefObject<HTMLElement>}
      className={`section-space pt-0 ${visible ? "is-visible" : ""}`}
    >
      <div className="container-ed">
        <div className="reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">(06) — Selected Work</p>
            <h2 className="section-title mt-4">Selected Work.</h2>
          </div>
          <p className="max-w-[20rem] text-sm leading-relaxed text-muted">
            A selection of products, experiments and systems built along the way — from cloud
            infrastructure to embedded devices and AI tools.
          </p>
        </div>

        <div className="mt-12 border-b border-line">
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
