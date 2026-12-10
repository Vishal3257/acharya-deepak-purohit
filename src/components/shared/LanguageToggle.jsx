"use client";

import { useEffect, useState } from "react";
import { Languages } from "lucide-react";

export default function LanguageToggle() {
  const [lang, setLang] = useState("hi");

  useEffect(() => {
    // Check existing Google Translate cookie
    const match = document.cookie.match(/googtrans=\/hi\/([a-z]{2})/);
    if (match && match[1] === "en") {
      setLang("en");
    }

    // Load Google Translate script silently once
    if (!document.getElementById("google-translate-script")) {
      window.googleTranslateElementInit = () => {
        if (window.google?.translate?.TranslateElement) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: "hi",
              includedLanguages: "hi,en",
              autoDisplay: false,
            },
            "google_translate_hidden"
          );
        }
      };

      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const toggleLanguage = () => {
    const nextLang = lang === "hi" ? "en" : "hi";
    setLang(nextLang);

    const cookieVal = nextLang === "en" ? "/hi/en" : "/hi/hi";
    document.cookie = `googtrans=${cookieVal}; path=/`;
    document.cookie = `googtrans=${cookieVal}; path=/; domain=${window.location.hostname}`;

    const combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = nextLang;
      combo.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  };

  return (
    <>
      <div id="google_translate_hidden" className="hidden" />
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label="Translate Hindi to English"
        title={lang === "hi" ? "Translate to English" : "हिन्दी में देखें"}
        className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 hover:bg-amber-200 text-maroon-dark border border-saffron font-extrabold text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 shadow-2xs transition cursor-pointer shrink-0"
      >
        <Languages className="w-3.5 h-3.5 text-saffron-dark shrink-0" />
        <span>{lang === "hi" ? "EN" : "हिन्दी"}</span>
      </button>
    </>
  );
}