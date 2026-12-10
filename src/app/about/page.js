"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Award,
  Flame,
  ChevronDown,
  PhoneCall,
  MessageCircle,
  MapPin,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionTitle from "@/components/shared/SectionTitle";
import { ABOUT_CHECKLIST, SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";

const STATS_CARDS = [
  { label: "वैदिक सेवा अनुभव", value: "6+ वर्ष" },
  { label: "संपन्न अनुष्ठान", value: "हजारों+" },
  { label: "विशेष जड़ी-बूटी हवन", value: "108 द्रव्य" },
  { label: "पावन सेवा क्षेत्र", value: "नलखेड़ा, म.प्र." },
];

const FAQ_ITEMS = [
  {
    q: "क्या अनुष्ठान के लिए मेरा उपस्थित होना आवश्यक है?",
    a: "यदि आप नलखेड़ा आकर अनुष्ठान में शामिल हो सकते हैं तो अत्यंत उत्तम है; अन्यथा आपके नाम, गोत्र और संकल्प के अनुसार आचार्य जी एवं विद्वान पुरोहितगण वैदिक विधि से अनुष्ठान संपन्न कर आवश्यक जानकारी/झलक साझा करते हैं।",
  },
  {
    q: "संकल्प लेने के लिए कौन-सी जानकारी देनी होती है?",
    a: "संकल्प के लिए श्रद्धालु का पूरा नाम, पिता/पति का नाम, गोत्र (यदि ज्ञात हो), वर्तमान निवास स्थान और अनुष्ठान का मुख्य उद्देश्य/मनोकामना साझा की जाती है।",
  },
  {
    q: "हवन व पूजन सामग्री की व्यवस्था कौन करता है?",
    a: "अनुष्ठान पैकेज के अनुसार आवश्यक हवन सामग्री, घी, समिधा, पुष्प एवं विशेष द्रव्यों की शास्त्रोक्त व्यवस्था की जाती है। विवरण के लिए बुकिंग के समय स्पष्ट मार्गदर्शन दिया जाता है।",
  },
  {
    q: "बुकिंग एवं शुभ मुहूर्त के लिए कैसे संपर्क करें?",
    a: "आप सीधे Call (9351502082) या WhatsApp बटन पर क्लिक करके अपनी संभावित तिथि और हवन पैकेज की जानकारी लेकर बुकिंग कर सकते हैं।",
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="overflow-x-hidden">
      <PageHeader
        title="हमारे बारे में"
        subtitle="वैदिक मंत्रोच्चार, शास्त्रोक्त विधि एवं शुद्ध धार्मिक अनुष्ठान की परंपरा"
        breadcrumbLabel="About"
        bgImage="/images/hero/pandit-havan-hero.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 space-y-12 md:space-y-16">
        {/* Main Acharya Profile Card */}
        <div className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md">
          <div className="lg:col-span-5">
            <div className="animate-glow card-lift rounded-2xl overflow-hidden border-2 border-saffron bg-white">
              <div className="relative overflow-hidden">
                <img
                  src="/images/hero/acharya-portrait.jpg"
                  alt={SITE_INFO.name}
                  className="w-full h-64 sm:h-80 object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-maroon-dark/90 text-saffron-light border border-saffron-light/60 px-3 py-1 text-[11px] font-bold shadow">
                  <Flame className="w-3.5 h-3.5" />
                  <span>{SITE_INFO.mantra}</span>
                </span>
              </div>
              <div className="bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white text-center py-3 px-4">
                <p className="text-sm sm:text-base font-extrabold">
                  {SITE_INFO.name}
                </p>
                <p className="text-xs text-amber-200 mt-0.5">
                  {SITE_INFO.experienceText} • {SITE_INFO.location}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <SectionTitle
              topTag="|| आचार्य परिचय एवं परंपरा ||"
              title={`${SITE_INFO.name} से परिचय`}
              centered={false}
            />

            <p className="text-stone-800 text-xs sm:text-base leading-relaxed">
              पिछले कई वर्षों से <strong>{SITE_INFO.name}</strong> द्वारा, वैदिक मंत्रों एवं शास्त्रों के अनुसार पूजा, हवन एवं धार्मिक अनुष्ठान करवाए जा रहे हैं। इनकी विद्वता, अनुभव और समर्पण भाव के कारण हजारों श्रद्धालुओं ने इनकी सेवाओं का लाभ उठाया है।
            </p>

            <p className="mt-3 text-stone-700 text-xs sm:text-base leading-relaxed">
              प्रत्येक अनुष्ठान भक्त के नाम, गोत्र एवं विशेष संकल्प के साथ शुद्ध वैदिक मर्यादा में संपन्न किया जाता है, ताकि श्रद्धालुओं को पूर्ण आध्यात्मिक शांति, सकारात्मक ऊर्जा और संतुष्टि प्राप्त हो।
            </p>

            <div className="mt-3 flex items-start gap-2 text-xs sm:text-sm text-maroon-dark font-semibold bg-amber-100/80 border border-saffron/45 rounded-xl px-3.5 py-2.5">
              <MapPin className="w-4 h-4 text-saffron-dark shrink-0 mt-0.5" />
              <span>{SITE_INFO.address}</span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ABOUT_CHECKLIST.map((item) => (
                <div
                  key={item}
                  className="card-lift flex items-center gap-2.5 rounded-xl bg-white/95 border border-saffron/55 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-maroon-dark"
                >
                  <CheckCircle2 className="w-4 h-4 text-saffron-dark shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                href="/pooja-havan"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-maroon-dark to-maroon hover:from-maroon hover:to-maroon-light text-white font-bold px-5 py-3 text-xs sm:text-sm shadow transition w-full sm:w-auto"
              >
                हवन पैकेज देखें →
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold px-5 py-3 text-xs sm:text-sm shadow transition w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp पर संपर्क करें</span>
              </a>
              <a
                href={`tel:${SITE_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-maroon-dark border border-saffron font-bold px-4 py-3 text-xs sm:text-sm transition w-full sm:w-auto"
              >
                <PhoneCall className="w-4 h-4 text-saffron-dark" />
                <span>कॉल करें</span>
              </a>
            </div>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="animate-fade-up-delay-1 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {STATS_CARDS.map((stat) => (
            <div
              key={stat.label}
              className="card-lift rounded-2xl bg-gradient-to-b from-cream-card to-white border-2 border-saffron/65 p-4 sm:p-5 text-center shadow-xs"
            >
              <p className="text-xl sm:text-2xl font-extrabold text-maroon">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-bold text-maroon-dark">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Core Pillars */}
        <div className="animate-fade-up-delay-2">
          <SectionTitle
            topTag="|| हमारी कार्यशैली एवं सिद्धांत ||"
            title="वैदिक अनुष्ठान के तीन मुख्य आधार"
            subtitle="हर पूजन एवं हवन में शुद्धता, श्रद्धा और शास्त्रोक्त नियम सर्वोपरि"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <div className="card-lift rounded-2xl bg-cream-card border-2 border-saffron/60 p-5 sm:p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-maroon text-white flex items-center justify-center mb-4 shadow">
                <BookOpen className="w-5 h-5 text-saffron-light" />
              </div>
              <h3 className="font-bold text-base sm:text-lg text-maroon-dark">
                शास्त्रोक्त वैदिक विधि
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
                सभी हवन, पाठ और अनुष्ठान शुद्ध वैदिक मंत्रोच्चार एवं पारंपरिक शास्त्र नियमों के अनुसार किए जाते हैं।
              </p>
            </div>

            <div className="card-lift rounded-2xl bg-cream-card border-2 border-saffron/60 p-5 sm:p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-maroon text-white flex items-center justify-center mb-4 shadow">
                <Sparkles className="w-5 h-5 text-saffron-light" />
              </div>
              <h3 className="font-bold text-base sm:text-lg text-maroon-dark">
                व्यक्तिगत संकल्प एवं मार्गदर्शन
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
                श्रद्धालु के नाम, गोत्र और उद्देश्य के अनुसार संकल्प लेकर अनुष्ठान से जुड़ी हर आवश्यक जानकारी दी जाती है।
              </p>
            </div>

            <div className="card-lift rounded-2xl bg-cream-card border-2 border-saffron/60 p-5 sm:p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-maroon text-white flex items-center justify-center mb-4 shadow">
                <ShieldCheck className="w-5 h-5 text-saffron-light" />
              </div>
              <h3 className="font-bold text-base sm:text-lg text-maroon-dark">
                विश्वास और पारदर्शिता
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
                अनुभवी पुरोहितों की टीम, उचित सामग्री व्यवस्था और समयबद्ध सेवा से भक्तों का अटूट विश्वास जुड़ा है।
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section for Real Website Feel */}
        <div className="rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md">
          <SectionTitle
            topTag="|| श्रद्धालुओं की जिज्ञासा ||"
            title="अक्सर पूछे जाने वाले प्रश्न (FAQ)"
            subtitle="अनुष्ठान, संकल्प एवं बुकिंग से जुड़ी सामान्य जानकारियां"
          />

          <div className="space-y-3 max-w-4xl mx-auto">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl bg-white/95 border border-saffron/60 overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="font-bold text-xs sm:text-base text-maroon-dark">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-saffron-dark shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-sm text-stone-700 leading-relaxed border-t border-saffron/25">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-saffron-dark mb-3">
              <Award className="w-4 h-4" />
              <span>किसी भी प्रश्न या विशेष अनुष्ठान हेतु सीधा संपर्क करें</span>
            </div>
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold px-6 py-3 text-xs sm:text-sm shadow transition"
              >
                संपर्क एवं बुकिंग पेज पर जाएं →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}