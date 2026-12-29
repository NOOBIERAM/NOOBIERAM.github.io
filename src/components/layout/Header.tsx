import { useLanguage, type Language } from "../../useLanguage";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useScrollSpy } from "../../hooks/useScrollSpy";

const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "background", label: "Background" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

const NAV_IDS = NAV.map((n) => n.id);

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy([...NAV_IDS]);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 16);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-xl"
          : "border-b border-transparent bg-bg/40 backdrop-blur-sm"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="container-ed flex h-[4.5rem] items-center justify-between">
        <a
          href="#accueil"
          className="font-display text-[1rem] font-semibold tracking-[-0.03em] text-ink transition-colors hover:text-accent"
          aria-label={t("RoutsGG — back to top")}
        >
          RoutsGG<span className="align-super text-[0.55em]">®</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label={t("Main navigation")}>
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-active={active === item.id}
              aria-current={active === item.id ? "true" : undefined}
              className="nav-link text-[0.8125rem] font-medium tracking-[-0.01em]"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div role="group" aria-label={language === "fr" ? "Langue" : "Language"} className="inline-flex items-center rounded-full border border-line p-0.5">
            {(["fr", "en"] as Language[]).map((option) => (
              <button
                key={option}
                type="button"
                lang={option}
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
                className={`cursor-pointer rounded-full px-2.5 py-1.5 text-[0.6875rem] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent ${language === option ? "bg-ink text-bg" : "text-muted hover:text-ink"}`}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            className="nav-cta hidden items-center gap-1.5 text-[0.8125rem] font-medium lg:inline-flex"
          >
            {t("Let's talk")}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={t(open ? "Close menu" : "Open menu")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-bg md:hidden">
          <nav className="container-ed flex flex-col py-5" aria-label={t("Mobile navigation")}>
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-line py-4 text-xl font-medium tracking-[-0.03em] transition-colors ${
                  active === item.id ? "text-accent" : "text-ink"
                }`}
              >
                {t(item.label)}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink"
            >
              {t("Let's talk")} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
