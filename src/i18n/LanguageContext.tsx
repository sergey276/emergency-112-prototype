import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { LANGUAGES, translations, type Lang, type Translations } from "@/i18n/translations";

interface LanguageValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageValue | null>(null);

/** Initial language: `?lang=sk` in the URL, otherwise English (as in the Figma design). */
function readInitialLang(): Lang {
  const value = new URLSearchParams(window.location.search).get("lang");
  return LANGUAGES.includes(value as Lang) ? (value as Lang) : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang);

  // Screen readers need the correct document language.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
