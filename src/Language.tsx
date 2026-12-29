import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "./useLanguage";
import { french } from "./data/french";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem("portfolio-language") === "en" ? "en" : "fr";
    } catch {
      return "fr";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem("portfolio-language", language);
    } catch {
      // The selector still works when storage is unavailable.
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage,
      t: (text) => language === "fr" ? (french[text] ?? text) : text,
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

