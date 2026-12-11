"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Sparkles,
  ShieldCheck,
  PhoneCall,
  MapPin,
  ArrowRight,
  Compass,
  BookOpen,
  Award,
  CheckCircle2,
  Images,
} from "lucide-react";
import { HAVAN_PACKAGES, SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import TestimonialsSection from "@/components/home/TestimonialsSection";

interface PackageTranslation {
  title: string;
  subtitle: string;
  desc: string;
}

const PACKAGE_EN: Record<string, PackageTranslation> = {
  "samanya-havan": {
    title: "Samanya Havan",
    subtitle: "Peace, Harmony & Family Prosperity",
    desc: "Traditional Vedic havan for home peace, positive energy, and family well-being.",
  },
  "vishesh-havan": {
    title: "Vishesh Havan",
    subtitle: "Wishes, Graha Shanti & Growth",
    desc: "Focused ritual with sankalp, kalash pooja, and Vedic mantras for specific intentions and prosperity.",
  },
  "mahavishesh-havan": {
    title: "Mahavishesh Havan (Lalita Tripurasundari)",
    subtitle: "Grand Vedic Mahayajna & Grace",
    desc: "Elaborate Vedic ritual dedicated to Maa Lalita Tripurasundari for auspiciousness and blessings.",
  },
  "lal-mirch-havan": {
    title: "Special Red Chilli Havan (108 Herbs)",
    subtitle: "108 Rare Herbs & Protection Ritual",
    desc: "Specialized Vedic havan performed with 108 herbs and traditional offerings under expert guidance.",
  },
};

const PANDIT_HIGHLIGHTS = [
  {
    hi: "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा में वैदिक हवन एवं विशेष अनुष्ठानों का अनुभव",
    en: "Experienced in Vedic havans and specialized rituals at Maa Baglamukhi Siddhapeeth, Nalkheda",
  },
  {
    hi: "संकल्प, कलश पूजन, शुद्ध समिधा व दुर्लभ जड़ी-बूटियों के साथ शास्त्रोक्त विधि",
    en: "Scriptural procedure with sankalp, kalash pooja, pure samidha, and rare herbs",
  },
  {
    hi: "श्रद्धालुओं के नाम, गोत्र व उद्देश्य के अनुसार स्पष्ट मार्गदर्शन और पारदर्शी व्यवस्था",
    en: "Clear guidance based on devotee's name, gotra, and sankalp with organized arrangements",
  },
  {
    hi: "प्रत्यक्ष उपस्थित श्रद्धालुओं के साथ-साथ दूरस्थ संकल्प अनुष्ठान की सुविधा",
    en: "Support both for devotees visiting in person and those joining via sankalp",
  },
];

const HOME_GALLERY_ITEMS = [
  {
    src: "/images/gallery/gallery-1.jpg",
    title: {
      hi: "वैदिक हवन कुंड एवं पूजन विधि",
      en: "Vedic Havan Kund & Poojan",
    },
  },
  {
    src: "/images/gallery/gallery-3.jpg",
    title: {
      hi: "प्रज्वलित हवन कुंड एवं आहुति",
      en: "Sacred Havan Fire & Aahuti",
    },
  },
  {
    src: "/images/gallery/gallery-4.jpg",
    title: {
      hi: "सामूहिक हवन एवं अनुष्ठान",
      en: "Group Havan & Ritual",
    },
  },
  {
    src: "/images/mandir/nalkheda-mandir.jpg",
    title: {
      hi: "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा",
      en: "Maa Baglamukhi Siddhapeeth",
    },
  },
];

export default function HomePage() {
  const { t } = useLanguage();
  const [heroImgError, setHeroImgError] = useState(false);
  const [panditImgError, setPanditImgError] = useState(false);

  return (
    <div className="overflow-x-hidden">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2b0907] via-[#45110d] to-[#1f0706] text-white border-b-4 border-saffron">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.18),transparent_55%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left animate-fade-up">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-saffron-light/60 text-saffron-light text-xs sm:text-sm font-bold">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>
                {t(
                  "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा (म.प्र.)",
                  "Maa Baglamukhi Siddhapeeth, Nalkheda (M.P.)"
                )}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl md:text-5xl text-white leading-tight drop-shadow">
              {t(
                "शुद्ध वैदिक मंत्रोच्चार एवं शास्त्रोक्त हवन अनुष्ठान",
                "Pure Vedic Chanting & Traditional Havan Rituals"
              )}
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-amber-100/95 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t(
                `${SITE_INFO.name} के पावन सानिध्य में सामान्य हवन, विशेष हवन, महाविशेष ललिता त्रिपुरसुंदरी हवन एवं विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित) की संपूर्ण व्यवस्था व बुकिंग।`,
                "Book Samanya Havan, Vishesh Havan, Mahavishesh Lalita Tripurasundari Havan, and Special Red Chilli Havan with 108 herbs under Acharya Deepak Purohit Ji in Nalkheda."
              )}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold px-5 py-3 text-xs sm:text-sm shadow-lg transition"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t("WhatsApp पर बुकिंग करें", "Book on WhatsApp")}</span>
              </a>

              <a
                href={`tel:${SITE_INFO.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-saffron hover:bg-saffron-light text-maroon-dark font-extrabold px-5 py-3 text-xs sm:text-sm shadow-lg transition"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>
                  {t(
                    `कॉल करें (${SITE_INFO.phoneDisplay})`,
                    `Call (${SITE_INFO.phoneDisplay})`
                  )}
                </span>
              </a>

              <Link
                href="/pooja-havan"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-amber-200/45 font-bold px-5 py-3 text-xs sm:text-sm transition"
              >
                <span>{t("सभी हवन पैकेज", "All Havan Packages")}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-5 animate-fade-up-delay-1">
            <div className="rounded-2xl overflow-hidden bg-cream text-stone-900 border-2 border-saffron-light shadow-2xl">
              <div className="relative h-56 sm:h-64 bg-stone-900 overflow-hidden">
                {!heroImgError ? (
                  <img
                    src="/images/hero/pandit-havan-hero.jpg"
                    alt={t(
                      "वैदिक हवन अनुष्ठान — नलखेड़ा",
                      "Vedic Havan Ritual — Nalkheda"
                    )}
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-maroon-dark text-saffron-light font-display text-3xl">
                    ॐ श्री बगलामुख्यै नमः
                  </div>
                )}
              </div>

              <div className="p-4 sm:p-5 bg-gradient-to-b from-[#fffdf7] to-cream-card space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-maroon-dark">
                    <Flame className="w-4 h-4 text-saffron-dark shrink-0" />
                    <span>{t(SITE_INFO.name, "Acharya Deepak Purohit Ji")}</span>
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-saffron-dark border border-saffron/50">
                    {t("शास्त्रोक्त विधि", "Vedic Tradition")}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {t(
                    "संकल्प, कलश पूजन, वैदिक मंत्रोच्चार एवं शुद्ध हवन सामग्री के साथ व्यवस्थित अनुष्ठान।",
                    "Organized Vedic rituals with sankalp, kalash pooja, authentic mantras, and pure havan samagri."
                  )}
                </p>

                <div className="pt-2 border-t border-saffron/35 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-stone-600">
                    <MapPin className="w-3.5 h-3.5 text-maroon shrink-0" />
                    <span>{t("नलखेड़ा, म.प्र.", "Nalkheda, M.P.")}</span>
                  </span>
                  <Link
                    href="/mandir"
                    className="font-bold text-maroon hover:text-saffron-dark inline-flex items-center gap-1"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>{t("मंदिर दर्शन", "Mandir Guide")}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Acharya / Pandit Ji Dedicated Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden border-2 border-saffron shadow bg-stone-900 aspect-4/3">
              {!panditImgError ? (
                <img
                  src="/images/hero/acharya-portrait.jpg"
                  alt={t(SITE_INFO.name, "Acharya Deepak Purohit Ji")}
                  onError={() => setPanditImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-maroon-dark text-saffron-light font-display text-2xl">
                  {t(SITE_INFO.name, "Acharya Deepak Purohit Ji")}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-saffron/55 text-saffron-dark text-xs font-bold">
              <Award className="w-3.5 h-3.5" />
              <span>
                {t(
                  "|| आचार्य परिचय एवं अनुष्ठान सेवा ||",
                  "|| Acharya Profile & Ritual Guidance ||"
                )}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl text-maroon-dark">
              {t(
                `${SITE_INFO.name} — वैदिक हवन एवं अनुष्ठान मार्गदर्शक`,
                "Acharya Deepak Purohit Ji — Vedic Havan & Ritual Guide"
              )}
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-stone-700 leading-relaxed">
              {t(
                "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा में आचार्य दीपक पुरोहित जी के निर्देशन में प्रत्येक हवन व पूजन कार्य वैदिक मर्यादा, शुद्ध मंत्रोच्चार और पूर्ण पवित्रता के साथ संपन्न कराया जाता है। भक्तों को संकल्प से लेकर पूर्णाहुति तक हर चरण की सरल और स्पष्ट जानकारी दी जाती है।",
                "Under the guidance of Acharya Deepak Purohit Ji at Maa Baglamukhi Siddhapeeth in Nalkheda, every havan and pooja is performed with Vedic discipline, pure mantra chanting, and complete sanctity, guiding devotees clearly from sankalp to purnahuti."
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-stone-800">
              {PANDIT_HIGHLIGHTS.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{t(item.hi, item.en)}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold px-4 py-2.5 text-xs sm:text-sm transition"
              >
                <BookOpen className="w-4 h-4 text-saffron-light" />
                <span>{t("आचार्य जी के बारे में पढ़ें", "About Acharya Ji")}</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-maroon-dark border border-saffron font-bold px-4 py-2.5 text-xs sm:text-sm transition"
              >
                <span>{t("संकल्प हेतु संपर्क करें →", "Contact for Sankalp →")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Havan Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-7">
        <div className="text-center space-y-2 animate-fade-up">
          <p className="text-xs sm:text-sm font-bold text-saffron-dark tracking-wider">
            {t("|| प्रमुख हवन सेवाएं ||", "|| Featured Havan Services ||")}
          </p>
          <h2 className="font-display text-2xl sm:text-4xl text-maroon-dark">
            {t("हवन एवं अनुष्ठान पैकेज", "Havan & Ritual Packages")}
          </h2>
          <p className="text-xs sm:text-sm text-stone-700 max-w-2xl mx-auto">
            {t(
              "अपनी आवश्यकता और संकल्प के अनुसार उपयुक्त वैदिक हवन पैकेज चुनें",
              "Choose the Vedic havan package that matches your sankalp and requirements"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {HAVAN_PACKAGES.map((pkg) => {
            const slugKey = String(pkg.slug);
            const en = PACKAGE_EN[slugKey];
            return (
              <div
                key={pkg.id}
                className="card-lift rounded-2xl overflow-hidden bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="h-40 bg-stone-900 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={t(pkg.title, en?.title || pkg.title)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 sm:p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base sm:text-lg font-extrabold text-maroon">
                        {pkg.price}
                      </span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-saffron-dark border border-saffron/45">
                        {t("वैदिक हवन", "Vedic Havan")}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm sm:text-base text-maroon-dark">
                      {t(pkg.title, en?.title || pkg.title)}
                    </h3>
                    <p className="text-[11px] font-semibold text-saffron-dark">
                      {t(pkg.subtitle, en?.subtitle || pkg.subtitle)}
                    </p>
                    <p className="text-xs text-stone-700 leading-relaxed pt-1">
                      {t(pkg.description, en?.desc || pkg.description)}
                    </p>
                  </div>
                </div>

                <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 flex items-center gap-2">
                  <Link
                    href={`/pooja-havan/${pkg.slug}`}
                    className="flex-1 text-center rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold py-2 px-3 text-xs transition"
                  >
                    {t("विवरण देखें", "View Details")}
                  </Link>
                  <a
                    href={getWhatsAppUrl(
                      t(
                        `नमस्ते ${SITE_INFO.name}, मुझे "${pkg.title}" (${pkg.price}) के बारे में जानकारी और बुकिंग करनी है।`,
                        `Hello Acharya Deepak Purohit Ji, I would like details and booking for "${en?.title || pkg.title}" (${pkg.price}).`
                      )
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Booking"
                    className="inline-flex items-center justify-center rounded-xl bg-whatsapp text-white p-2 shadow transition"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <Link
            href="/pooja-havan"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-maroon-dark border border-saffron font-extrabold px-6 py-3 text-xs sm:text-sm transition"
          >
            <ShieldCheck className="w-4 h-4 text-maroon" />
            <span>
              {t(
                "सभी पूजा एवं हवन पैकेज तुलना सहित देखें",
                "Compare All Pooja & Havan Packages"
              )}
            </span>
          </Link>
        </div>
      </section>

      {/* 4. Gallery Glimpses Section on Home */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-7">
        <div className="text-center space-y-2">
          <p className="text-xs sm:text-sm font-bold text-saffron-dark tracking-wider">
            {t("|| पावन अनुष्ठान झलकियां ||", "|| Sacred Ritual Glimpses ||")}
          </p>
          <h2 className="font-display text-2xl sm:text-4xl text-maroon-dark">
            {t("हवन एवं मंदिर दर्शन गैलरी", "Havan & Mandir Glimpses")}
          </h2>
          <p className="text-xs sm:text-sm text-stone-700 max-w-2xl mx-auto">
            {t(
              "नलखेड़ा सिद्धपीठ में संपन्न होने वाले हवन एवं पूजन क्षणों की झलकियां",
              "Glimpses of Vedic havans and sacred moments at Nalkheda Siddhapeeth"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOME_GALLERY_ITEMS.map((item, idx) => (
            <Link
              key={idx}
              href="/gallery"
              className="card-lift group rounded-2xl overflow-hidden bg-white border-2 border-saffron/70 shadow-sm flex flex-col"
            >
              <div className="h-44 bg-stone-900 overflow-hidden">
                <img
                  src={item.src}
                  alt={t(item.title.hi, item.title.en)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5 bg-gradient-to-b from-[#fffdf7] to-cream-card flex-1 flex items-center justify-between gap-2">
                <span className="font-bold text-xs sm:text-sm text-maroon-dark">
                  {t(item.title.hi, item.title.en)}
                </span>
                <ArrowRight className="w-4 h-4 text-saffron-dark shrink-0" />
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center pt-1">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold px-6 py-3 text-xs sm:text-sm shadow transition"
          >
            <Images className="w-4 h-4 text-saffron-light" />
            <span>{t("संपूर्ण गैलरी एवं वीडियो देखें →", "View Full Gallery & Videos →")}</span>
          </Link>
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <TestimonialsSection />
    </div>
  );
}