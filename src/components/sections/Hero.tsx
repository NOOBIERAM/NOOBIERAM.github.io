import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

const COLUMNS = [
  {
    label: "Introduction",
    text: "Rotsiniaina Ramanantsoa is a software engineer passionate about building useful and reliable digital products.",
  },
  {
    label: "How I work",
    text: "I focus on understanding problems, designing clear solutions and building maintainable applications.",
  },
  {
    label: "What I care about",
    text: "Software quality, thoughtful architecture, performance and the integration of AI into modern development.",
  },
];

export function Hero() {
  return (
    <section id="accueil" className="relative pt-10 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
      <div className="container-ed">
        <div
          className="hero-rise flex flex-wrap items-center justify-between gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted"
          style={delay(0)}
        >
          <span>Software Engineer</span>
          <span>Fianarantsoa, Madagascar — Remote</span>
        </div>

        <h1 className="hero-title mt-10 sm:mt-14 lg:mt-20">
          <span className="hero-rise block" style={delay(80)}>
            Turning Hard
          </span>
          <span className="hero-rise block" style={delay(160)}>
            Problems Into
          </span>
          <span className="hero-rise block" style={delay(240)}>
            Simple Software<span className="text-accent">.</span>
          </span>
        </h1>

        <div className="mt-12 grid gap-8 border-t border-line pt-8 sm:mt-16 md:grid-cols-3 lg:mt-24 lg:gap-14 lg:pt-10">
          {COLUMNS.map((column, index) => (
            <div key={column.label} className="hero-rise" style={delay(360 + index * 90)}>
              <h2 className="eyebrow">{column.label}</h2>
              <p className="mt-3 max-w-[19rem] text-[0.9375rem] leading-[1.6] text-ink/85">
                {column.text}
              </p>
            </div>
          ))}
        </div>

        <div
          className="hero-rise mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-16"
          style={delay(640)}
        >
          <a
            href={profile.cv}
            download
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[0.8125rem] font-medium text-white transition-colors hover:bg-ink"
          >
            <ArrowDown size={15} aria-hidden="true" />
            Download CV
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 text-[0.8125rem] font-medium text-ink transition-colors hover:text-accent"
          >
            {profile.email}
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
          <span className="inline-flex items-center gap-2 text-[0.8125rem] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Available for freelance &amp; contract work
          </span>
        </div>
      </div>
    </section>
  );
}
