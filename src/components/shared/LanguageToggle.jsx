"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={lang === "hi" ? "Switch to English" : "हिन्दी में बदलें"}
      title={lang === "hi" ? "Switch to English" : "हिन्दी में बदलें"}
      className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 hover:bg-amber-200 active:scale-95 text-maroon-dark border border-saffron font-extrabold text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 shadow-2xs transition cursor-pointer shrink-0"
    >
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-maroon text-saffron-light text-[10px] font-extrabold leading-none">
        {lang === "hi" ? "A" : "अ"}
      </span>
      <span>{lang === "hi" ? "EN" : "हिन्दी"}</span>
    </button>
  );
}