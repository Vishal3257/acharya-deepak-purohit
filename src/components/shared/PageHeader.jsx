import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHeader({
  title,
  subtitle,
  breadcrumbLabel,
  bgImage = "/images/hero/pandit-havan-hero.jpg",
}) {
  return (
    <section className="relative overflow-hidden border-b-2 border-saffron bg-stone-900 text-white">
      {/* Clear Background Photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center opacity-75"
        style={{ backgroundImage: `url("${bgImage}")` }}
      />

      {/* Light Readability Gradient (Less Red Tint, Clearer Photo) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25"
      />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-11 sm:py-14 md:py-16 text-center">
        <h1 className="font-display text-2xl sm:text-4xl md:text-5xl text-white drop-shadow-md">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2.5 text-xs sm:text-base md:text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed drop-shadow-xs">
            {subtitle}
          </p>
        )}

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm bg-black/55 backdrop-blur-xs border border-amber-200/40 px-3.5 py-1.5 rounded-full text-amber-100"
        >
          <Link href="/" className="hover:text-saffron-light font-semibold transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-saffron-light" />
          <span className="text-saffron-light font-bold">
            {breadcrumbLabel || title}
          </span>
        </nav>
      </div>
    </section>
  );
}