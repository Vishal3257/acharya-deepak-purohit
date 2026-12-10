"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Clock,
  Users,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  Sparkles,
  BookOpen,
  ShieldAlert,
  CalendarCheck,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionTitle from "@/components/shared/SectionTitle";
import { HAVAN_PACKAGES, SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";

const FILTER_TABS = [
  { id: "all", label: "सभी हवन पैकेज" },
  { id: "samanya-havan", label: "सामान्य हवन" },
  { id: "vishesh-havan", label: "विशेष हवन" },
  { id: "mahavishesh-havan", label: "महाविशेष हवन" },
  { id: "vishesh-lal-mirch-havan", label: "विशेष लाल मिर्च हवन" },
];

const EXTRA_POOJA_SERVICES = [
  {
    title: "माँ बगलामुखी विशेष मंत्र जप एवं अनुष्ठान",
    desc: "शत्रु बाधा निवारण, वाक् सिद्धि, न्यायालयीन कार्यों में सफलता और संकट रक्षा हेतु विद्वान पंडितों द्वारा विशेष मंत्र जप व हवन।",
    duration: "1 से 5 दिवसीय संकल्प",
  },
  {
    title: "नवग्रह शांति एवं कालसर्प / पितृ दोष निवारण",
    desc: "कुंडली के प्रतिकूल ग्रहों की शांति, मानसिक तनाव से मुक्ति और जीवन में स्थिरता के लिए शास्त्रोक्त नवग्रह हवन एवं पूजन।",
    duration: "3 - 4 घंटे",
  },
  {
    title: "गृह प्रवेश, वास्तु शांति एवं व्यापार वृद्धि पूजन",
    desc: "नए घर, दुकान या कार्यालय के शुभारंभ पर सकारात्मक ऊर्जा, वास्तु दोष शांति और समृद्धि के लिए वैदिक गणपति व वास्तु हवन।",
    duration: "2 - 4 घंटे",
  },
  {
    title: "महारुद्राभिषेक एवं सत्यनारायण कथा",
    desc: "भगवान शिव के अभिषेक, स्वास्थ्य लाभ, संतान सुख और पारिवारिक कल्याण के लिए शुद्ध वैदिक मंत्रोच्चार के साथ विशेष पूजन।",
    duration: "2 - 3 घंटे",
  },
];

const HAVAN_GUIDELINES = [
  {
    title: "शुद्ध वस्त्र एवं रंग",
    detail:
      "हवन एवं पूजन के समय पीले, लाल या पारंपरिक स्वच्छ वस्त्र धारण करना अत्यंत शुभ माना जाता है। काले वस्त्रों से बचें।",
  },
  {
    title: "संकल्प विवरण पहले दें",
    detail:
      "बुकिंग के समय श्रद्धालु का पूरा नाम, पिता/पति का नाम, गोत्र और मुख्य मनोकामना पहले से साझा करें ताकि वैदिक तैयारी समय पर हो सके।",
  },
  {
    title: "सात्विक आहार एवं ब्रह्मचर्य",
    detail:
      "अनुष्ठान के दिन प्रातः स्नान कर सात्विक आहार ग्रहण करें तथा शांत एवं श्रद्धापूर्ण मन से हवन में सम्मिलित हों।",
  },
  {
    title: "ऑनलाइन / परोक्ष संकल्प सुविधा",
    detail:
      "यदि आप किसी कारणवश नलखेड़ा नहीं आ सकते, तो आपके नाम व गोत्र से आचार्य जी द्वारा वैदिक संकल्प लेकर अनुष्ठान संपन्न किया जाता है।",
  },
];

export default function PoojaHavanPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredPackages =
    selectedFilter === "all"
      ? HAVAN_PACKAGES
      : HAVAN_PACKAGES.filter((pkg) => pkg.id === selectedFilter);

  return (
    <div className="overflow-x-hidden">
      <PageHeader
        title="पूजा एवं वैदिक हवन सेवाएं"
        subtitle="शुद्ध शास्त्रोक्त विधि, वैदिक मंत्रोच्चार और व्यक्तिगत संकल्प के साथ सभी प्रमुख हवन पैकेज"
        breadcrumbLabel="Pooja & Havan"
        bgImage="/images/hero/pandit-havan-hero.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 space-y-12 md:space-y-16">
        {/* 1. Filter Tabs & Main Havan Packages */}
        <div className="animate-fade-up">
          <SectionTitle
            topTag="|| वैदिक हवन एवं अनुष्ठान पैकेज ||"
            title="अपनी आवश्यकतानुसार हवन चुनें"
            subtitle="प्रत्येक अनुष्ठान में संपूर्ण हवन सामग्री, संकल्प एवं विद्वान पुरोहितों द्वारा मंत्रोच्चार सम्मिलित है"
          />

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8">
            {FILTER_TABS.map((tab) => {
              const active = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    active
                      ? "bg-maroon text-white border-maroon shadow-sm"
                      : "bg-white text-maroon-dark border-saffron/70 hover:bg-amber-100"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Detailed Havan Package Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {filteredPackages.map((pkg) => {
              const whatsappBookingUrl = getWhatsAppUrl(
                `नमस्ते आचार्य दीपक पुरोहित जी, मुझे "${pkg.title}" (${pkg.price}) की बुकिंग एवं शुभ मुहूर्त के बारे में जानकारी चाहिए।`
              );

              return (
                <article
                  key={pkg.id}
                  className="card-lift rounded-2xl overflow-hidden bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/75 shadow-md flex flex-col"
                >
                  {/* Top Image + Price Tag */}
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-stone-900">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    <span className="absolute top-3 right-3 rounded-full bg-maroon-dark/95 text-saffron-light border border-saffron-light/70 px-3.5 py-1 text-sm sm:text-base font-extrabold shadow">
                      {pkg.price}
                    </span>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="text-xs text-saffron-light font-bold">
                        {pkg.subtitle}
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl text-white">
                        {pkg.title}
                      </h2>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      {/* Meta Chips */}
                      <div className="flex flex-wrap gap-2 text-xs font-bold text-maroon-dark">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100 border border-saffron/50 px-3 py-1.5">
                          <Clock className="w-3.5 h-3.5 text-saffron-dark" />
                          <span>अवधि: {pkg.duration}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100 border border-saffron/50 px-3 py-1.5">
                          <Users className="w-3.5 h-3.5 text-saffron-dark" />
                          <span>{pkg.pandits}</span>
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
                        {pkg.description}
                      </p>

                      {/* Key Benefits */}
                      <div className="rounded-xl bg-white/90 border border-saffron/45 p-3.5 space-y-2">
                        <p className="text-xs font-extrabold text-maroon-dark flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-saffron-dark" />
                          <span>प्रमुख लाभ एवं फल:</span>
                        </p>
                        <ul className="space-y-1.5">
                          {pkg.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2 text-xs text-stone-700"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-saffron-dark shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <a
                        href={whatsappBookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold py-3 px-4 text-xs sm:text-sm shadow transition"
                      >
                        <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                        <span>WhatsApp पर बुक करें</span>
                      </a>

                      <Link
                        href={`/pooja-havan/${pkg.slug}`}
                        className="inline-flex items-center justify-center rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold py-3 px-4 text-xs sm:text-sm shadow transition"
                      >
                        पूरा विवरण एवं सामग्री →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* 2. Quick Comparison Table */}
        <div className="animate-fade-up-delay-1 rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md">
          <SectionTitle
            topTag="|| त्वरित तुलना तालिका ||"
            title="सभी प्रमुख हवन पैकेज की तुलना"
            subtitle="अवधि, पंडित संख्या और मुख्य उद्देश्य के आधार पर सही चुनाव करें"
          />

          <div className="overflow-x-auto rounded-xl border border-saffron/60 bg-white">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-maroon-dark text-amber-100 text-xs sm:text-sm">
                  <th className="py-3.5 px-4 font-bold">हवन का नाम</th>
                  <th className="py-3.5 px-4 font-bold">मुख्य उद्देश्य</th>
                  <th className="py-3.5 px-4 font-bold">अवधि</th>
                  <th className="py-3.5 px-4 font-bold">पुरोहित</th>
                  <th className="py-3.5 px-4 font-bold">दक्षिणा / पैकेज</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-saffron/30 text-xs sm:text-sm text-stone-800">
                {HAVAN_PACKAGES.map((pkg) => (
                  <tr key={pkg.id} className="hover:bg-amber-50/70 transition">
                    <td className="py-3.5 px-4 font-bold text-maroon-dark">
                      {pkg.title}
                    </td>
                    <td className="py-3.5 px-4">{pkg.subtitle}</td>
                    <td className="py-3.5 px-4">{pkg.duration}</td>
                    <td className="py-3.5 px-4">{pkg.pandits}</td>
                    <td className="py-3.5 px-4 font-extrabold text-maroon">
                      {pkg.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. Other Vedic Pooja & Anushthan Services */}
        <div className="animate-fade-up-delay-2">
          <SectionTitle
            topTag="|| अन्य वैदिक अनुष्ठान ||"
            title="विशेष पूजन, पाठ एवं संस्कार सेवाएं"
            subtitle="हवन के अतिरिक्त अन्य धार्मिक अनुष्ठानों के लिए भी संपर्क करें"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {EXTRA_POOJA_SERVICES.map((service) => (
              <div
                key={service.title}
                className="card-lift rounded-2xl bg-cream-card border-2 border-saffron/60 p-5 sm:p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon text-saffron-light text-[11px] font-bold">
                      <Flame className="w-3.5 h-3.5" />
                      <span>वैदिक अनुष्ठान</span>
                    </span>
                    <span className="text-xs font-bold text-saffron-dark">
                      {service.duration}
                    </span>
                  </div>
                  <h3 className="font-bold text-base sm:text-lg text-maroon-dark">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-saffron/35 flex items-center justify-between">
                  <span className="text-xs font-semibold text-stone-600">
                    शुभ मुहूर्त व दक्षिणा हेतु संपर्क करें
                  </span>
                  <a
                    href={getWhatsAppUrl(
                      `नमस्ते आचार्य जी, मुझे "${service.title}" के बारे में जानकारी चाहिए।`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-extrabold text-maroon hover:text-saffron-dark transition"
                  >
                    पूछें →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Important Rules & Preparation for Devotees */}
        <div className="rounded-2xl bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white border-2 border-saffron p-6 sm:p-8 shadow-lg">
          <div className="text-center max-w-2xl mx-auto mb-7">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-saffron-light/50 text-saffron-light text-xs font-bold mb-2.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>शास्त्रोक्त नियम एवं तैयारी</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl text-white">
              हवन एवं अनुष्ठान से पूर्व ध्यान रखने योग्य बातें
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {HAVAN_GUIDELINES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-black/25 border border-saffron-light/40 p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 text-saffron-light font-bold text-sm mb-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold px-6 py-3 text-xs sm:text-sm shadow transition w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp पर मुहूर्त पूछें</span>
            </a>
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-saffron hover:bg-saffron-light text-maroon-dark font-extrabold px-6 py-3 text-xs sm:text-sm shadow transition w-full sm:w-auto"
            >
              <PhoneCall className="w-4 h-4" />
              <span>सीधे कॉल करें ({SITE_INFO.phoneDisplay})</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-amber-200/50 font-bold px-6 py-3 text-xs sm:text-sm transition w-full sm:w-auto"
            >
              <CalendarCheck className="w-4 h-4 text-saffron-light" />
              <span>ऑनलाइन बुकिंग फ़ॉर्म</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}