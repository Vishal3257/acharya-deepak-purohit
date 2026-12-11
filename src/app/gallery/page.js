"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Flame,
  PhoneCall,
  Video,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionTitle from "@/components/shared/SectionTitle";
import { SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

const GALLERY_CATEGORIES = [
  { id: "all", hi: "सभी झलकियां", en: "All Glimpses" },
  { id: "havan", hi: "हवन एवं यज्ञ", en: "Havan & Yajna" },
  { id: "anushthan", hi: "विशेष अनुष्ठान", en: "Special Rituals" },
  { id: "mandir", hi: "मंदिर दर्शन", en: "Mandir Darshan" },
  { id: "acharya", hi: "आचार्य एवं पूजन", en: "Acharya & Poojan" },
];

const ALL_GALLERY_ITEMS = [
  {
    id: 1,
    catId: "havan",
    title: {
      hi: "वैदिक हवन कुंड एवं पूजन विधि",
      en: "Vedic Havan Kund & Poojan Vidhi",
    },
    activity: {
      hi: "हवन कुंड के समक्ष वैदिक मंत्रोच्चार एवं पूजन सामग्री की स्थापना",
      en: "Vedic chanting and sacred poojan offerings arranged before the havan kund",
    },
    category: { hi: "हवन एवं यज्ञ", en: "Havan & Yajna" },
    image: "/images/gallery/gallery-1.jpg",
  },
  {
    id: 2,
    catId: "mandir",
    title: {
      hi: "मंदिर परिसर एवं श्रद्धालु दर्शन",
      en: "Mandir Premises & Devotee Darshan",
    },
    activity: {
      hi: "पीले वस्त्रों में श्रद्धालुगण पावन मंदिर परिसर में दर्शन व अनुष्ठान हेतु उपस्थित",
      en: "Devotees dressed in traditional yellow attire gathered at the temple premises for darshan and rituals",
    },
    category: { hi: "मंदिर दर्शन", en: "Mandir Darshan" },
    image: "/images/gallery/gallery-2.jpg",
  },
  {
    id: 3,
    catId: "anushthan",
    title: {
      hi: "प्रज्वलित हवन कुंड एवं आहुति",
      en: "Sacred Havan Fire & Aahuti",
    },
    activity: {
      hi: "सजे हुए हवन कुंड में शुद्ध सामग्री व घी के साथ वैदिक आहुति कर्म",
      en: "Vedic offerings of pure samagri and ghee into the decorated sacred havan kund",
    },
    category: { hi: "विशेष अनुष्ठान", en: "Special Rituals" },
    image: "/images/gallery/gallery-3.jpg",
  },
  {
    id: 4,
    catId: "havan",
    title: {
      hi: "सामूहिक हवन एवं आहुति अनुष्ठान",
      en: "Group Havan & Sacred Offerings",
    },
    activity: {
      hi: "श्रद्धालुओं द्वारा हवन कुंड के चारों ओर बैठकर मंत्रोच्चार के साथ आहुति",
      en: "Devotees seated around the havan kund offering aahuti amidst Vedic mantras",
    },
    category: { hi: "हवन एवं यज्ञ", en: "Havan & Yajna" },
    image: "/images/gallery/gallery-4.jpg",
  },
  {
    id: 5,
    catId: "anushthan",
    title: {
      hi: "संकल्प एवं पावन स्वरूप दर्शन",
      en: "Sankalp & Sacred Swaroop Darshan",
    },
    activity: {
      hi: "श्रद्धालुओं द्वारा माँ के पावन स्वरूप के साथ संकल्प व आशीर्वाद ग्रहण",
      en: "Devotees taking sankalp and receiving blessings with the sacred image of Maa",
    },
    category: { hi: "विशेष अनुष्ठान", en: "Special Rituals" },
    image: "/images/gallery/gallery-5.jpg",
  },
  {
    id: 6,
    catId: "acharya",
    title: {
      hi: "हवन सामग्री तैयारी एवं पूजन व्यवस्था",
      en: "Havan Samagri Preparation & Poojan Setup",
    },
    activity: {
      hi: "आसन पर बैठकर हवन कुंड, समिधा व पूजन द्रव्यों की शास्त्रोक्त तैयारी",
      en: "Scriptural preparation of havan kund, samidha, and sacred offerings",
    },
    category: { hi: "आचार्य एवं पूजन", en: "Acharya & Poojan" },
    image: "/images/gallery/gallery-6.jpg",
  },
  {
    id: 7,
    catId: "havan",
    title: {
      hi: "मुख्य वैदिक अनुष्ठान एवं यज्ञशाला",
      en: "Main Vedic Anushthan & Yajnashala",
    },
    activity: {
      hi: "नलखेड़ा में शास्त्रोक्त वैदिक मंत्रोच्चार के साथ संपन्न विशेष यज्ञ",
      en: "Special yajna performed with traditional Vedic chanting in Nalkheda",
    },
    category: { hi: "हवन एवं यज्ञ", en: "Havan & Yajna" },
    image: "/images/hero/pandit-havan-hero.jpg",
  },
  {
    id: 8,
    catId: "acharya",
    title: {
      hi: "आचार्य दीपक पुरोहित जी — पावन सानिध्य",
      en: "Acharya Deepak Purohit Ji — Sacred Guidance",
    },
    activity: {
      hi: "सिद्धपीठ परिसर में वैदिक अनुष्ठान एवं श्रद्धालु मार्गदर्शन",
      en: "Vedic rituals and spiritual guidance at the Siddhapeeth premises",
    },
    category: { hi: "आचार्य एवं पूजन", en: "Acharya & Poojan" },
    image: "/images/hero/acharya-portrait.jpg",
  },
  {
    id: 9,
    catId: "havan",
    title: {
      hi: "सामान्य हवन — सुख-शांति अनुष्ठान",
      en: "Samanya Havan — Peace & Harmony Ritual",
    },
    activity: {
      hi: "गृह शांति एवं पारिवारिक समृद्धि हेतु शुद्ध वैदिक सामान्य हवन",
      en: "Pure Vedic Samanya Havan for domestic peace and family prosperity",
    },
    category: { hi: "हवन एवं यज्ञ", en: "Havan & Yajna" },
    image: "/images/havan/samanya-havan.jpg",
  },
  {
    id: 10,
    catId: "anushthan",
    title: {
      hi: "विशेष हवन — मनोकामना एवं ग्रह शांति",
      en: "Vishesh Havan — Wishes & Graha Shanti",
    },
    activity: {
      hi: "विशेष संकल्प, कलश पूजन एवं व्यापार वृद्धि हेतु शास्त्रोक्त हवन",
      en: "Traditional havan with sankalp and kalash pooja for prosperity and planetary peace",
    },
    category: { hi: "विशेष अनुष्ठान", en: "Special Rituals" },
    image: "/images/havan/vishesh-havan.jpg",
  },
  {
    id: 11,
    catId: "anushthan",
    title: {
      hi: "महाविशेष हवन (ललिता त्रिपुरसुंदरी)",
      en: "Mahavishesh Havan (Lalita Tripurasundari)",
    },
    activity: {
      hi: "माँ ललिता त्रिपुरसुंदरी की कृपा व सौभाग्य हेतु भव्य वैदिक महायज्ञ",
      en: "Grand Vedic Mahayajna dedicated to Maa Lalita Tripurasundari for grace and fortune",
    },
    category: { hi: "विशेष अनुष्ठान", en: "Special Rituals" },
    image: "/images/havan/mahavishesh-havan.jpg",
  },
  {
    id: 12,
    catId: "anushthan",
    title: {
      hi: "विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित)",
      en: "Special Red Chilli Havan (with 108 Herbs)",
    },
    activity: {
      hi: "108 दुर्लभ जड़ी-बूटियों एवं विशेष सामग्री के साथ शत्रु बाधा निवारण हवन",
      en: "Specialized obstacle-removal havan performed with 108 rare herbs and sacred offerings",
    },
    category: { hi: "विशेष अनुष्ठान", en: "Special Rituals" },
    image: "/images/havan/lal-mirch-havan.jpg",
  },
  {
    id: 13,
    catId: "mandir",
    title: {
      hi: "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा",
      en: "Maa Baglamukhi Siddhapeeth, Nalkheda",
    },
    activity: {
      hi: "पावन मंदिर प्रांगण एवं दर्शन स्थल का भव्य दृश्य",
      en: "Scenic view of the sacred temple courtyard and darshan premises",
    },
    category: { hi: "मंदिर दर्शन", en: "Mandir Darshan" },
    image: "/images/mandir/nalkheda-mandir.jpg",
  },
  {
    id: 14,
    catId: "mandir",
    title: {
      hi: "मंदिर मुख्य द्वार एवं परिसर झलक",
      en: "Mandir Main Entrance & Courtyard View",
    },
    activity: {
      hi: "श्रद्धालुओं के दर्शन एवं पूजन हेतु सुसज्जित मंदिर परिसर",
      en: "Well-arranged temple complex welcoming devotees for darshan and worship",
    },
    category: { hi: "मंदिर दर्शन", en: "Mandir Darshan" },
    image: "/images/mandir/mandir-view-1.jpg",
  },
  {
    id: 15,
    catId: "mandir",
    title: {
      hi: "पावन लखुंदर नदी तट एवं प्राकृतिक छटा",
      en: "Sacred Lakhundar Riverbank & Serenity",
    },
    activity: {
      hi: "मंदिर के समीप प्रवाहित पुण्य सलिला लखुंदर नदी का शांत तट",
      en: "Peaceful banks of the sacred Lakhundar River flowing beside the temple",
    },
    category: { hi: "मंदिर दर्शन", en: "Mandir Darshan" },
    image: "/images/mandir/mandir-view-2.jpg",
  },
  {
    id: 16,
    catId: "acharya",
    title: {
      hi: "यज्ञशाला एवं वैदिक हवन स्थल",
      en: "Yajnashala & Vedic Havan Arena",
    },
    activity: {
      hi: "विद्वान पुरोहितों द्वारा संपन्न किए जाने वाले अनुष्ठानों की यज्ञशाला",
      en: "Traditional yajnashala where Vedic rituals are performed by learned priests",
    },
    category: { hi: "आचार्य एवं पूजन", en: "Acharya & Poojan" },
    image: "/images/mandir/mandir-view-3.jpg",
  },
];

const GALLERY_VIDEOS = [
  {
    id: "video-1",
    title: {
      hi: "वैदिक हवन एवं मंत्रोच्चार — प्रत्यक्ष झलक (भाग 1)",
      en: "Vedic Havan & Mantra Chanting — Live Glimpse (Part 1)",
    },
    desc: {
      hi: "आचार्य दीपक पुरोहित जी द्वारा शास्त्रोक्त विधि से संपन्न हवन एवं आहुति का पावन दृश्य।",
      en: "Sacred glimpse of havan and aahuti performed by Acharya Deepak Purohit Ji in scriptural tradition.",
    },
    src: "/videos/havan-video-1.mp4",
    poster: "/images/gallery/gallery-3.jpg",
  },
  {
    id: "video-2",
    title: {
      hi: "विशेष अनुष्ठान एवं मंदिर दर्शन — प्रत्यक्ष झलक (भाग 2)",
      en: "Special Ritual & Mandir Darshan — Live Glimpse (Part 2)",
    },
    desc: {
      hi: "नलखेड़ा सिद्धपीठ में श्रद्धालुओं के संकल्प, पूजन और अनुष्ठान क्रम की झलक।",
      en: "Glimpse of devotees' sankalp, worship, and ritual sequence at Nalkheda Siddhapeeth.",
    },
    src: "/videos/havan-video-2.mp4",
    poster: "/images/gallery/gallery-4.jpg",
  },
  {
    id: "video-3",
    title: {
      hi: "यज्ञ एवं पूर्णाहुति साधना — प्रत्यक्ष झलक (भाग 3)",
      en: "Yajna & Purnahuti Sadhana — Live Glimpse (Part 3)",
    },
    desc: {
      hi: "शुद्ध वैदिक मंत्रोच्चार एवं आध्यात्मिक वातावरण में संपन्न हवन साधना की झलक।",
      en: "Glimpse of sacred havan sadhana conducted with pure Vedic mantras in a serene atmosphere.",
    },
    src: "/videos/havan-video-3.mp4",
    poster: "/images/gallery/gallery-1.jpg",
  },
];

export default function GalleryPage() {
  const { t } = useLanguage();
  const [selectedCatId, setSelectedCatId] = useState("all");
  const [activeIndex, setActiveIndex] = useState(null);

  const visibleItems =
    selectedCatId === "all"
      ? ALL_GALLERY_ITEMS
      : ALL_GALLERY_ITEMS.filter((item) => item.catId === selectedCatId);

  const currentItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  const handlePrev = () => {
    if (activeIndex === null) return;
    setActiveIndex(
      (activeIndex - 1 + visibleItems.length) % visibleItems.length
    );
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % visibleItems.length);
  };

  return (
    <div className="overflow-x-hidden">
      <PageHeader
        title={{
          hi: "पावन अनुष्ठान एवं दर्शन गैलरी",
          en: "Sacred Rituals & Darshan Gallery",
        }}
        subtitle={{
          hi: "वैदिक हवन कुंड, आहुति, मंदिर दर्शन एवं श्रद्धालुओं के अनुष्ठान क्षणों की संपूर्ण झलकियां",
          en: "Complete glimpses of Vedic havan kund, offerings, temple darshan, and devotee rituals",
        }}
        breadcrumbLabel={{ hi: "गैलरी", en: "Gallery" }}
        bgImage="/images/gallery/gallery-4.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 space-y-14 md:space-y-16">
        {/* 1. Photo Gallery First */}
        <div className="animate-fade-up">
          <SectionTitle
            topTag={t("|| संपूर्ण चित्र संग्रह ||", "|| Complete Photo Collection ||")}
            title={t(
              "हवन, मंदिर एवं अनुष्ठान की सभी झलकियां",
              "Glimpses of Havan, Mandir & Sacred Rituals"
            )}
            subtitle={t(
              "प्रत्येक चित्र में संपन्न हो रही वैदिक क्रिया और पावन स्थल का विवरण दिया गया है",
              "Each photograph includes details of the Vedic ritual and sacred site depicted"
            )}
          />

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCatId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCatId(cat.id);
                    setActiveIndex(null);
                  }}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    active
                      ? "bg-maroon text-white border-maroon shadow-sm"
                      : "bg-white text-maroon-dark border-saffron/70 hover:bg-amber-100"
                  }`}
                >
                  {t(cat.hi, cat.en)}
                </button>
              );
            })}
          </div>

          {/* All Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {visibleItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className="card-lift group rounded-2xl overflow-hidden bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 shadow-sm cursor-pointer flex flex-col"
              >
                <div className="relative h-56 sm:h-64 overflow-hidden bg-stone-900">
                  <img
                    src={item.image}
                    alt={`${t(item.title.hi, item.title.en)} — ${t(
                      item.activity.hi,
                      item.activity.en
                    )}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-saffron-dark border border-saffron/45 mb-2">
                      {t(item.category.hi, item.category.en)}
                    </span>
                    <h2 className="font-bold text-sm sm:text-base text-maroon-dark">
                      {t(item.title.hi, item.title.en)}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {t(item.activity.hi, item.activity.en)}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-saffron/30 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-stone-500">
                      {t(`चित्र #${idx + 1}`, `Photo #${idx + 1}`)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIndex(idx);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-maroon hover:text-saffron-dark transition cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>{t("बड़ा देखें", "View Large")}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Videos Section at the End */}
        <div className="animate-fade-up-delay-1 rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md">
          <SectionTitle
            topTag={t("|| प्रत्यक्ष अनुष्ठान वीडियो ||", "|| Live Ritual Videos ||")}
            title={t(
              "हवन एवं अनुष्ठान वीडियो दर्शन",
              "Havan & Anushthan Video Darshan"
            )}
            subtitle={t(
              "पावन मंत्रोच्चार, आहुति और मंदिर परिसर की जीवंत झलक देखें",
              "Watch live glimpses of sacred mantra chanting, offerings, and temple rituals"
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {GALLERY_VIDEOS.map((vid) => (
              <div
                key={vid.id}
                className="card-lift rounded-2xl overflow-hidden bg-white border-2 border-saffron/65 shadow-sm flex flex-col"
              >
                <div className="relative bg-stone-950 aspect-video">
                  <video
                    controls
                    preload="metadata"
                    poster={vid.poster}
                    className="w-full h-full object-cover"
                  >
                    <source src={vid.src} type="video/mp4" />
                    {t(
                      "आपका ब्राउज़र वीडियो प्लेबैक सपोर्ट नहीं करता।",
                      "Your browser does not support video playback."
                    )}
                  </video>
                </div>

                <div className="p-4 sm:p-5 bg-gradient-to-b from-cream to-cream-card border-t border-saffron/40 flex-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-maroon text-saffron-light mb-2">
                    <Video className="w-3.5 h-3.5" />
                    <span>{t("वीडियो दर्शन", "Video Darshan")}</span>
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-maroon-dark">
                    {t(vid.title.hi, vid.title.en)}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {t(vid.desc.hi, vid.desc.en)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Bottom CTA Strip */}
        <div className="animate-fade-up-delay-2 rounded-2xl bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white border-2 border-saffron p-6 sm:p-8 text-center shadow-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-saffron-light/50 text-saffron-light text-xs font-bold mb-2.5">
            <Flame className="w-3.5 h-3.5" />
            <span>{t("संकल्प एवं अनुष्ठान सेवा", "Sankalp & Ritual Service")}</span>
          </div>
          <h3 className="font-display text-xl sm:text-3xl text-white">
            {t(
              "क्या आप भी वैदिक हवन या विशेष अनुष्ठान करवाना चाहते हैं?",
              "Would You Like to Perform a Vedic Havan or Special Ritual?"
            )}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-amber-100 max-w-2xl mx-auto leading-relaxed">
            {t(
              `${SITE_INFO.name} द्वारा नलखेड़ा में सामान्य हवन, विशेष हवन, महाविशेष हवन एवं विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित) शास्त्रोक्त विधि से संपन्न कराए जाते हैं।`,
              "Acharya Deepak Purohit Ji performs Samanya Havan, Vishesh Havan, Mahavishesh Havan, and Special Red Chilli Havan (with 108 herbs) in Nalkheda following traditional Vedic procedures."
            )}
          </p>

          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold px-6 py-3 text-xs sm:text-sm shadow transition w-full sm:w-auto"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>{t("WhatsApp पर संपर्क करें", "Contact on WhatsApp")}</span>
            </a>
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-saffron hover:bg-saffron-light text-maroon-dark font-extrabold px-6 py-3 text-xs sm:text-sm shadow transition w-full sm:w-auto"
            >
              <PhoneCall className="w-4 h-4" />
              <span>
                {t(
                  `कॉल करें (${SITE_INFO.phoneDisplay})`,
                  `Call (${SITE_INFO.phoneDisplay})`
                )}
              </span>
            </a>
            <Link
              href="/pooja-havan"
              className="inline-flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white border border-amber-200/50 font-bold px-6 py-3 text-xs sm:text-sm transition w-full sm:w-auto"
            >
              {t("सभी पैकेज देखें →", "View All Packages →")}
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {currentItem && (
        <div
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-stone-950 border-2 border-saffron shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label={t("बंद करें", "Close")}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-maroon text-white flex items-center justify-center border border-white/30 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-black flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={currentItem.image}
                alt={t(currentItem.title.hi, currentItem.title.en)}
                className="w-full max-h-[68vh] object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t("पिछली फोटो", "Previous Photo")}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-maroon text-white flex items-center justify-center border border-white/30 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t("अगली फोटो", "Next Photo")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-maroon text-white flex items-center justify-center border border-white/30 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white">
              <span className="text-[11px] font-bold text-saffron-light uppercase tracking-wider">
                {t(currentItem.category.hi, currentItem.category.en)}
              </span>
              <h3 className="font-bold text-base sm:text-lg mt-0.5">
                {t(currentItem.title.hi, currentItem.title.en)}
              </h3>
              <p className="text-xs sm:text-sm text-amber-100 mt-1">
                {t(currentItem.activity.hi, currentItem.activity.en)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}