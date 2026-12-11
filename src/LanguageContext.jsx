import { createContext, useContext, useEffect, useState } from "react";
import { content } from "./content";

const STORAGE_KEY = "lang";
const LanguageContext = createContext(null);

function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "tr" || saved === "en") return saved;
  } catch {
    // localStorage kapalı olabilir; tarayıcı diline göre seç
  }
  const browser = (navigator.languages?.[0] || navigator.language || "tr").toLowerCase();
  return browser.startsWith("tr") ? "tr" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // kaydedilemezse sorun değil
    }
  }, [lang, t]);

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext);
}
