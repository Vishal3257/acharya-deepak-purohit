"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  CheckCircle2,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  Clock,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionTitle from "@/components/shared/SectionTitle";
import { HAVAN_PACKAGES, SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

const PACKAGE_TRANSLATIONS = {
  "samanya-havan": {
    title: "Samanya Havan",
    subtitle: "Peace, Harmony & Family Prosperity",
    duration: "Approx. 1.5 – 2 Hours",
    samagri: "Pure Havan Samagri, Ghee, Samidha & Kalash Poojan",
    bestFor: "Home peace, positive energy & family well-being",
    desc: "Traditional Vedic havan conducted with pure offerings and authentic mantras for domestic harmony and prosperity.",
  },
  "vishesh-havan": {
    title: "Vishesh Havan",
    subtitle: "Wishes, Graha Shanti & Growth",
    duration: "Approx. 2 – 2.5 Hours",
    samagri: "Special Herbs, Kalash Sthapana, Pure Ghee & Panchopchar Pooja",
    bestFor: "Career/business growth, planetary peace & wish fulfillment",
    desc: "Focused Vedic ritual with personalized sankalp, kalash pooja, and mantra chanting for growth and peace.",
  },
  "mahavishesh-havan": {
    title: "Mahavishesh Havan (Lalita Tripurasundari)",
    subtitle: "Grand Vedic Mahayajna & Grace",
    duration: "Approx. 3 – 4 Hours",
    samagri: "Elaborate Shodashopchar Poojan, 16-Dravya Samagri & Learned Priests",
    bestFor: "Grand family welfare, auspiciousness & divine grace",
    desc: "Grand Vedic Mahayajna dedicated to Maa Lalita Tripurasundari for auspiciousness, fortune, and spiritual upliftment.",
  },
  "lal-mirch-havan": {
    title: "Special Red Chilli Havan (108 Herbs)",
    subtitle: "108 Rare Herbs & Obstacle Removal",
    duration: "Approx. 2.5 – 3.5 Hours",
    samagri: "108 Rare Herbs, Special Red Chilli Offerings & Siddha Samagri",
    bestFor: "Obstacle removal, protection & relief from disputes",
    desc: "Specialized Vedic havan performed with 108 rare herbs and traditional offerings under expert guidance in Nalkheda.",
  },
};

const EXTRA_SERVICES = [
  {
    title: { hi: "माँ बगलामुखी जप एवं पाठ अनुष्ठान", en: "Maa Baglamukhi Mantra Japa & Path" },
    desc: {
      hi: "सवा लाख या निर्धारित संख्या में वैदिक मंत्र जप, कवच एवं स्तोत्र पाठ।",
      en: "Sava Lakh or customized count Vedic mantra japa along with Kavach and Stotra recitation.",
    },
  },
  {
    title: { hi: "नवग्रह शांति एवं कालसर्प दोष निवारण", en: "Navagraha Shanti & Dosha Nivaran" },
    desc: {
      hi: "कुंडली के ग्रह दोषों की शांति हेतु शास्त्रोक्त पूजन एवं हवन।",
      en: "Scriptural pooja and havan for pacifying planetary doshas in the horoscope.",
    },
  },
  {
    title: { hi: "गृह प्रवेश, वास्तु शांति एवं व्यापार वृद्धि पूजन", en: "Griha Pravesh, Vastu Shanti & Business Pooja" },
    desc: {
      hi: "नवीन भवन, प्रतिष्ठान या व्यापार शुभारंभ के लिए शुभ मुहूर्त में वैदिक पूजन।",
      en: "Auspicious Vedic pooja for new home, office, or business inauguration.",
    },
  },
];

export default function PoojaHavanPage() {
  const { t } = useLanguage();
  const [selectedSlug, setSelectedSlug] = useState("all");

  const visiblePackages =
    selectedSlug === "all"
      ? HAVAN_PACKAGES
      : HAVAN_PACKAGES.filter((pkg) => pkg.slug === selectedSlug);

  return (
    <div className="overflow-x-hidden">
      <PageHeader
        title={{
          hi: "पूजा एवं वैदिक हवन पैकेज",
          en: "Pooja & Vedic Havan Packages",
        }}
        subtitle={{
          hi: "सामान्य हवन, विशेष हवन, महाविशेष हवन एवं विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित) का संपूर्ण विवरण",
          en: "Complete details of Samanya Havan, Vishesh Havan, Mahavishesh Havan, and Special Red Chilli Havan (108 Herbs)",
        }}
        breadcrumbLabel={{ hi: "पूजा एवं हवन", en: "Pooja & Havan" }}
        bgImage="/images/gallery/gallery-3.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 space-y-14">
        {/* 1. Filter Tabs & Package Cards */}
        <div className="animate-fade-up">
          <SectionTitle
            topTag={t("|| शास्त्रोक्त हवन सेवाएं ||", "|| Scriptural Havan Services ||")}
            title={t("सभी वैदिक हवन पैकेज", "All Vedic Havan Packages")}
            subtitle={t(
              "संपूर्ण हवन सामग्री, समिधा, घी एवं विद्वान पुरोहितों के साथ व्यवस्थित अनुष्ठान",
              "Complete rituals arranged with pure havan samagri, samidha, ghee, and learned priests"
            )}
          />

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <button
              type="button"
              onClick={() => setSelectedSlug("all")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                selectedSlug === "all"
                  ? "bg-maroon text-white border-maroon shadow-sm"
                  : "bg-white text-maroon-dark border-saffron/70 hover:bg-amber-100"
              }`}
            >
              {t("सभी पैकेज (4)", "All Packages (4)")}
            </button>
            {HAVAN_PACKAGES.map((pkg) => {
              const en = PACKAGE_TRANSLATIONS[pkg.slug];
              const active = selectedSlug === pkg.slug;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedSlug(pkg.slug)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    active
                      ? "bg-maroon text-white border-maroon shadow-sm"
                      : "bg-white text-maroon-dark border-saffron/70 hover:bg-amber-100"
                  }`}
                >
                  {t(pkg.title, en?.title || pkg.title)}
                </button>
              );
            })}
          </div>

          {/* Package Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {visiblePackages.map((pkg) => {
              const en = PACKAGE_TRANSLATIONS[pkg.slug];
              const titleText = t(pkg.title, en?.title || pkg.title);
              const subText = t(pkg.subtitle, en?.subtitle || pkg.subtitle);
              const descText = t(pkg.description, en?.desc || pkg.description);

              return (
                <div
                  key={pkg.id}
                  className="card-lift rounded-2xl overflow-hidden bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/75 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-52 sm:h-60 bg-stone-900 overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={titleText}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-saffron-dark border border-saffron/50">
                          <Flame className="w-3.5 h-3.5" />
                          <span>{subText}</span>
                        </span>
                        <span className="text-xl sm:text-2xl font-extrabold text-maroon">
                          {pkg.price}
                        </span>
                      </div>

                      <h2 className="font-bold text-lg sm:text-xl text-maroon-dark">
                        {titleText}
                      </h2>

                      <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                        {descText}
                      </p>

                      {Array.isArray(pkg.highlights) && pkg.highlights.length > 0 && (
                        <ul className="pt-2 space-y-1.5 text-xs sm:text-sm text-stone-800">
                          {pkg.highlights.map((pt, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-saffron/35 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={getWhatsAppUrl(
                        t(
                          `नमस्ते ${SITE_INFO.name}, मुझे "${pkg.title}" (${pkg.price}) बुक करना है।`,
                          `Namaste Acharya Deepak Purohit Ji, I want to book "${titleText}" (${pkg.price}).`
                        )
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold py-2.5 px-4 text-xs sm:text-sm shadow transition"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>{t("WhatsApp से बुक करें", "Book on WhatsApp")}</span>
                    </a>

                    <Link
                      href={`/pooja-havan/${pkg.slug}`}
                      className="inline-flex items-center justify-center rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold py-2.5 px-4 text-xs sm:text-sm transition"
                    >
                      {t("पूरा विवरण →", "Full Details →")}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Quick Comparison Table */}
        <div className="rounded-2xl bg-white border-2 border-saffron/70 overflow-hidden shadow-sm">
          <div className="bg-maroon-dark text-white px-5 py-4">
            <h3 className="font-display text-lg sm:text-2xl">
              {t("हवन पैकेज त्वरित तुलना", "Quick Havan Package Comparison")}
            </h3>
            <p className="text-xs text-amber-200 mt-0.5">
              {t(
                "अनुमानित समय एवं मुख्य उद्देश्य का संक्षिप्त विवरण",
                "Overview of approximate duration and primary purpose"
              )}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-cream-card text-maroon-dark border-b border-saffron/60">
                  <th className="p-3.5 font-extrabold">{t("हवन प्रकार", "Havan Type")}</th>
                  <th className="p-3.5 font-extrabold">{t("दक्षिणा / शुल्क", "Dakshina / Fee")}</th>
                  <th className="p-3.5 font-extrabold">{t("अनुमानित समय", "Approx. Duration")}</th>
                  <th className="p-3.5 font-extrabold">{t("मुख्य उद्देश्य", "Primary Purpose")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-saffron/30">
                {HAVAN_PACKAGES.map((pkg) => {
                  const en = PACKAGE_TRANSLATIONS[pkg.slug];
                  return (
                    <tr key={pkg.id} className="hover:bg-amber-50/50">
                      <td className="p-3.5 font-bold text-maroon-dark">
                        {t(pkg.title, en?.title || pkg.title)}
                      </td>
                      <td className="p-3.5 font-extrabold text-maroon">{pkg.price}</td>
                      <td className="p-3.5 text-stone-700">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-saffron-dark" />
                          <span>{t(pkg.duration || "लगभग 2-3 घंटे", en?.duration || "Approx. 2–3 Hours")}</span>
                        </span>
                      </td>
                      <td className="p-3.5 text-stone-700">
                        {t(pkg.subtitle, en?.bestFor || pkg.subtitle)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. Additional Pooja Services */}
        <div>
          <SectionTitle
            topTag={t("|| अन्य धार्मिक अनुष्ठान ||", "|| Other Sacred Rituals ||")}
            title={t("विशेष पूजा एवं पाठ सेवाएं", "Additional Pooja & Path Services")}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EXTRA_SERVICES.map((srv, idx) => (
              <div
                key={idx}
                className="card-lift rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/65 p-5 space-y-2.5"
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-saffron-dark">
                  <Sparkles className="w-4 h-4" />
                  <span>{t("वैदिक अनुष्ठान", "Vedic Ritual")}</span>
                </div>
                <h3 className="font-bold text-sm sm:text-base text-maroon-dark">
                  {t(srv.title.hi, srv.title.en)}
                </h3>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {t(srv.desc.hi, srv.desc.en)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Help Strip */}
        <div className="rounded-2xl bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white border-2 border-saffron p-6 sm:p-8 text-center shadow-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-saffron-light/50 text-saffron-light text-xs font-bold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t("निःशुल्क परामर्श", "Free Consultation")}</span>
          </div>
          <h3 className="font-display text-xl sm:text-3xl">
            {t(
              "कौन-सा हवन आपके संकल्प के लिए उपयुक्त है? अभी पूछें",
              "Not Sure Which Havan Fits Your Sankalp? Ask Now"
            )}
          </h3>
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp text-white font-bold px-6 py-3 text-xs sm:text-sm shadow w-full sm:w-auto"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>{t("WhatsApp पर पूछें", "Ask on WhatsApp")}</span>
            </a>
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-saffron text-maroon-dark font-extrabold px-6 py-3 text-xs sm:text-sm shadow w-full sm:w-auto"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t(`कॉल करें (${SITE_INFO.phoneDisplay})`, `Call (${SITE_INFO.phoneDisplay})`)}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}