"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Flame,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  ChevronDown,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionTitle from "@/components/shared/SectionTitle";
import { SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

const STATS = [
  {
    value: "15+",
    label: { hi: "वर्षों का वैदिक अनुभव", en: "Years of Vedic Experience" },
  },
  {
    value: "5,000+",
    label: { hi: "संपन्न हवन एवं अनुष्ठान", en: "Havans & Rituals Performed" },
  },
  {
    value: "100%",
    label: { hi: "शास्त्रोक्त वैदिक विधि", en: "Authentic Vedic Vidhi" },
  },
  {
    value: "108",
    label: { hi: "दुर्लभ जड़ी-बूटी हवन विशेषज्ञता", en: "Rare Herbs Havan Expertise" },
  },
];

const PILLARS = [
  {
    icon: BookOpen,
    title: {
      hi: "शुद्ध वैदिक मंत्रोच्चार",
      en: "Pure Vedic Mantra Chanting",
    },
    desc: {
      hi: "प्रत्येक अनुष्ठान में सस्वर वैदिक मंत्रों, न्यास, विनियोग एवं शास्त्रीय नियमों का पूर्ण पालन किया जाता है।",
      en: "Every ritual strictly follows authentic Vedic mantras, nyasa, viniyoga, and scriptural rules.",
    },
  },
  {
    icon: Flame,
    title: {
      hi: "शुद्ध एवं सात्विक हवन सामग्री",
      en: "Pure & Sattvic Havan Samagri",
    },
    desc: {
      hi: "गाय का शुद्ध घी, समिधा, दुर्लभ जड़ी-बूटियां एवं पूजन द्रव्य पूर्ण पवित्रता के साथ तैयार किए जाते हैं।",
      en: "Pure cow ghee, sacred samidha, rare herbs, and poojan items are arranged with complete purity.",
    },
  },
  {
    icon: ShieldCheck,
    title: {
      hi: "व्यक्तिगत संकल्प एवं मार्गदर्शन",
      en: "Personal Sankalp & Guidance",
    },
    desc: {
      hi: "श्रद्धालु के नाम, गोत्र एवं उद्देश्य के अनुसार स्पष्ट संकल्प कराकर प्रत्येक चरण का अर्थ समझाया जाता है।",
      en: "Each step is explained clearly while taking personalized sankalp with the devotee's name, gotra, and purpose.",
    },
  },
  {
    icon: Award,
    title: {
      hi: "नलखेड़ा सिद्धपीठ परंपरा",
      en: "Nalkheda Siddhapeeth Tradition",
    },
    desc: {
      hi: "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा की पावन परंपरा के अनुरूप सभी हवन व विशेष साधनाएं संपन्न होती हैं।",
      en: "All havans and special rituals are performed in accordance with the sacred traditions of Maa Baglamukhi Siddhapeeth, Nalkheda.",
    },
  },
];

const FAQS = [
  {
    q: {
      hi: "हवन बुकिंग के लिए कौन-कौन सी जानकारी आवश्यक होती है?",
      en: "What details are required for booking a havan?",
    },
    a: {
      hi: "श्रद्धालु का पूरा नाम, पिता/पति का नाम, गोत्र, निवास स्थान, संभावित तिथि तथा हवन का प्रकार (सामान्य, विशेष, महाविशेष या लाल मिर्च हवन) आवश्यक होता है।",
      en: "The devotee's full name, father's/spouse's name, gotra, city, preferred date, and havan type (Samanya, Vishesh, Mahavishesh, or Red Chilli Havan) are required.",
    },
  },
  {
    q: {
      hi: "क्या हवन की संपूर्ण सामग्री मंदिर स्थल पर उपलब्ध हो जाती है?",
      en: "Is the complete havan samagri arranged at the temple site?",
    },
    a: {
      hi: "जी हाँ, चयनित पैकेज के अनुसार शुद्ध हवन सामग्री, समिधा, घी, कलश पूजन द्रव्य और विद्वान पुरोहितों की संपूर्ण व्यवस्था पहले से कर दी जाती है।",
      en: "Yes, pure havan samagri, samidha, ghee, kalash pooja items, and learned priests are arranged in advance according to your selected package.",
    },
  },
  {
    q: {
      hi: "विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित) किन उद्देश्यों के लिए किया जाता है?",
      en: "For what purposes is the Special Red Chilli Havan (with 108 herbs) performed?",
    },
    a: {
      hi: "यह विशेष अनुष्ठान शत्रु बाधा निवारण, न्यायालयीन विवादों में अनुकूलता, नकारात्मक ऊर्जा की शांति तथा कार्यक्षेत्र की अड़चनों को दूर करने के संकल्प से किया जाता है।",
      en: "This specialized ritual is performed for overcoming obstacles, relief from legal disputes, dispelling negative energy, and removing hurdles in career or business.",
    },
  },
  {
    q: {
      hi: "क्या दूर-दराज के श्रद्धालु भी संकल्प के माध्यम से अनुष्ठान करा सकते हैं?",
      en: "Can devotees living far away also participate through sankalp?",
    },
    a: {
      hi: "जी हाँ, जो श्रद्धालु प्रत्यक्ष उपस्थित नहीं हो पाते, उनके नाम व गोत्र से विधिवत संकल्प लेकर अनुष्ठान संपन्न कराया जा सकता है।",
      en: "Yes, for devotees unable to travel in person, the ritual can be performed by taking formal sankalp with their name and gotra.",
    },
  },
];

export default function AboutPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);
  const [portraitError, setPortraitError] = useState(false);

  return (
    <div className="overflow-x-hidden">
      <PageHeader
        title={{
          hi: "आचार्य दीपक पुरोहित जी — परिचय",
          en: "About Acharya Deepak Purohit Ji",
        }}
        subtitle={{
          hi: "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा में वैदिक हवन, मंत्र साधना एवं शास्त्रोक्त अनुष्ठान सेवा",
          en: "Vedic havan, mantra sadhana, and scriptural ritual services at Maa Baglamukhi Siddhapeeth, Nalkheda",
        }}
        breadcrumbLabel={{ hi: "परिचय", en: "About" }}
        bgImage="/images/hero/acharya-portrait.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 space-y-14">
        {/* 1. Acharya Profile Section */}
        <div className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border-2 border-saffron shadow-lg bg-stone-900 aspect-4/3">
              {!portraitError ? (
                <img
                  src="/images/hero/acharya-portrait.jpg"
                  alt={t(SITE_INFO.name, "Acharya Deepak Purohit Ji")}
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-maroon-dark text-saffron-light font-display text-3xl">
                  ॐ श्री बगलामुख्यै नमः
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-saffron/60 text-saffron-dark text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t("|| वैदिक एवं शास्त्रीय परंपरा ||", "|| Vedic & Scriptural Tradition ||")}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl text-maroon-dark">
              {t(SITE_INFO.name, "Acharya Deepak Purohit Ji")}
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-stone-800 leading-relaxed">
              {t(
                "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा (जिला आगर-मालवा, मध्यप्रदेश) की पावन भूमि पर आचार्य दीपक पुरोहित जी विगत अनेक वर्षों से शुद्ध वैदिक मंत्रोच्चार एवं शास्त्रोक्त विधि से हवन, पूजन एवं विशेष अनुष्ठान संपन्न कराते आ रहे हैं।",
                "At the sacred land of Maa Baglamukhi Siddhapeeth in Nalkheda (Dist. Agar-Malwa, Madhya Pradesh), Acharya Deepak Purohit Ji has been performing authentic Vedic havans, poojas, and special rituals for many years."
              )}
            </p>

            <p className="text-xs sm:text-sm md:text-base text-stone-700 leading-relaxed">
              {t(
                "देश-विदेश से आने वाले श्रद्धालुओं के लिए सामान्य हवन, विशेष हवन, महाविशेष ललिता त्रिपुरसुंदरी हवन तथा 108 दुर्लभ जड़ी-बूटियों युक्त विशेष लाल मिर्च हवन की पूर्ण पारदर्शी एवं सुव्यवस्थित सेवा प्रदान की जाती है।",
                "Devotees from across India and abroad receive transparent, well-organized arrangements for Samanya Havan, Vishesh Havan, Mahavishesh Lalita Tripurasundari Havan, and Special Red Chilli Havan with 108 rare herbs."
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-maroon-dark font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t("पूर्ण वैदिक मंत्र एवं विधि-विधान", "Authentic Vedic Mantras & Vidhi")}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t("शुद्ध हवन सामग्री एवं समिधा", "Pure Havan Samagri & Samidha")}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t("स्पष्ट संकल्प एवं मार्गदर्शन", "Clear Sankalp & Guidance")}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-maroon shrink-0" />
                <span>{t("नलखेड़ा, मध्यप्रदेश", "Nalkheda, Madhya Pradesh")}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold px-5 py-2.5 text-xs sm:text-sm shadow transition"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t("WhatsApp पर बात करें", "Chat on WhatsApp")}</span>
              </a>
              <a
                href={`tel:${SITE_INFO.phone}`}
                className="inline-flex items-center gap-2 rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold px-5 py-2.5 text-xs sm:text-sm shadow transition"
              >
                <PhoneCall className="w-4 h-4 text-saffron-light" />
                <span>{t("सीधा कॉल करें", "Call Directly")}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STATS.map((st, idx) => (
            <div
              key={idx}
              className="card-lift rounded-2xl bg-gradient-to-b from-maroon-dark to-maroon text-white border-2 border-saffron p-5 text-center shadow-sm"
            >
              <p className="font-display text-2xl sm:text-4xl text-saffron-light">
                {st.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-amber-100">
                {t(st.label.hi, st.label.en)}
              </p>
            </div>
          ))}
        </div>

        {/* 3. Core Pillars */}
        <div>
          <SectionTitle
            topTag={t("|| हमारी विशेषताएं ||", "|| Our Core Pillars ||")}
            title={t("वैदिक अनुष्ठान के चार प्रमुख आधार", "Four Pillars of Our Vedic Service")}
            subtitle={t(
              "पवित्रता, शास्त्रोक्त मर्यादा और श्रद्धालु की संतुष्टि ही हमारा संकल्प है",
              "Purity, scriptural accuracy, and devotee peace of mind guide every ceremony"
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="card-lift rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 shadow-xs space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-maroon text-saffron-light flex items-center justify-center shadow">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-maroon-dark">
                    {t(item.title.hi, item.title.en)}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {t(item.desc.hi, item.desc.en)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. FAQ Accordion */}
        <div className="max-w-4xl mx-auto space-y-5">
          <SectionTitle
            topTag={t("|| सामान्य प्रश्न ||", "|| Frequently Asked Questions ||")}
            title={t("श्रद्धालुओं की जिज्ञासाएं", "Devotee FAQs")}
          />

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border-2 border-saffron/65 overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-xs sm:text-sm md:text-base text-maroon-dark hover:bg-amber-50/70 transition cursor-pointer"
                  >
                    <span>{t(faq.q.hi, faq.q.en)}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-saffron-dark shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-sm text-stone-700 leading-relaxed border-t border-saffron/30 bg-cream/60">
                      {t(faq.a.hi, faq.a.en)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/pooja-havan"
              className="inline-flex items-center justify-center rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold px-6 py-3 text-xs sm:text-sm shadow transition"
            >
              {t("सभी हवन एवं पूजा पैकेज देखें →", "Explore All Havan & Pooja Packages →")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}