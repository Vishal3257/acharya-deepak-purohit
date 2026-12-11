"use client";

import { SITE_INFO } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "@/components/shared/LanguageToggle";

export default function TopBar() {
  const { t } = useLanguage();

  const mantraText = t(
    `${SITE_INFO.baglamukhiMantra}   ✦   ${SITE_INFO.mantra} — ${SITE_INFO.location}   ✦   `,
    `${SITE_INFO.baglamukhiMantra}   ✦   Vedic Havan & Sacred Rituals — Maa Baglamukhi Siddhapeeth, Nalkheda (M.P.)   ✦   `
  );

  return (
    <div className="bg-maroon-dark text-amber-100 border-b border-saffron/50 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-1.5 flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap">
            <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide px-4">
              {mantraText}
            </span>
            <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide px-4">
              {mantraText}
            </span>
            <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide px-4">
              {mantraText}
            </span>
            <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide px-4">
              {mantraText}
            </span>
          </div>
        </div>

        <div className="shrink-0">
          <LanguageToggle />
        </div>
      </div>
    </div>
  );
}