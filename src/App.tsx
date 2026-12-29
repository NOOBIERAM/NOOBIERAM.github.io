import { useGsapMotion } from "./hooks/useGsapMotion";
import { CustomCursor } from "./components/ui/CustomCursor";
import { useEffect, useState } from "react";
import { LanguageProvider } from "./Language";
import { Header } from "./components/layout/Header";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Manifesto } from "./components/sections/Manifesto";
import { Forward } from "./components/sections/Forward";
import { Background } from "./components/sections/Background";
import { Projects } from "./components/sections/Projects";
import { AllProjects } from "./components/sections/AllProjects";
import { Contact } from "./components/sections/Contact";

export default function App() {
  const [allProjects, setAllProjects] = useState(() => window.location.hash === "#realisations");
  useGsapMotion(allProjects);

  useEffect(() => {
    const updatePage = () => {
      const isAllProjects = window.location.hash === "#realisations";
      setAllProjects(isAllProjects);
      if (isAllProjects) window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  useEffect(() => {
    if (!allProjects && window.location.hash) {
      const frame = requestAnimationFrame(() => {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [allProjects]);

  return (
    <LanguageProvider>
      <CustomCursor />
      <Header />
      <main>
        {allProjects ? <AllProjects /> : (
          <>
            <Hero />
            <About />
            <Projects />
            <Background />
            <Manifesto />
            <Forward />
          </>
        )}
      </main>
      <Contact />
    </LanguageProvider>
  );
}
