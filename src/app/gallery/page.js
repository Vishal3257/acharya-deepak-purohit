"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Flame,
  MessageCircle,
  PhoneCall,
  Video,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionTitle from "@/components/shared/SectionTitle";
import { SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";

const GALLERY_CATEGORIES = [
  "सभी झलकियां",
  "हवन एवं यज्ञ",
  "विशेष अनुष्ठान",
  "मंदिर दर्शन",
  "आचार्य एवं पूजन",
];

const ALL_GALLERY_ITEMS = [
  {
    id: 1,
    title: "वैदिक हवन कुंड एवं पूजन विधि",
    activity: "हवन कुंड के समक्ष वैदिक मंत्रोच्चार एवं पूजन सामग्री की स्थापना",
    category: "हवन एवं यज्ञ",
    image: "/images/gallery/gallery-1.jpg",
  },
  {
    id: 2,
    title: "मंदिर परिसर एवं श्रद्धालु दर्शन",
    activity: "पीले वस्त्रों में श्रद्धालुगण पावन मंदिर परिसर में दर्शन व अनुष्ठान हेतु उपस्थित",
    category: "मंदिर दर्शन",
    image: "/images/gallery/gallery-2.jpg",
  },
  {
    id: 3,
    title: "प्रज्वलित हवन कुंड एवं आहुति",
    activity: "सजे हुए हवन कुंड में शुद्ध सामग्री व घी के साथ वैदिक आहुति कर्म",
    category: "विशेष अनुष्ठान",
    image: "/images/gallery/gallery-3.jpg",
  },
  {
    id: 4,
    title: "सामूहिक हवन एवं आहुति अनुष्ठान",
    activity: "श्रद्धालुओं द्वारा हवन कुंड के चारों ओर बैठकर मंत्रोच्चार के साथ आहुति",
    category: "हवन एवं यज्ञ",
    image: "/images/gallery/gallery-4.jpg",
  },
  {
    id: 5,
    title: "संकल्प एवं पावन स्वरूप दर्शन",
    activity: "श्रद्धालुओं द्वारा माँ के पावन स्वरूप के साथ संकल्प व आशीर्वाद ग्रहण",
    category: "विशेष अनुष्ठान",
    image: "/images/gallery/gallery-5.jpg",
  },
  {
    id: 6,
    title: "हवन सामग्री तैयारी एवं पूजन व्यवस्था",
    activity: "आसन पर बैठकर हवन कुंड, समिधा व पूजन द्रव्यों की शास्त्रोक्त तैयारी",
    category: "आचार्य एवं पूजन",
    image: "/images/gallery/gallery-6.jpg",
  },
  {
    id: 7,
    title: "मुख्य वैदिक अनुष्ठान एवं यज्ञशाला",
    activity: "नलखेड़ा में शास्त्रोक्त वैदिक मंत्रोच्चार के साथ संपन्न विशेष यज्ञ",
    category: "हवन एवं यज्ञ",
    image: "/images/hero/pandit-havan-hero.jpg",
  },
  {
    id: 8,
    title: "आचार्य दीपक पुरोहित जी — पावन सानिध्य",
    activity: "सिद्धपीठ परिसर में वैदिक अनुष्ठान एवं श्रद्धालु मार्गदर्शन",
    category: "आचार्य एवं पूजन",
    image: "/images/hero/acharya-portrait.jpg",
  },
  {
    id: 9,
    title: "सामान्य हवन — सुख-शांति अनुष्ठान",
    activity: "गृह शांति एवं पारिवारिक समृद्धि हेतु शुद्ध वैदिक सामान्य हवन",
    category: "हवन एवं यज्ञ",
    image: "/images/havan/samanya-havan.jpg",
  },
  {
    id: 10,
    title: "विशेष हवन — मनोकामना एवं ग्रह शांति",
    activity: "विशेष संकल्प, कलश पूजन एवं व्यापार वृद्धि हेतु शास्त्रोक्त हवन",
    category: "विशेष अनुष्ठान",
    image: "/images/havan/vishesh-havan.jpg",
  },
  {
    id: 11,
    title: "महाविशेष हवन (ललिता त्रिपुरसुंदरी)",
    activity: "माँ ललिता त्रिपुरसुंदरी की कृपा व सौभाग्य हेतु भव्य वैदिक महायज्ञ",
    category: "विशेष अनुष्ठान",
    image: "/images/havan/mahavishesh-havan.jpg",
  },
  {
    id: 12,
    title: "विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित)",
    activity: "108 दुर्लभ जड़ी-बूटियों एवं विशेष सामग्री के साथ शत्रु बाधा निवारण हवन",
    category: "विशेष अनुष्ठान",
    image: "/images/havan/lal-mirch-havan.jpg",
  },
  {
    id: 13,
    title: "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा",
    activity: "पावन मंदिर प्रांगण एवं दर्शन स्थल का भव्य दृश्य",
    category: "मंदिर दर्शन",
    image: "/images/mandir/nalkheda-mandir.jpg",
  },
  {
    id: 14,
    title: "मंदिर मुख्य द्वार एवं परिसर झलक",
    activity: "श्रद्धालुओं के दर्शन एवं पूजन हेतु सुसज्जित मंदिर परिसर",
    category: "मंदिर दर्शन",
    image: "/images/mandir/mandir-view-1.jpg",
  },
  {
    id: 15,
    title: "पावन लखुंदर नदी तट एवं प्राकृतिक छटा",
    activity: "मंदिर के समीप प्रवाहित पुण्य सलिला लखुंदर नदी का शांत तट",
    category: "मंदिर दर्शन",
    image: "/images/mandir/mandir-view-2.jpg",
  },
  {
    id: 16,
    title: "यज्ञशाला एवं वैदिक हवन स्थल",
    activity: "विद्वान पुरोहितों द्वारा संपन्न किए जाने वाले अनुष्ठानों की यज्ञशाला",
    category: "आचार्य एवं पूजन",
    image: "/images/mandir/mandir-view-3.jpg",
  },
];

const GALLERY_VIDEOS = [
  {
    id: "video-1",
    title: "वैदिक हवन एवं मंत्रोच्चार — प्रत्यक्ष झलक (भाग 1)",
    desc: "आचार्य दीपक पुरोहित जी द्वारा शास्त्रोक्त विधि से संपन्न हवन एवं आहुति का पावन दृश्य।",
    src: "/videos/havan-video-1.mp4",
    poster: "/images/gallery/gallery-3.jpg",
  },
  {
    id: "video-2",
    title: "विशेष अनुष्ठान एवं मंदिर दर्शन — प्रत्यक्ष झलक (भाग 2)",
    desc: "नलखेड़ा सिद्धपीठ में श्रद्धालुओं के संकल्प, पूजन और अनुष्ठान क्रम की झलक।",
    src: "/videos/havan-video-2.mp4",
    poster: "/images/gallery/gallery-4.jpg",
  },
  {
    id: "video-3",
    title: "यज्ञ एवं पूर्णाहुति साधना — प्रत्यक्ष झलक (भाग 3)",
    desc: "शुद्ध वैदिक मंत्रोच्चार एवं आध्यात्मिक वातावरण में संपन्न हवन साधना की झलक।",
    src: "/videos/havan-video-3.mp4",
    poster: "/images/gallery/gallery-1.jpg",
  },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("सभी झलकियां");
  const [activeIndex, setActiveIndex] = useState(null);

  const visibleItems =
    selectedCategory === "सभी झलकियां"
      ? ALL_GALLERY_ITEMS
      : ALL_GALLERY_ITEMS.filter(
          (item) => item.category === selectedCategory
        );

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
        title="पावन अनुष्ठान एवं दर्शन गैलरी"
        subtitle="वैदिक हवन कुंड, आहुति, मंदिर दर्शन एवं श्रद्धालुओं के अनुष्ठान क्षणों की संपूर्ण झलकियां"
        breadcrumbLabel="Gallery"
        bgImage="/images/gallery/gallery-4.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 space-y-14 md:space-y-16">
        {/* 1. Photo Gallery First */}
        <div className="animate-fade-up">
          <SectionTitle
            topTag="|| संपूर्ण चित्र संग्रह ||"
            title="हवन, मंदिर एवं अनुष्ठान की सभी झलकियां"
            subtitle="प्रत्येक चित्र में संपन्न हो रही वैदिक क्रिया और पावन स्थल का विवरण दिया गया है"
          />

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveIndex(null);
                  }}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    active
                      ? "bg-maroon text-white border-maroon shadow-sm"
                      : "bg-white text-maroon-dark border-saffron/70 hover:bg-amber-100"
                  }`}
                >
                  {cat}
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
                    alt={`${item.title} — ${item.activity}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-saffron-dark border border-saffron/45 mb-2">
                      {item.category}
                    </span>
                    <h2 className="font-bold text-sm sm:text-base text-maroon-dark">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {item.activity}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-saffron/30 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-stone-500">
                      चित्र #{idx + 1}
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
                      <span>बड़ा देखें</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Videos Section Placed at the End */}
        <div className="animate-fade-up-delay-1 rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md">
          <SectionTitle
            topTag="|| प्रत्यक्ष अनुष्ठान वीडियो ||"
            title="हवन एवं अनुष्ठान वीडियो दर्शन"
            subtitle="पावन मंत्रोच्चार, आहुति और मंदिर परिसर की जीवंत झलक देखें"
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
                    आपका ब्राउज़र वीडियो प्लेबैक सपोर्ट नहीं करता।
                  </video>
                </div>

                <div className="p-4 sm:p-5 bg-gradient-to-b from-cream to-cream-card border-t border-saffron/40 flex-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-maroon text-saffron-light mb-2">
                    <Video className="w-3.5 h-3.5" />
                    <span>वीडियो दर्शन</span>
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-maroon-dark">
                    {vid.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {vid.desc}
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
            <span>संकल्प एवं अनुष्ठान सेवा</span>
          </div>
          <h3 className="font-display text-xl sm:text-3xl text-white">
            क्या आप भी वैदिक हवन या विशेष अनुष्ठान करवाना चाहते हैं?
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-amber-100 max-w-2xl mx-auto leading-relaxed">
            {SITE_INFO.name} द्वारा नलखेड़ा में सामान्य हवन, विशेष हवन, महाविशेष हवन एवं विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित) शास्त्रोक्त विधि से संपन्न कराए जाते हैं।
          </p>

          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold px-6 py-3 text-xs sm:text-sm shadow transition w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp पर संपर्क करें</span>
            </a>
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-saffron hover:bg-saffron-light text-maroon-dark font-extrabold px-6 py-3 text-xs sm:text-sm shadow transition w-full sm:w-auto"
            >
              <PhoneCall className="w-4 h-4" />
              <span>कॉल करें ({SITE_INFO.phoneDisplay})</span>
            </a>
            <Link
              href="/pooja-havan"
              className="inline-flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white border border-amber-200/50 font-bold px-6 py-3 text-xs sm:text-sm transition w-full sm:w-auto"
            >
              सभी पैकेज देखें →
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
              aria-label="बंद करें"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-maroon text-white flex items-center justify-center border border-white/30 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-black flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="w-full max-h-[68vh] object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="पिछली फोटो"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-maroon text-white flex items-center justify-center border border-white/30 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="अगली फोटो"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-maroon text-white flex items-center justify-center border border-white/30 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white">
              <span className="text-[11px] font-bold text-saffron-light uppercase tracking-wider">
                {currentItem.category}
              </span>
              <h3 className="font-bold text-base sm:text-lg mt-0.5">
                {currentItem.title}
              </h3>
              <p className="text-xs sm:text-sm text-amber-100 mt-1">
                {currentItem.activity}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}