import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { useLanguage } from "../../useLanguage";

export function Hero() {
  const { language, t } = useLanguage();
  const [role, setRole] = useState(0);
  const roles = ["Software Engineer", "Full-stack Developer", "Agentic AI (LLM & RAG)"];
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setRole((current) => (current + 1) % 3), 3500);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <section id="accueil" className="hero-section">
      <div className="container-ed">
        <div className="editorial-hero">
          <div className="hero-meta">
            <span className="hero-kicker"><span className="status-dot" />{t("Available for freelance & contract work")}</span>
            <span className="hero-location"><MapPin size={15} aria-hidden="true" /> Madagascar</span>
          </div>
          <p className="hero-intro">
            {t("I build useful, reliable digital products from A to Z, with a focus on clear design and thoughtful engineering.")}
          </p>
          <div className="hero-cutout" aria-hidden="true">
            <img src="/images/routs.webp" alt="" width={1050} height={1243} fetchPriority="high" />
          </div>
          <h1 className="editorial-name">
            <span>Rotsiniaina</span>
            <span>Ramanantsoa</span>
          </h1>
          <div className="hero-name-mask" aria-hidden="true">
            <div className="editorial-name hero-name-outline">
              <span>Rotsiniaina</span>
              <span>Ramanantsoa</span>
            </div>
          </div>
          <div className="hero-role"><span aria-hidden="true">↗</span> {t(roles[role])}</div>
        </div>
        <div className="hero-actions editorial-actions">
          <a href={language === "en" ? "/Resume_Rotsiniaina_EN.pdf" : profile.cv} download className="primary-action"><ArrowDown size={17} aria-hidden="true" /> {t("Download Resume")}</a>
          <div className="hero-socials">
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a9 9 0 0 1-13.4 7.8L3 21l1.6-4.5A9 9 0 1 1 21 11.5Z" />
                <path d="M8.5 8.1c.5-.5 1.1-.4 1.4.2l.9 1.8c.2.4.1.7-.3 1.1l-.5.5c.7 1.4 1.8 2.5 3.3 3.2l.6-.7c.3-.4.7-.5 1.1-.3l1.8.9c.5.3.6.8.2 1.3-.7.9-1.7 1.2-2.8.9-3.5-1-6.3-3.6-7.3-6.7-.3-1 .2-1.8.6-2.2Z" transform="translate(0 -1)" />
              </svg>
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Gmail"><Mail size={19} aria-hidden="true" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} aria-hidden="true" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="discipline-band" aria-hidden="true">
        <div className="discipline-band-track">
          {["Full-stack", "Agentic AI (LLM & RAG)", "Architecture", "Software Engineering", "Full-stack", "Agentic AI (LLM & RAG)", "Architecture", "Software Engineering"].map((label, index) => (
            <span key={index}>{t(label)} <b>↗</b></span>
          ))}
        </div>
      </div>
    </section>
  );
}
