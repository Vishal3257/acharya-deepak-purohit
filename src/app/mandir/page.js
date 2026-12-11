"use client";

import Link from "next/link";
import {
  MapPin,
  Train,
  Plane,
  Bus,
  Sparkles,
  Waves,
  Landmark,
  Navigation,
  PhoneCall,
  BookOpen,
  ScrollText,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionTitle from "@/components/shared/SectionTitle";
import { SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

const MANDIR_GALLERY = [
  {
    src: "/images/mandir/nalkheda-mandir.jpg",
    title: {
      hi: "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा",
      en: "Maa Baglamukhi Siddhapeeth, Nalkheda",
    },
  },
  {
    src: "/images/mandir/mandir-view-1.jpg",
    title: {
      hi: "पावन मंदिर प्रांगण एवं दर्शन द्वार",
      en: "Sacred Temple Courtyard & Entrance",
    },
  },
  {
    src: "/images/mandir/mandir-view-2.jpg",
    title: {
      hi: "पुण्य सलिला लखुंदर नदी तट",
      en: "Sacred Lakhundar Riverbank",
    },
  },
  {
    src: "/images/mandir/mandir-view-3.jpg",
    title: {
      hi: "यज्ञशाला एवं वैदिक हवन परिसर",
      en: "Yajnashala & Vedic Havan Arena",
    },
  },
];

const HERITAGE_CARDS = [
  {
    icon: ScrollText,
    tag: { hi: "प्राचीनता एवं काल", en: "Antiquity & Era" },
    title: {
      hi: "यह मंदिर कब का माना जाता है?",
      en: "How Old Is This Temple Believed to Be?",
    },
    desc: {
      hi: "लोकमान्यता और पौराणिक संदर्भों के अनुसार नलखेड़ा स्थित माँ बगलामुखी सिद्धपीठ की साधना-परंपरा द्वापर/महाभारत काल से जुड़ी मानी जाती है। समय-समय पर मंदिर परिसर का जीर्णोद्धार और विस्तार होता रहा है, लेकिन यहाँ की आध्यात्मिक एवं तांत्रिक-वैदिक परंपरा अत्यंत प्राचीन मानी जाती है।",
      en: "According to tradition and Puranic lore, the sadhana heritage of Maa Baglamukhi Siddhapeeth in Nalkheda dates back to the Mahabharata era. While the structures were renovated and expanded over time, its spiritual and Vedic-Tantric tradition is regarded as ancient.",
    },
  },
  {
    icon: BookOpen,
    tag: { hi: "पौराणिक कथा", en: "Mythological Legend" },
    title: {
      hi: "महाभारत कालीन पौराणिक कथा",
      en: "Puranic Story from the Mahabharata Era",
    },
    desc: {
      hi: "पौराणिक मान्यता के अनुसार कौरवों के विरुद्ध धर्मयुद्ध में विजय प्राप्त करने के लिए भगवान श्रीकृष्ण ने युधिष्ठिर को माँ बगलामुखी की आराधना का मार्ग दिखाया। मान्यता है कि इसी पावन स्थल पर विधिपूर्वक पूजन व हवन साधना से पांडवों को धर्म-विजय और संरक्षण का आशीर्वाद प्राप्त हुआ।",
      en: "According to tradition, ahead of the decisive battle against the Kauravas, Lord Krishna guided Yudhishthira to worship Maa Baglamukhi. Devotees believe ritual worship and havan performed here bestowed divine protection and victory for righteousness.",
    },
  },
  {
    icon: Waves,
    tag: { hi: "पवित्र नदी", en: "Sacred River" },
    title: {
      hi: "लखुंदर नदी का महत्व एवं कथा",
      en: "Significance & Lore of Lakhundar River",
    },
    desc: {
      hi: "मंदिर के समीप प्रवाहित होने वाली नदी को स्थानीय परंपरा में लखुंदर (या लक्ष्मण) नदी कहा जाता है। मान्यता है कि वनवास या साधना काल में लक्ष्मण जी से जुड़ा संदर्भ इस नदी के नाम के साथ जोड़ा जाता है। इसके शांत तट पर स्नान, संकल्प और जप-अनुष्ठान को अत्यंत पुण्यकारी माना जाता है।",
      en: "The river flowing beside the temple is locally known as the Lakhundar (or Lakshmana) River, associated in folklore with Lord Lakshmana. Bathing, taking sankalp, and performing mantra japa along its peaceful banks is considered deeply auspicious.",
    },
  },
];

const TRAVEL_ROUTES = [
  {
    icon: Plane,
    mode: { hi: "निकटतम हवाई अड्डा", en: "Nearest Airport" },
    place: {
      hi: "देवी अहिल्याबाई होलकर एयरपोर्ट, इंदौर (~165 किमी)",
      en: "Devi Ahilyabai Holkar Airport, Indore (~165 km)",
    },
    detail: {
      hi: "इंदौर एयरपोर्ट से टैक्सी या बस द्वारा उज्जैन-आगर मार्ग से लगभग 3 से 3.5 घंटे में नलखेड़ा पहुँचा जा सकता है।",
      en: "From Indore Airport, Nalkheda is about 3 to 3.5 hours by taxi or bus via the Ujjain–Agar route.",
    },
  },
  {
    icon: Train,
    mode: { hi: "निकटतम रेलवे स्टेशन", en: "Nearest Railway Stations" },
    place: {
      hi: "उज्जैन जंक्शन (~105 किमी) एवं शाजापुर (~65 किमी)",
      en: "Ujjain Junction (~105 km) & Shajapur (~65 km)",
    },
    detail: {
      hi: "उज्जैन, शाजापुर या कोटा रेलवे स्टेशन उतरकर सड़क मार्ग से सुगमतापूर्वक नलखेड़ा पहुँचा जा सकता है।",
      en: "Devotees can arrive at Ujjain, Shajapur, or Kota railway stations and travel comfortably by road to Nalkheda.",
    },
  },
  {
    icon: Bus,
    mode: { hi: "सड़क मार्ग (Road Connectivity)", en: "Road Connectivity" },
    place: {
      hi: "उज्जैन, आगर-मालवा, इंदौर एवं झालावाड़ से सीधा संपर्क",
      en: "Direct Road Access from Ujjain, Agar-Malwa, Indore & Jhalawar",
    },
    detail: {
      hi: "आगर-मालवा से नलखेड़ा मात्र 35 किमी की दूरी पर स्थित है, जहाँ से नियमित बसें व निजी वाहन उपलब्ध रहते हैं।",
      en: "Nalkheda is just 35 km from Agar-Malwa, with regular buses and private taxis available throughout the day.",
    },
  },
];

export default function MandirPage() {
  const { t } = useLanguage();

  return (
    <div className="overflow-x-hidden">
      <PageHeader
        title={{
          hi: "श्री माँ बगलामुखी सिद्धपीठ, नलखेड़ा",
          en: "Maa Baglamukhi Siddhapeeth, Nalkheda",
        }}
        subtitle={{
          hi: "पावन इतिहास, पौराणिक कथा, लखुंदर नदी तट एवं यात्रा मार्गदर्शन",
          en: "Sacred history, Puranic legend, Lakhundar riverbank, and travel guide",
        }}
        breadcrumbLabel={{ hi: "मंदिर", en: "Mandir" }}
        bgImage="/images/mandir/nalkheda-mandir.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 space-y-14">
        {/* 1. Overview & Temple Photos */}
        <div className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-saffron/60 text-saffron-dark text-xs font-bold">
              <Landmark className="w-3.5 h-3.5" />
              <span>{t("|| प्राचीन सिद्धपीठ महिमा ||", "|| Ancient Siddhapeeth Glory ||")}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl text-maroon-dark">
              {t(
                "त्रिशक्ति स्वरूपा माँ बगलामुखी का पावन धाम",
                "Sacred Abode of Maa Baglamukhi"
              )}
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-stone-800 leading-relaxed">
              {t(
                "मध्यप्रदेश के आगर-मालवा जिले में पुण्य सलिला लखुंदर नदी के तट पर स्थित नलखेड़ा का श्री माँ बगलामुखी मंदिर देश के प्रमुख सिद्धपीठों में प्रतिष्ठित है। यहाँ माँ पीताम्बरा (बगलामुखी) के साथ माँ महालक्ष्मी एवं माँ महासरस्वती के स्वरूप विराजमान हैं।",
                "Located on the banks of the sacred Lakhundar River in Agar-Malwa district of Madhya Pradesh, Maa Baglamukhi Temple in Nalkheda is revered among India's prominent Siddhapeeths, honoring Maa Pitambara alongside Maa Mahalakshmi and Maa Mahasaraswati."
              )}
            </p>

            <p className="text-xs sm:text-sm md:text-base text-stone-700 leading-relaxed">
              {t(
                "श्रद्धालु यहाँ पीले वस्त्र, पीले पुष्प, हल्दी की माला एवं शुद्ध हवन सामग्री अर्पित करके सुख-शांति, बाधा निवारण व मनोकामना पूर्ति के लिए अनुष्ठान कराते हैं।",
                "Devotees offer yellow attire, yellow flowers, turmeric garlands, and pure offerings while performing rituals for peace, protection from obstacles, and fulfillment of vows."
              )}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            {MANDIR_GALLERY.map((item, idx) => (
              <div
                key={idx}
                className="card-lift rounded-2xl overflow-hidden border-2 border-saffron/70 bg-white shadow-sm"
              >
                <div className="h-36 sm:h-44 bg-stone-900 overflow-hidden">
                  <img
                    src={item.src}
                    alt={t(item.title.hi, item.title.en)}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="p-2.5 text-[11px] sm:text-xs font-bold text-maroon-dark text-center bg-cream">
                  {t(item.title.hi, item.title.en)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Antiquity, Puranic Story & Lakhundar River */}
        <div>
          <SectionTitle
            topTag={t("|| इतिहास, कथा एवं नदी महत्व ||", "|| Heritage, Legend & River Lore ||")}
            title={t(
              "मंदिर की प्राचीनता, पौराणिक कथा व लखुंदर नदी",
              "Antiquity, Puranic Story & Lakhundar River"
            )}
            subtitle={t(
              "नलखेड़ा सिद्धपीठ से जुड़ी पारंपरिक धार्मिक मान्यताएं और पवित्र स्थान का परिचय",
              "Traditional lore and sacred significance associated with Nalkheda Siddhapeeth"
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {HERITAGE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="card-lift rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 sm:p-6 shadow-xs space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-maroon text-saffron-light flex items-center justify-center shadow">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-saffron-dark border border-saffron/45">
                    {t(card.tag.hi, card.tag.en)}
                  </span>
                  <h3 className="font-bold text-base sm:text-lg text-maroon-dark">
                    {t(card.title.hi, card.title.en)}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {t(card.desc.hi, card.desc.en)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. How to Reach Nalkheda */}
        <div>
          <SectionTitle
            topTag={t("|| यात्रा मार्गदर्शन ||", "|| Travel Guide ||")}
            title={t("नलखेड़ा कैसे पहुँचें?", "How to Reach Nalkheda?")}
            subtitle={t(
              "वायु, रेल एवं सड़क मार्ग से मंदिर तक पहुँचने की प्रमुख जानकारी",
              "Key routes by air, rail, and road to reach the temple comfortably"
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {TRAVEL_ROUTES.map((route, idx) => {
              const Icon = route.icon;
              return (
                <div
                  key={idx}
                  className="card-lift rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 sm:p-6 shadow-xs space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-maroon text-saffron-light flex items-center justify-center shadow">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-saffron-dark border border-saffron/45">
                    {t(route.mode.hi, route.mode.en)}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-maroon-dark">
                    {t(route.place.hi, route.place.en)}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {t(route.detail.hi, route.detail.en)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Embedded Google Map + CTA */}
        <div className="rounded-2xl overflow-hidden border-2 border-saffron shadow-md bg-white">
          <div className="bg-maroon-dark text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
              <MapPin className="w-4 h-4 text-saffron-light shrink-0" />
              <span>
                {t(
                  SITE_INFO.address,
                  "Maa Baglamukhi Mandir Marg, Nalkheda, Dist. Agar-Malwa, Madhya Pradesh - 465445"
                )}
              </span>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Maa+Baglamukhi+Mandir+Nalkheda+Madhya+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-saffron hover:bg-saffron-light text-maroon-dark font-extrabold px-3 py-1.5 text-xs transition self-start sm:self-auto"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{t("Google Maps में दिशा देखें", "Get Directions")}</span>
            </a>
          </div>

          <div className="w-full h-72 sm:h-96">
            <iframe
              title="Maa Baglamukhi Mandir Nalkheda Map"
              src="https://www.google.com/maps?q=Maa+Baglamukhi+Mandir+Nalkheda+Madhya+Pradesh&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="rounded-2xl bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white border-2 border-saffron p-6 sm:p-8 text-center shadow-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-saffron-light/50 text-saffron-light text-xs font-bold mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t("दर्शन एवं हवन व्यवस्था", "Darshan & Havan Arrangement")}</span>
          </div>
          <h3 className="font-display text-xl sm:text-3xl text-white">
            {t(
              "नलखेड़ा आगमन से पूर्व हवन एवं पूजा की अग्रिम बुकिंग करें",
              "Book Your Havan & Pooja Prior to Visiting Nalkheda"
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
              <span>{t("WhatsApp पर संपर्क करें", "Contact on WhatsApp")}</span>
            </a>
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-saffron text-maroon-dark font-extrabold px-6 py-3 text-xs sm:text-sm shadow w-full sm:w-auto"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t("कॉल करें", "Call Now")}</span>
            </a>
            <Link
              href="/pooja-havan"
              className="inline-flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white border border-amber-200/50 font-bold px-6 py-3 text-xs sm:text-sm w-full sm:w-auto"
            >
              {t("हवन पैकेज देखें →", "View Havan Packages →")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}