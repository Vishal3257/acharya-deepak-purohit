"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

function resolveText(value, t) {
  if (!value) return "";
  if (typeof value === "object" && "hi" in value) {
    return t(value.hi, value.en || value.hi);
  }
  return value;
}

export default function PageHeader({
  title,
  subtitle,
  breadcrumbLabel,
  bgImage = "/images/hero/pandit-havan-hero.jpg",
}) {
  const { t } = useLanguage();

  const resolvedTitle = resolveText(title, t);
  const resolvedSubtitle = resolveText(subtitle, t);
  const resolvedBreadcrumb = resolveText(breadcrumbLabel, t);

  return (
    <section className="relative overflow-hidden bg-stone-950 text-white border-b-2 border-saffron">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 saturate-75"
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-maroon-dark/75 to-black/80" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs text-amber-100 mb-3 bg-black/45 px-3 py-1 rounded-full border border-saffron/45">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-saffron-light">
            <Home className="w-3.5 h-3.5" />
            <span>{t("होम", "Home")}</span>
          </Link>
          {resolvedBreadcrumb && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-saffron-light" />
              <span className="font-semibold text-saffron-light">
                {resolvedBreadcrumb}
              </span>
            </>
          )}
        </div>

        <h1 className="font-display text-2xl sm:text-4xl md:text-5xl text-white drop-shadow">
          {resolvedTitle}
        </h1>

        {resolvedSubtitle && (
          <p className="mt-2.5 text-xs sm:text-sm md:text-base text-amber-100/95 max-w-2xl mx-auto leading-relaxed">
            {resolvedSubtitle}
          </p>
        )}
      </div>
    </section>
  );
}