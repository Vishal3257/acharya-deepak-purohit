import Link from "next/link";
import { Flame, Sparkles, ShieldCheck, Flower2, Sun } from "lucide-react";
import { CATEGORY_ITEMS } from "@/data/siteData";

function renderCategoryIcon(iconKey) {
  switch (iconKey) {
    case "flame":
      return <Flame className="w-7 h-7 sm:w-8 sm:h-8 text-saffron-dark" />;
    case "chili":
      return <Flame className="w-7 h-7 sm:w-8 sm:h-8 text-maroon" />;
    case "kalash":
      return <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-saffron-dark" />;
    case "devi":
      return <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 text-maroon" />;
    default:
      return <Flower2 className="w-7 h-7 sm:w-8 sm:h-8 text-saffron-dark" />;
  }
}

export default function CategoryStrip() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-4 sm:-mt-6 relative z-10">
      <div className="rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 shadow-lg p-3 sm:p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CATEGORY_ITEMS.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group flex flex-col items-center justify-center text-center p-3 rounded-xl bg-cream/90 hover:bg-white border border-saffron/50 hover:border-maroon transition shadow-2xs"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-100 border border-saffron/60 flex items-center justify-center mb-2 group-hover:scale-105 transition">
                {renderCategoryIcon(cat.icon)}
              </div>
              <span className="whitespace-pre-line font-bold text-xs sm:text-sm text-maroon-dark leading-snug">
                {cat.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}