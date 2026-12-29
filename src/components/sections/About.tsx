import { useReveal } from "../../hooks/useReveal";
import { useLanguage } from "../../useLanguage";

export function About() {
  const { ref, visible } = useReveal();
  const { t } = useLanguage();
  return (
    <section id="about" ref={ref as React.RefObject<HTMLElement>} className={`section-space about-section ${visible ? "is-visible" : ""}`}>
      <div className="container-ed">
        <div className="about-flat reveal">
          <div>
            <p className="eyebrow">{t("(02) — Personal profile")}</p>
            <h2 className="section-title mt-3">{t("About")}</h2>
          </div>
          <div className="about-copy-flat">
            <p>{t("I'm Rotsiniaina Ramanantsoa — a full-stack software engineer. I like turning a rough idea into a product people can use, caring as much about architecture as about the details of the interface.")}</p>
            <p>{t("Good work is not only about what a system does, but also about how a system holds up. I believe in considered architecture, clarity and decisions that remain valuable over time.")}</p>
            <div className="about-tags">
              <span>{t("Software engineer")}</span><span>Full-Stack</span><span>{t("AI")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
