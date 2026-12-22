import type { CSSProperties } from "react";
import { useReveal } from "../../hooks/useReveal";
import { useParallax } from "../../hooks/useParallax";

const IMAGES = [
  {
    src: "/images/routs.webp",
    alt: "Portrait of Rotsiniaina Ramanantsoa",
    caption: "Portrait",
    className: "collage-item-1",
    speed: 0.045,
  },
  {
    src: "/images/project/eni_mail.webp",
    alt: "ENI Mail messaging platform interface preview",
    caption: "ENI Mail",
    className: "collage-item-2",
    speed: 0.07,
  },
  {
    src: "/images/project/aquasense.webp",
    alt: "Aquasense water-level monitoring project preview",
    caption: "Aquasense",
    className: "collage-item-3",
    speed: 0.04,
  },
  {
    src: "/images/project/portfolio.webp",
    alt: "Portfolio project preview",
    caption: "Portfolio",
    className: "collage-item-4",
    speed: 0.08,
  },
  {
    src: "/images/project/sudoku.webp",
    alt: "Sudoku Solver interface preview",
    caption: "Sudoku",
    className: "collage-item-5",
    speed: 0.055,
  },
  {
    src: "/images/project/kiddo.webp",
    alt: "Kiddo Kids educational app preview",
    caption: "Kiddo",
    className: "collage-item-6",
    speed: 0.065,
  },
  {
    src: "/images/project/cpm.webp",
    alt: "Critical Path Method project preview",
    caption: "CPM",
    className: "collage-item-7",
    speed: 0.05,
  },
  {
    src: "/images/project/aws.webp",
    alt: "AWS cloud infrastructure project preview",
    caption: "AWS",
    className: "collage-item-8",
    speed: 0.07,
  },
];

export function Collage() {
  const { ref, visible } = useReveal();
  const parallaxRef = useParallax<HTMLDivElement>();

  return (
    <section
      id="behind"
      ref={ref as React.RefObject<HTMLElement>}
      className={`section-space overflow-hidden pt-0 ${visible ? "is-visible" : ""}`}
    >
      <div className="container-ed">
        <div className="reveal relative z-30">
          <p className="eyebrow">(03) — Behind the Code</p>
          <h2 className="section-title mt-4 max-w-[1100px]">
            The Person
            <br />
            Behind the Work
          </h2>
        </div>

        <div
          ref={parallaxRef}
          className="collage-stage reveal relative"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
        >
          {IMAGES.map((image, index) => (
            <figure
              key={image.src}
              className={`collage-float ${image.className}`}
              data-parallax={image.speed}
              style={{ "--reveal-delay": `${120 + index * 45}ms` } as CSSProperties}
            >
              <div className="collage-card h-full w-full">
                <img
                  src={image.src}
                  alt={image.alt}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="collage-caption">{image.caption}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
