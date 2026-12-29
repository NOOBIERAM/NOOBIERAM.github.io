import { ArrowUpRight, ArrowRight } from "lucide-react";
import { featuredProjects } from "../../data/featuredProjects";
import { useReveal } from "../../hooks/useReveal";
import { useLanguage } from "../../useLanguage";
import type { ProjectItem } from "../../types";

export function ProjectWindow({ project, showStack = false }: { project: ProjectItem; index: number; showStack?: boolean }) {
  const { t } = useLanguage();
  return (
    <article className="project-entry">
      <div className="project-window">
      <div className="project-window-image">
        <img src={project.image} alt={`${project.title} — ${t("Project")}`} width={1200} height={750} loading="lazy" decoding="async" />
      </div>
      </div>
      <div className="project-window-body">
        <p className="eyebrow">{t(project.contribution)}</p>
        <h3>{t(project.title)}</h3>
        <p className="project-window-description">{t(project.description)}</p>
        {showStack && <div className="project-window-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>}
        <div className="project-window-links">
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{t("Live demo")} <ArrowUpRight size={15} /></a>}
          {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal();
  return (
    <section id="work" ref={ref as React.RefObject<HTMLElement>} className={`section-space ${visible ? "is-visible" : ""}`}>
      <div className="container-ed">
        <div className="exhibit-heading reveal">
          <div>
            <p className="eyebrow">(03) — {t("Project collection")}</p>
            <h2 className="section-title">{t("Projects")}<span aria-hidden="true">.</span></h2>
          </div>
        </div>
        <div className="project-windows reveal">
          {featuredProjects.slice(0, 2).map((project, index) => <ProjectWindow key={project.id} project={project} index={index} />)}
        </div>
        <div className="all-projects-action reveal">
          <a href="#realisations" className="primary-action">{t("View all projects")} <ArrowRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}
