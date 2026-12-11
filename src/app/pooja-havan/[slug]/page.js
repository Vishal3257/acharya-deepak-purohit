"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Flame,
  CheckCircle2,
  PhoneCall,
  ArrowLeft,
  Calendar,
  Sparkles,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import { HAVAN_PACKAGES, SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

const SLUG_EN = {
  "samanya-havan": {
    title: "Samanya Havan",
    subtitle: "Peace, Harmony & Family Prosperity",
    desc: "Traditional Vedic havan performed with pure offerings and authentic mantras for home peace, positive energy, and family well-being.",
  },
  "vishesh-havan": {
    title: "Vishesh Havan",
    subtitle: "Wishes, Graha Shanti & Growth",
    desc: "Focused Vedic ritual with sankalp, kalash pooja, and mantra chanting for business growth, planetary peace, and wish fulfillment.",
  },
  "mahavishesh-havan": {
    title: "Mahavishesh Havan (Lalita Tripurasundari)",
    subtitle: "Grand Vedic Mahayajna & Grace",
    desc: "Grand Vedic Mahayajna dedicated to Maa Lalita Tripurasundari for auspiciousness, fortune, and spiritual grace.",
  },
  "lal-mirch-havan": {
    title: "Special Red Chilli Havan (108 Herbs)",
    subtitle: "108 Rare Herbs & Obstacle Removal",
    desc: "Specialized Vedic havan performed with 108 rare herbs and traditional offerings under expert guidance in Nalkheda.",
  },
};

export default function PackageDetailPage() {
  const params = useParams();
  const { t } = useLanguage();
  const slug = String(params?.slug || "");
  const pkg = HAVAN_PACKAGES.find((item) => item.slug === slug);

  if (!pkg) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-2xl sm:text-3xl text-maroon-dark">
          {t("पैकेज नहीं मिला", "Package Not Found")}
        </h1>
        <Link
          href="/pooja-havan"
          className="inline-flex items-center gap-2 rounded-xl bg-maroon text-white font-bold px-5 py-2.5 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t("सभी हवन पैकेज पर वापस जाएं", "Back to All Packages")}</span>
        </Link>
      </div>
    );
  }

  const en = SLUG_EN[pkg.slug];
  const titleText = t(pkg.title, en?.title || pkg.title);
  const subText = t(pkg.subtitle, en?.subtitle || pkg.subtitle);
  const descText = t(pkg.description, en?.desc || pkg.description);

  return (
    <div className="overflow-x-hidden">
      <PageHeader
        title={titleText}
        subtitle={subText}
        breadcrumbLabel={titleText}
        bgImage={pkg.image}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <div>
          <Link
            href="/pooja-havan"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-maroon hover:text-saffron-dark"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t("सभी पैकेज देखें", "Back to All Packages")}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/75 p-5 sm:p-8 shadow-md">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border-2 border-saffron shadow-md bg-stone-900 aspect-4/3">
              <img
                src={pkg.image}
                alt={titleText}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-saffron/60 text-saffron-dark text-xs font-bold">
                <Flame className="w-3.5 h-3.5" />
                <span>{subText}</span>
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-maroon">
                {pkg.price}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl text-maroon-dark">
              {titleText}
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-stone-700 leading-relaxed">
              {descText}
            </p>

            {Array.isArray(pkg.highlights) && pkg.highlights.length > 0 && (
              <div className="rounded-xl bg-white/80 border border-saffron/50 p-4 space-y-2">
                <p className="font-bold text-xs sm:text-sm text-maroon-dark flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-saffron-dark" />
                  <span>{t("पैकेज में शामिल व्यवस्थाएं:", "Included in This Package:")}</span>
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-stone-800">
                  {pkg.highlights.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={getWhatsAppUrl(
                  t(
                    `नमस्ते ${SITE_INFO.name}, मुझे "${pkg.title}" (${pkg.price}) बुक करना है।`,
                    `Namaste Acharya Deepak Purohit Ji, I would like to book "${titleText}" (${pkg.price}).`
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold py-3 px-5 text-xs sm:text-sm shadow transition"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t("WhatsApp पर तुरंत बुक करें", "Book Instantly on WhatsApp")}</span>
              </a>

              <a
                href={`tel:${SITE_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold py-3 px-5 text-xs sm:text-sm shadow transition"
              >
                <PhoneCall className="w-4 h-4 text-saffron-light" />
                <span>{t("कॉल करें", "Call Now")}</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-maroon-dark border border-saffron font-bold py-3 px-4 text-xs sm:text-sm transition"
              >
                <Calendar className="w-4 h-4" />
                <span>{t("तिथि चुनें", "Select Date")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}