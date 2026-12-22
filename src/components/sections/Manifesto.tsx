import { useReveal } from "../../hooks/useReveal";

export function Manifesto() {
  const { ref, visible } = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className={`section-space ${visible ? "is-visible" : ""}`}
    >
      <div className="container-ed">
        <div className="manifesto-panel rounded-[2rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <p className="eyebrow reveal">(04) — Manifesto</p>
          <p className="manifesto-text reveal mt-8 max-w-[1180px] text-white/90">
            I believe great software starts with understanding the problem, not choosing the
            technology. Every decision should have a purpose, every component should have a
            reason to exist, and every system should be built with its future in mind.
          </p>
          <p
            className="manifesto-text reveal mt-7 max-w-[1180px] font-semibold text-teal"
            style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
          >
            Good engineering is about making complexity feel simple.
          </p>
        </div>
      </div>
    </section>
  );
}
