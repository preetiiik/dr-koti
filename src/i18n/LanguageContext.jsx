import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import translations from "./translations.json";

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "hi", label: "हिन्दी" },
];
const LanguageContext = createContext(null);
const STORAGE_KEY = "koti_language";

export function translate(value, language) {
  if (typeof value !== "string" || language === "en") return value;
  const key = value.trim();
  const translated = translations[key]?.[language];
  return translated ? value.replace(key, translated) : value;
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return LANGUAGES.some(({ code }) => code === saved) ? saved : "en";
    } catch { return "en"; }
  });
  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem(STORAGE_KEY, language); } catch { /* Storage may be disabled. */ }
  }, [language]);
  const t = useCallback((value) => translate(value, language), [language]);
  const value = useMemo(() => ({ language, setLanguage, t }), [language, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
