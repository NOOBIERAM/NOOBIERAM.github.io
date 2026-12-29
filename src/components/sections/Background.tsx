import { useLanguage } from "../../useLanguage";
import { ExternalLink } from "lucide-react";
import { experiences } from "../../data/experiences";
import { educationData } from "../../data/education";
import { skills } from "../../data/skills";
import { certifications } from "../../data/certifications";
import { qualities } from "../../data/qualities";
import { useReveal } from "../../hooks/useReveal";

function StackList({ items }: { items: string[] }) {
  return (
    <p className="mt-3 text-[0.6875rem] leading-relaxed tracking-[0.08em] text-muted uppercase">
      {items.join(" / ")}
    </p>
  );
}

export function Background() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal();

  return (
    <section
      id="background"
      ref={ref as React.RefObject<HTMLElement>}
      className={`section-space pt-0 ${visible ? "is-visible" : ""}`}
    >
      <div className="container-ed">
        <div className="rule" />
        <div className="pt-8 sm:pt-12">
          <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">{t("(04) — Background")}</p>
              <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[0.95] tracking-[-0.05em]">{t("Experiences")}</h2>
            </div>
            <p className="background-intro">{t("A concise view of the teams, studies and tools behind the work.")}</p>
          </div>

          <div className="reveal mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="surface-panel p-6 sm:p-8 lg:col-span-8">
              <h3 className="eyebrow">{t("Experiences")}</h3>
              <div className="mt-5 border-t border-line">
                {experiences.map((exp) => (
                  <article
                    key={`${exp.company}-${exp.period}`}
                    className="grid gap-3 border-b border-line py-7 sm:grid-cols-[9rem_1fr] sm:gap-6"
                  >
                    <div>
                      <p className="text-xs font-medium tracking-[0.02em] text-muted">
                        {t(exp.period)}
                      </p>

                    </div>

                    <div>
                      <h4 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                        {exp.company}
                      </h4>
                      {exp.role && (
                        <p className="mt-0.5 text-sm text-muted">{t(exp.role)}</p>
                      )}
                      {exp.description && (
                        <p className="mt-3 max-w-[42rem] text-[0.9375rem] leading-[1.6] text-ink/75">
                          {t(exp.description)}
                        </p>
                      )}

                      {exp.projects && exp.projects.length > 0 ? (
                        <div className="mt-5 space-y-5">
                          {exp.projects.map((project) => (
                            <div key={project.title} className="border-l border-line-strong pl-4">
                              <h5 className="text-sm font-semibold text-ink">{t(project.title)}</h5>
                              {project.role && (
                                <p className="mt-0.5 text-xs text-muted">{t(project.role)}</p>
                              )}
                              <p className="mt-2 max-w-[40rem] text-sm leading-[1.6] text-ink/70">
                                {t(project.description)}
                              </p>
                              {project.site && (
                                <a
                                  href={project.site}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="project-link mt-3"
                                >{t("View project")}<ExternalLink size={12} aria-hidden="true" />
                                </a>
                              )}
                              <StackList items={project.stack} />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <StackList items={exp.stack} />
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="surface-panel p-6 sm:p-8">
                <h3 className="eyebrow">{t("Education")}</h3>
                <div className="mt-5 border-t border-line">
                  {educationData.map((ed) => (
                    <article key={`${ed.degree}-${ed.period}`} className="border-b border-line py-5">
                      <p className="text-xs font-medium text-muted">{t(ed.period)}</p>
                      <h4 className="mt-2 text-base font-semibold leading-snug tracking-[-0.02em] text-ink">
                        {t(ed.degree)}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{t(ed.school)}</p>
                      <p className="mt-1 text-sm text-muted">{t(ed.specialty)}</p>
                    </article>
                  ))}
                </div>
              </div>

              {certifications.map((cert) => (
                <div key={cert.verifyUrl} className="surface-panel p-6 sm:p-8">
                  <h3 className="eyebrow">{t("Certification")}</h3>
                  <div className="mt-5 border-t border-line pt-5">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      width={260}
                      height={180}
                      loading="lazy"
                      decoding="async"
                      className="w-full rounded-[8px] border border-line object-cover"
                    />
                    <h4 className="mt-4 text-base font-semibold tracking-[-0.02em] text-ink">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted">
                      {cert.issuer} — {cert.date}
                    </p>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link mt-4"
                    >{t("Verify certificate")}<ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </aside>
          </div>

          <div id="skills" className="toolkit-studio reveal mt-10">
            <div className="toolkit-heading">
              <p className="eyebrow">(05) — {t("Skills")}</p>
              <h3>{t("Skills")}</h3>
              <p className="skills-intro">{t("I design and build end-to-end software, from intuitive interfaces to backend services and scalable architectures.")}</p>
            </div>
            <div className="skills-layout">
              <ul className="skills-disciplines">
                {["Frontend engineering", "Backend engineering", "DevOps", "System design", "Software architecture", "AI engineering"].map((discipline, index) => (
                  <li key={discipline}><span>{String(index + 1).padStart(2, "0")}</span>{t(discipline)}</li>
                ))}
              </ul>
              <ul className="toolkit-tree">
              {skills.map((category) => (
                <li key={category.title} className="toolkit-branch">
                  <h4>{t(category.title)}</h4>
                  <ul className="toolkit-leaves">
                    {category.items.map((item) => <li key={item.name}>{t(item.name)}</li>)}
                  </ul>
                </li>
              ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">
              {qualities.map((quality, index) => (
                <span key={quality.label} className="inline-flex items-center gap-3">
                  {index > 0 && (
                    <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden="true" />
                  )}
                  {t(quality.label)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
