import { ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, MessageCircle } from "lucide-react";
import { profile } from "../../data/profile";
import { useReveal } from "../../hooks/useReveal";

const SOCIALS = [
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "WhatsApp", href: profile.whatsapp, Icon: MessageCircle },
];

export function Contact() {
  const { ref, visible } = useReveal();

  return (
    <footer
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className={`contact-footer bg-accent text-white ${visible ? "is-visible" : ""}`}
    >
      <div className="container-ed py-16 sm:py-20 lg:py-28">
        <div className="reveal flex flex-wrap items-center justify-between gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-white/85">
          <span>(08) — Contact</span>
          <span>Rotsiniaina Ramanantsoa</span>
        </div>

        <h2 className="footer-title reveal mt-10 sm:mt-14">
          Let&apos;s Create
          <br />
          Something
          <br />
          That Lasts.
        </h2>

        <div className="reveal mt-16 grid gap-10 border-t border-white/35 pt-8 sm:grid-cols-3 lg:mt-24 lg:gap-14">
          <div>
            <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/80">
              Contact me
            </h3>
            <div className="mt-4 space-y-2 text-[0.9375rem]">
              <a
                href={`mailto:${profile.email}`}
                className="inline-block underline decoration-white/45 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                {profile.email}
              </a>
              <p>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block underline decoration-white/45 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  {profile.whatsappLabel}
                </a>
              </p>
            </div>
            <a
              href={profile.cv}
              download
              className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-white transition-colors hover:text-ink"
            >
              <ArrowDown size={14} aria-hidden="true" />
              Download CV
            </a>
          </div>

          <div>
            <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/80">
              Available for
            </h3>
            <p className="mt-4 text-[0.9375rem] leading-[1.7]">
              Freelance &amp; contract work.
              <br />
              Remote, worldwide.
            </p>
          </div>

          <div>
            <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/80">
              Follow me
            </h3>
            <div className="mt-4 flex items-center gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="social-circle"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-white/85">
              Let&apos;s build something useful, together.
              <ArrowUpRight size={14} className="ml-1 inline-block" aria-hidden="true" />
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/35 pt-6 text-xs text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Rotsiniaina Ramanantsoa.</p>
          <a
            href="#accueil"
            className="inline-flex w-fit items-center gap-1.5 font-medium text-white transition-colors hover:text-ink"
          >
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
