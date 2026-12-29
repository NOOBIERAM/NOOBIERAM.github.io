import { useLanguage } from "../../useLanguage";
import { useReveal } from "../../hooks/useReveal";

export function Manifesto() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className={`section-space ${visible ? "is-visible" : ""}`}
    >
      <div className="container-ed">
        <div className="manifesto-quote">
          <p className="eyebrow reveal">{t("(06) — Manifesto")}</p>
          <p className="manifesto-text reveal mt-8 max-w-[1180px] text-ink/85">{t("I believe great software starts with understanding the problem, not choosing the technology. Every decision should have a purpose, every component should have a reason to exist, and every system should be built with its future in mind.")}</p>
          <p
            className="manifesto-text reveal mt-7 max-w-[1180px] font-semibold text-ink"
            style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
          >{t("Good engineering is about making complexity feel simple.")}</p>
        </div>
      </div>
    </section>
  );
}
