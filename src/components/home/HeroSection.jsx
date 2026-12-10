import Link from "next/link";
import { CalendarCheck, MessageCircle, Sparkles, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";

export default function HeroSection() {
  return (
    <section className="relative overflow-x-hidden bg-gradient-to-br from-[#fff9eb] via-cream to-cream-card border-b-2 border-saffron/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 border border-saffron text-maroon-dark text-[11px] sm:text-xs font-bold mb-3 max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-saffron-dark shrink-0" />
            <span className="truncate">
              {SITE_INFO.location} • शुद्ध वैदिक अनुष्ठान
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl text-maroon-dark leading-tight break-words">
            {SITE_INFO.tagline}
          </h1>

          <p className="mt-2 text-base sm:text-xl font-bold text-saffron-dark break-words">
            — {SITE_INFO.name}
          </p>

          <p className="mt-3 text-xs sm:text-base text-stone-700 leading-relaxed max-w-2xl">
            शुद्ध एवं वैदिक विधियों से सभी प्रकार के धार्मिक अनुष्ठान, सामान्य हवन, विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित), विशेष हवन एवं महाविशेष ललिता त्रिपुरसुंदरी हवन बुकिंग के लिए आज ही संपर्क करें।
          </p>

          {/* CTA Buttons - Full Width on Mobile */}
          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-maroon-dark to-maroon hover:from-maroon hover:to-maroon-light text-white font-bold px-5 py-3 text-sm shadow-md transition w-full sm:w-auto text-center"
            >
              <CalendarCheck className="w-4 h-4 text-saffron-light shrink-0" />
              <span>पूजा बुक करें →</span>
            </Link>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold px-5 py-3 text-sm shadow-md transition w-full sm:w-auto text-center"
            >
              <MessageCircle className="w-4 h-4 fill-current shrink-0" />
              <span>हमसे संपर्क करें</span>
            </a>
          </div>

          {/* Highlight Badges */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <div className="rounded-xl bg-white/90 border border-saffron/50 px-3 py-2 text-xs">
              <p className="font-extrabold text-maroon-dark">6+ वर्ष</p>
              <p className="text-stone-600 text-[11px]">वैदिक अनुभव</p>
            </div>
            <div className="rounded-xl bg-white/90 border border-saffron/50 px-3 py-2 text-xs">
              <p className="font-extrabold text-maroon-dark">108 जड़ी-बूटी</p>
              <p className="text-stone-600 text-[11px]">विशेष हवन सामग्री</p>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-xl bg-white/90 border border-saffron/50 px-3 py-2 text-xs flex items-center gap-2 sm:block">
              <ShieldCheck className="w-4 h-4 text-saffron-dark shrink-0 sm:hidden" />
              <div>
                <p className="font-extrabold text-maroon-dark">संकल्प विधि</p>
                <p className="text-stone-600 text-[11px]">शास्त्रोक्त मंत्रोच्चार</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Hero Card */}
        <div className="lg:col-span-5 min-w-0">
          <div className="relative rounded-2xl overflow-hidden border-2 border-saffron shadow-xl bg-maroon-dark">
            <img
              src="/images/hero/pandit-havan-hero.jpg"
              alt={`${SITE_INFO.name} - ${SITE_INFO.tagline}`}
              className="w-full h-56 sm:h-72 lg:h-80 object-cover opacity-90"
            />
            <div className="p-4 bg-gradient-to-t from-maroon-dark via-maroon-dark/95 to-maroon/90 text-white">
              <p className="text-xs text-saffron-light font-bold">
                {SITE_INFO.mantra}
              </p>
              <p className="text-sm sm:text-base font-bold mt-0.5 break-words">
                वैदिक हवन एवं विशेष अनुष्ठान — {SITE_INFO.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}