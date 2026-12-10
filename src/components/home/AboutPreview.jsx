import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import { ABOUT_CHECKLIST, SITE_INFO } from "@/data/siteData";

export default function AboutPreview() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <SectionTitle topTag="|| हमारे बारे में ||" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/60 p-5 sm:p-7 md:p-8 shadow-md">
        {/* Left Pandit Portrait */}
        <div className="lg:col-span-4">
          <div className="relative rounded-2xl overflow-hidden border-2 border-saffron shadow-md bg-white">
            <img
              src="/images/hero/acharya-portrait.jpg"
              alt={SITE_INFO.name}
              className="w-full h-64 sm:h-72 object-cover"
            />
            <div className="bg-maroon-dark text-white text-center py-2 px-3 text-xs sm:text-sm font-bold">
              ॐ • {SITE_INFO.name}
            </div>
          </div>
        </div>

        {/* Middle Bio & CTA */}
        <div className="lg:col-span-5 text-center lg:text-left">
          <h3 className="font-display text-2xl sm:text-3xl text-maroon-dark leading-snug">
            {SITE_INFO.name} से परिचय
          </h3>
          <p className="mt-3 text-sm sm:text-base text-stone-800 leading-relaxed">
            पिछले कई वर्षों से {SITE_INFO.name} द्वारा, वैदिक मंत्रों एवं शास्त्रों के अनुसार पूजा, हवन एवं धार्मिक अनुष्ठान करवाए जा रहे हैं। इनकी विद्वता, अनुभव और समर्पण भाव के कारण हजारों श्रद्धालुओं ने इनकी सेवाओं का लाभ उठाया है।
          </p>
          <div className="mt-5">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-maroon-dark to-maroon hover:from-maroon hover:to-maroon-light text-white font-bold px-5 py-2.5 text-sm shadow transition"
            >
              <span>और अधिक जानें →</span>
            </Link>
          </div>
        </div>

        {/* Right Checklist Card */}
        <div className="lg:col-span-3">
          <div className="rounded-xl bg-white/90 border border-saffron/70 p-4 shadow-xs">
            <ul className="space-y-2.5">
              {ABOUT_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-bold text-maroon-dark"
                >
                  <CheckCircle2 className="w-4 h-4 text-saffron-dark shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}