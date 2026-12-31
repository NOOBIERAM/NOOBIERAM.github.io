import { ArrowLeft } from "lucide-react";
import { featuredProjects } from "../../data/featuredProjects";
import { projects } from "../../data/projects";
import { useLanguage } from "../../useLanguage";
import { ProjectWindow } from "./Projects";

const allProjects = [...featuredProjects, ...projects.filter((project) => !featuredProjects.some((item) => item.id === project.id))];

export function AllProjects() {
  const { t } = useLanguage();
  return (
    <section className="section-space">
      <div className="container-ed">
        <a href="#work" className="all-projects-back"><ArrowLeft size={16} /> {t("Back to projects")}</a>
        <div className="exhibit-heading mt-8">
          <div>
            <p className="eyebrow">{t("Portfolio")}</p>
            <h1 className="section-title">{t("All projects")}<span aria-hidden="true">.</span></h1>
          </div>
          <span className="showcase-count">{String(allProjects.length).padStart(2, "0")} ↗</span>
        </div>
        <ul className="project-domains" aria-label={t("Project disciplines")}>
          {["Backend", "Frontend", "System Design", "Software Architecture", "AI"].map((domain) => (
            <li key={domain}>{t(domain)}</li>
          ))}
        </ul>
        <div className="project-windows">
          {allProjects.map((project, index) => <ProjectWindow key={project.id} project={project} index={index} showStack />)}
        </div>
      </div>
    </section>
  );
}
