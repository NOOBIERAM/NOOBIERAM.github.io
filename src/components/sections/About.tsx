import { useReveal } from "../../hooks/useReveal";

export function About() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className={`section-space ${visible ? "is-visible" : ""}`}
    >
      <div className="container-ed">
        <div className="surface-panel mx-auto max-w-[760px] px-6 py-10 text-center sm:px-10 sm:py-14">
          <div className="mx-auto max-w-[560px]">
          <p className="eyebrow reveal">(02) — Who I Am</p>

          <p className="reveal mt-8 text-left text-[1.0625rem] leading-[1.65] text-ink/85 sm:text-lg">
            I&apos;m Rotsiniaina Ramanantsoa — a full-stack software engineer based in
            Fianarantsoa. I like starting from an idea that is still blurry and turning it
            into a product people can actually use, caring as much about architecture as
            about the details of the interface.
          </p>

          <p
            className="reveal mt-6 text-left text-[1.0625rem] leading-[1.65] text-ink sm:text-lg"
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            <span className="highlight-wipe">
              Good work is not only about what a system does, but also about how a system
              holds up. I believe in considered architecture, clarity and decisions that
              remain valuable over time.
            </span>
          </p>

          <div
            className="reveal mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted"
            style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
          >
            <span>Master&apos;s in Computer Science</span>
            <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden="true" />
            <span>ENI Fianarantsoa</span>
            <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden="true" />
            <span>Full-stack &amp; AI</span>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
