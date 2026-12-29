import { useLanguage } from "../../useLanguage";
import { useReveal } from "../../hooks/useReveal";

export function Forward() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className={`section-space pt-0 ${visible ? "is-visible" : ""}`}
    >
      <div className="container-ed">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="reveal lg:col-span-7">
            <p className="eyebrow">{t("(07) — Forward")}</p>
            <h2 className="forward-title mt-5">{t("Always")}<br />{t("Pushing")}<br />{t("Forward.")}</h2>
          </div>

          <div className="surface-panel reveal space-y-6 p-6 text-[1.0625rem] leading-[1.68] text-ink/80 sm:p-8 lg:col-span-5 lg:mt-10"
            style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
          >
            <p>
              {t("I stay in motion by staying")} <span className="text-accent">{t("curious")}</span>. {t("I keep learning — reading, shipping side projects, breaking things and rebuilding them better — because every new tool is another way to think about a problem.")}
            </p>
            <p>{t("My focus is software architecture, clean backends and the practical integration of AI. I'm drawn to systems that stay understandable as they grow, and to the moment an idea becomes something people can rely on.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
