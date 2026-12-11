"use client";

import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext({
  lang: "hi",
  setLang: () => {},
  toggleLang: () => {},
  t: (hiText, enText) => hiText,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("hi");

  useEffect(() => {
    const saved = window.localStorage.getItem("site_lang");
    if (saved === "en" || saved === "hi") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = (nextLang) => {
    const normalized = nextLang === "en" ? "en" : "hi";
    setLangState(normalized);
    window.localStorage.setItem("site_lang", normalized);
    document.documentElement.lang = normalized;
  };

  const toggleLang = () => {
    setLang(lang === "hi" ? "en" : "hi");
  };

  const t = (hiText, enText) => (lang === "en" ? enText || hiText : hiText);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}