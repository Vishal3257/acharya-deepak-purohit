import Link from "next/link";
import {
  MapPin,
  Flame,
  Sparkles,
  Compass,
  Clock,
  ShieldCheck,
  PhoneCall,
  MessageCircle,
  BookOpen,
  History,
  Waves,
  Train,
  Plane,
  Car,
  HelpCircle,
  Navigation,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionTitle from "@/components/shared/SectionTitle";
import { SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";

export const metadata = {
  title: `माँ बगलामुखी मंदिर नलखेड़ा — इतिहास, रहस्य एवं मार्ग (${SITE_INFO.location})`,
  description:
    "नलखेड़ा (मध्यप्रदेश) स्थित प्राचीन माँ बगलामुखी सिद्धपीठ का इतिहास, निर्माण कथा, लखुंदर नदी का महत्व, हवन-अनुष्ठान एवं पहुँचने का मार्ग।",
};

const MANDIR_GALLERY = [
  {
    src: "/images/mandir/mandir-view-1.jpg",
    title: "पावन मंदिर परिसर एवं मुख्य द्वार",
    subtitle: "श्रद्धालुओं की आस्था का प्रमुख केंद्र",
  },
  {
    src: "/images/mandir/mandir-view-2.jpg",
    title: "लखुंदर नदी तट एवं पावन वातावरण",
    subtitle: "मंदिर के समीप प्रवाहित पुण्य सलिला नदी",
  },
  {
    src: "/images/mandir/mandir-view-3.jpg",
    title: "वैदिक यज्ञशाला एवं हवन स्थल",
    subtitle: "शास्त्रोक्त विधि से विशेष अनुष्ठान",
  },
];

const WHY_DEVOTEES_VISIT = [
  {
    icon: Flame,
    title: "शत्रु बाधा एवं न्यायालयीन विजय",
    desc: "माँ बगलामुखी को स्तंभन शक्ति की अधिष्ठात्री देवी माना जाता है। अज्ञात भय, विरोधियों की बाधा और कानूनी विवादों से मुक्ति के लिए भक्त यहाँ विशेष अनुष्ठान करवाते हैं।",
  },
  {
    icon: Sparkles,
    title: "विशेष लाल मिर्च एवं जड़ी-बूटी हवन",
    desc: "नलखेड़ा सिद्धपीठ में पीली सामग्री, हल्दी और विशेष लाल मिर्च व 108 जड़ी-बूटियों से किए जाने वाले वैदिक हवन का अत्यंत प्रभावशाली महत्व माना गया है।",
  },
  {
    icon: ShieldCheck,
    title: "परिवार की रक्षा एवं मनोकामना सिद्धि",
    desc: "नकारात्मक ऊर्जा के निवारण, व्यापारिक उन्नति, स्वास्थ्य और परिवार की सुख-समृद्धि के संकल्प लेकर देश-भर से श्रद्धालु यहाँ दर्शन करने आते हैं।",
  },
  {
    icon: BookOpen,
    title: "साधना एवं मंत्र सिद्धि की भूमि",
    desc: "नवरात्रि और विशेष पर्वों पर यहाँ साधक, संत और गृहस्थ श्रद्धालु वैदिक मंत्रोच्चार एवं अनुष्ठान के लिए एकत्रित होते हैं।",
  },
];

const TRAVEL_ROUTES = [
  {
    icon: Car,
    mode: "सड़क मार्ग (By Road)",
    details:
      "उज्जैन से लगभग 100 किमी, इंदौर से लगभग 155 किमी और आगर-मालवा से मात्र 35 किमी की दूरी पर स्थित है। उज्जैन, इंदौर, शाजापुर व आगर से नियमित बस एवं टैक्सी सुविधा उपलब्ध है।",
  },
  {
    icon: Train,
    mode: "रेल मार्ग (By Train)",
    details:
      "निकटतम प्रमुख रेलवे स्टेशन उज्जैन जंक्शन (लगभग 100 किमी), शाजापुर (लगभग 65 किमी) और झालावाड़/भवानी मंडी हैं। स्टेशन से टैक्सी या बस द्वारा आसानी से नलखेड़ा पहुँचा जा सकता है।",
  },
  {
    icon: Plane,
    mode: "वायु मार्ग (By Air)",
    details:
      "निकटतम हवाई अड्डा देवी अहिल्याबाई होलकर एयरपोर्ट, इंदौर (लगभग 160 किमी) है, जहाँ से कैब या बस द्वारा लगभग 3 से 3.5 घंटे में मंदिर पहुँचा जा सकता है।",
  },
];

export default function MandirPage() {
  return (
    <div className="overflow-x-hidden">
      <PageHeader
        title="माँ बगलामुखी मंदिर, नलखेड़ा"
        subtitle={`${SITE_INFO.location} — प्राचीन सिद्धपीठ का इतिहास, रहस्य, लखुंदर नदी का महत्व एवं यात्रा मार्ग`}
        breadcrumbLabel="Mandir"
        bgImage="/images/mandir/nalkheda-mandir.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 space-y-12 md:space-y-16">
        {/* 1. Main Mandir Overview */}
        <div className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md">
          <div className="lg:col-span-6">
            <div className="animate-glow card-lift rounded-2xl overflow-hidden border-2 border-saffron bg-white">
              <div className="relative overflow-hidden">
                <img
                  src="/images/mandir/nalkheda-mandir.jpg"
                  alt="माँ बगलामुखी मंदिर नलखेड़ा मध्यप्रदेश"
                  className="w-full h-64 sm:h-80 md:h-96 object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-xs text-amber-100 border border-saffron-light/60 px-3 py-1 text-[11px] font-bold">
                  <MapPin className="w-3.5 h-3.5 text-saffron-light" />
                  <span>{SITE_INFO.location}</span>
                </span>
              </div>
              <div className="bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white text-center py-3 px-4">
                <p className="text-xs sm:text-sm font-bold text-amber-100">
                  {SITE_INFO.address}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <SectionTitle
              topTag="|| विश्व प्रसिद्ध सिद्धपीठ ||"
              title="नलखेड़ा धाम का धार्मिक महत्व"
              centered={false}
            />

            <p className="text-stone-800 text-xs sm:text-base leading-relaxed">
              मध्यप्रदेश के आगर-मालवा जिले में स्थित <strong>नलखेड़ा</strong> माँ पीताम्बरा (बगलामुखी) के प्राचीन एवं जाग्रत सिद्धपीठ के रूप में देश-भर में विख्यात है। यह स्थल वैदिक और तांत्रिक साधना, हवन तथा संकल्प अनुष्ठानों का प्रमुख केंद्र है।
            </p>

            <p className="mt-3 text-stone-700 text-xs sm:text-base leading-relaxed">
              मान्यता है कि यहाँ सच्चे मन से किए गए वैदिक हवन और माँ के दर्शन से बड़े से बड़े संकट, बाधा और भय का निवारण होता है। यहाँ <strong>{SITE_INFO.name}</strong> द्वारा शास्त्रोक्त विधि से सभी अनुष्ठान संपन्न कराए जाते हैं।
            </p>

            <div className="mt-4 rounded-xl bg-amber-100/80 border border-saffron/50 p-3.5 text-xs sm:text-sm text-maroon-dark space-y-1.5">
              <div className="flex items-center gap-2 font-bold">
                <Clock className="w-4 h-4 text-saffron-dark shrink-0" />
                <span>दर्शन समय: प्रातः आरती से शयन आरती तक (पर्वों पर विशेष दर्शन)</span>
              </div>
              <div className="flex items-center gap-2 font-bold">
                <Flame className="w-4 h-4 text-saffron-dark shrink-0" />
                <span>प्रमुख अनुष्ठान: सामान्य हवन, विशेष हवन, लाल मिर्च हवन व महाविशेष हवन</span>
              </div>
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
                <span>WhatsApp पर पूछें</span>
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

        {/* 2. More Mandir Photos Gallery */}
        <div className="animate-fade-up-delay-1">
          <SectionTitle
            topTag="|| पावन दर्शन झलक ||"
            title="मंदिर परिसर एवं आसपास के दृश्य"
            subtitle="नलखेड़ा सिद्धपीठ, लखुंदर नदी तट और वैदिक यज्ञशाला की पावन झलकियां"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {MANDIR_GALLERY.map((photo) => (
              <div
                key={photo.title}
                className="card-lift rounded-2xl overflow-hidden bg-white border-2 border-saffron/65 shadow-sm"
              >
                <div className="relative h-56 sm:h-64 overflow-hidden bg-amber-50">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-4 bg-gradient-to-b from-cream to-cream-card border-t border-saffron/40">
                  <h3 className="font-bold text-sm sm:text-base text-maroon-dark">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-stone-700 mt-1">{photo.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. History, Construction & Mystery (कब निर्माण हुआ, कितना पुराना है, रहस्य) */}
        <div className="animate-fade-up-delay-1 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div className="card-lift rounded-2xl bg-gradient-to-br from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 sm:p-7 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon text-saffron-light text-xs font-bold mb-3">
              <History className="w-4 h-4" />
              <span>निर्माण एवं प्राचीन इतिहास</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-maroon-dark">
              मंदिर का निर्माण कब हुआ और यह कितना पुराना है?
            </h3>
            <p className="mt-3 text-xs sm:text-sm md:text-base text-stone-800 leading-relaxed">
              धार्मिक मान्यताओं एवं ऐतिहासिक विवरणों के अनुसार यह सिद्धपीठ <strong>महाभारत काल</strong> से जुड़ा अत्यंत प्राचीन स्थल माना जाता है। किंवदंती है कि महाभारत युद्ध में विजय प्राप्त करने के लिए भगवान श्रीकृष्ण के मार्गदर्शन में <strong>युधिष्ठिर</strong> ने यहाँ माँ बगलामुखी की आराधना की थी।
            </p>
            <p className="mt-3 text-xs sm:text-sm md:text-base text-stone-700 leading-relaxed">
              ऐतिहासिक रूप से वर्तमान मंदिर संरचना का जीर्णोद्धार एवं विकास 19वीं शताब्दी (सन् 1815 के आसपास) में स्थानीय श्रद्धालुओं व आगर के तत्कालीन शासकों के सहयोग से हुआ, जबकि यहाँ की मूल प्रतिमा स्वयंभू एवं अत्यंत प्राचीन मानी जाती है।
            </p>
          </div>

          <div className="card-lift rounded-2xl bg-gradient-to-br from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 sm:p-7 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon text-saffron-light text-xs font-bold mb-3">
              <HelpCircle className="w-4 h-4" />
              <span>सिद्धपीठ का रहस्य एवं विशेषता</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-maroon-dark">
              मंदिर का रहस्य और अलौकिक मान्यताएं
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs sm:text-sm md:text-base text-stone-800 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-saffron-dark font-bold mt-0.5">✦</span>
                <span>
                  <strong>त्रिशक्ति स्वरूप:</strong> यहाँ एक ही स्थान पर माँ बगलामुखी के साथ महालक्ष्मी और महासरस्वती के दिव्य स्वरूपों का संगम माना जाता है।
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-saffron-dark font-bold mt-0.5">✦</span>
                <span>
                  <strong>श्मशान एवं नदी का संयोग:</strong> मंदिर के एक ओर कल-कल बहती लखुंदर नदी और समीप शांत तपोभूमि होने से यह तंत्र-मंत्र व वैदिक साधना के लिए दुर्लभ सिद्धपीठ बनता है।
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-saffron-dark font-bold mt-0.5">✦</span>
                <span>
                  <strong>पीताम्बरा रंग का महत्व:</strong> माँ को पीला रंग अत्यंत प्रिय है, इसलिए पूजा में हल्दी, पीले पुष्प, पीले वस्त्र और विशेष हवन सामग्री अर्पित की जाती है।
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 4. Lakhundar River Significance */}
        <div className="animate-fade-up-delay-2 rounded-2xl bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white border-2 border-saffron p-6 sm:p-8 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-saffron-light/50 text-saffron-light text-xs font-bold mb-3">
                <Waves className="w-4 h-4" />
                <span>पुण्य सलिला लखुंदर नदी</span>
              </div>
              <h3 className="font-display text-xl sm:text-3xl text-white">
                मंदिर के पास बहने वाली लखुंदर नदी का क्या महत्व है?
              </h3>
              <p className="mt-3 text-xs sm:text-sm md:text-base text-amber-100 leading-relaxed">
                माँ बगलामुखी मंदिर के ठीक समीप से <strong>लखुंदर (लक्ष्मण) नदी</strong> प्रवाहित होती है। शास्त्रों और स्थानीय परंपरा के अनुसार किसी भी सिद्धपीठ के निकट उत्तर या पूर्व वाहिनी नदी का होना अत्यंत शुभ एवं ऊर्जावान माना जाता है।
              </p>
              <p className="mt-2.5 text-xs sm:text-sm md:text-base text-amber-100/90 leading-relaxed">
                श्रद्धालु हवन और पूजन से पूर्व लखुंदर नदी के पावन जल से आचमन व शुद्धि करते हैं। नदी तट की शीतल और शांत ऊर्जा ध्यान, मंत्र जप और संकल्प की एकाग्रता को कई गुना बढ़ा देती है।
              </p>
            </div>

            <div className="lg:col-span-4 rounded-xl bg-black/25 border border-saffron-light/40 p-5 space-y-2.5 text-xs sm:text-sm text-amber-100">
              <p className="font-bold text-saffron-light text-sm sm:text-base">
                नदी तट की प्रमुख मान्यताएं:
              </p>
              <p>• अनुष्ठान से पूर्व आचमन व शुद्धि का विशेष महत्व</p>
              <p>• शांत तट पर मंत्र जप व ध्यान से मानसिक शांति</p>
              <p>• पर्वों एवं अमावस्या/नवरात्रि पर दीपदान की परंपरा</p>
            </div>
          </div>
        </div>

        {/* 5. Why People Come Here */}
        <div>
          <SectionTitle
            topTag="|| श्रद्धा एवं विश्वास ||"
            title="श्रद्धालु यहाँ क्यों आते हैं?"
            subtitle="देश-विदेश से भक्त अपनी मनोकामना और संकल्प सिद्धि के लिए नलखेड़ा धाम पधारते हैं"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {WHY_DEVOTEES_VISIT.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="card-lift rounded-2xl bg-cream-card border-2 border-saffron/65 p-5 shadow-xs flex flex-col"
                >
                  <div className="w-10 h-10 rounded-xl bg-maroon text-white flex items-center justify-center mb-3.5 shadow">
                    <Icon className="w-5 h-5 text-saffron-light" />
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-maroon-dark">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6. How to Reach & Google Map */}
        <div className="rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md space-y-7">
          <SectionTitle
            topTag="|| यात्रा मार्गदर्शन ||"
            title="मंदिर आने-जाने का रास्ता एवं लोकेशन मैप"
            subtitle="सड़क, रेल और वायु मार्ग द्वारा नलखेड़ा पहुँचने की संपूर्ण जानकारी"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {TRAVEL_ROUTES.map((route) => {
              const Icon = route.icon;
              return (
                <div
                  key={route.mode}
                  className="card-lift rounded-xl bg-white/95 border border-saffron/60 p-5 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-9 h-9 rounded-lg bg-maroon text-white flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-saffron-light" />
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-maroon-dark">
                      {route.mode}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {route.details}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-2xl overflow-hidden border-2 border-saffron shadow-md bg-white">
            <div className="bg-maroon-dark text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                <Compass className="w-4 h-4 text-saffron-light shrink-0" />
                <span>Maa Baglamukhi Mandir, Nalkheda, Madhya Pradesh 465445</span>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Maa+Baglamukhi+Mandir+Nalkheda+Madhya+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-saffron hover:bg-saffron-light text-maroon-dark font-extrabold px-3 py-1.5 text-xs transition self-start sm:self-auto"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Google Maps में खोलें</span>
              </a>
            </div>

            <div className="w-full h-72 sm:h-96">
              <iframe
                title="Maa Baglamukhi Mandir Nalkheda Location Map"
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

          <div className="text-center pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold px-6 py-3 text-xs sm:text-sm shadow transition"
            >
              हवन एवं दर्शन मार्गदर्शन के लिए संपर्क करें →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}