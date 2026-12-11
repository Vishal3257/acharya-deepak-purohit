"use client";

import { useState } from "react";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Calendar,
  Sparkles,
  Navigation,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionTitle from "@/components/shared/SectionTitle";
import { HAVAN_PACKAGES, SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

const PACKAGE_LABELS_EN = {
  "samanya-havan": {
    title: "Samanya Havan",
    subtitle: "Peace & Family Prosperity",
  },
  "vishesh-havan": {
    title: "Vishesh Havan",
    subtitle: "Wishes & Graha Shanti",
  },
  "mahavishesh-havan": {
    title: "Mahavishesh Havan (Lalita Tripurasundari)",
    subtitle: "Grand Vedic Mahayajna",
  },
  "lal-mirch-havan": {
    title: "Special Red Chilli Havan (108 Herbs)",
    subtitle: "Obstacle Removal Ritual",
  },
};

export default function ContactPage() {
  const { t, lang } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    gotra: "",
    packageName: "सामान्य हवन (₹2,850)",
    preferredDate: "",
    message: "",
  });

  const [submittedSummary, setSubmittedSummary] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildBookingMessage = (data) => {
    if (lang === "en") {
      return [
        `Namaste Acharya Deepak Purohit Ji, I would like to book a Pooja/Havan.`,
        `• Name: ${data.name || "—"}`,
        `• Mobile: ${data.phone || "—"}`,
        data.gotra ? `• Gotra: ${data.gotra}` : null,
        `• Ritual/Package: ${data.packageName}`,
        data.preferredDate ? `• Preferred Date: ${data.preferredDate}` : null,
        data.message ? `• Sankalp/Message: ${data.message}` : null,
      ]
        .filter(Boolean)
        .join("\n");
    }

    return [
      `नमस्ते ${SITE_INFO.name}, मुझे पूजा/हवन बुकिंग के लिए संपर्क करना है।`,
      `• नाम: ${data.name || "—"}`,
      `• मोबाइल: ${data.phone || "—"}`,
      data.gotra ? `• गोत्र: ${data.gotra}` : null,
      `• अनुष्ठान/पैकेज: ${data.packageName}`,
      data.preferredDate ? `• संभावित तिथि: ${data.preferredDate}` : null,
      data.message ? `• संकल्प/संदेश: ${data.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedMsg = buildBookingMessage(formData);
    const waUrl = getWhatsAppUrl(formattedMsg);

    setSubmittedSummary({
      ...formData,
      waUrl,
    });

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="overflow-x-hidden">
      <PageHeader
        title={{
          hi: "संपर्क एवं अनुष्ठान बुकिंग",
          en: "Contact & Ritual Booking",
        }}
        subtitle={{
          hi: "वैदिक हवन, विशेष अनुष्ठान, शुभ मुहूर्त एवं संकल्प से जुड़ी जानकारी के लिए सीधा संपर्क करें",
          en: "Get in touch directly for Vedic havan, special rituals, auspicious muhurat, and sankalp details",
        }}
        breadcrumbLabel={{ hi: "संपर्क", en: "Contact" }}
        bgImage="/images/hero/pandit-havan-hero.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 space-y-12 md:space-y-16">
        {/* 1. Direct Contact Cards */}
        <div className="animate-fade-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div className="card-lift rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-maroon text-white flex items-center justify-center mb-3 shadow">
                <PhoneCall className="w-5 h-5 text-saffron-light" />
              </div>
              <h2 className="font-bold text-sm sm:text-base text-maroon-dark">
                {t("सीधा कॉल करें", "Call Directly")}
              </h2>
              <p className="mt-1 text-xs text-stone-600">
                {t(
                  "अनुष्ठान एवं मुहूर्त परामर्श हेतु",
                  "For ritual & muhurat consultation"
                )}
              </p>
              <p className="mt-2.5 font-extrabold text-sm sm:text-base text-maroon">
                {SITE_INFO.phoneDisplay}
              </p>
            </div>
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-maroon hover:bg-maroon-dark text-white font-bold py-2.5 px-4 text-xs transition"
            >
              {t("अभी कॉल करें →", "Call Now →")}
            </a>
          </div>

          <div className="card-lift rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-whatsapp text-white flex items-center justify-center mb-3 shadow">
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
              </div>
              <h2 className="font-bold text-sm sm:text-base text-maroon-dark">
                {t("WhatsApp बुकिंग", "WhatsApp Booking")}
              </h2>
              <p className="mt-1 text-xs text-stone-600">
                {t(
                  "नाम, गोत्र व तिथि भेजकर त्वरित सहायता",
                  "Quick support by sharing name, gotra & date"
                )}
              </p>
              <p className="mt-2.5 font-extrabold text-sm sm:text-base text-maroon">
                +{SITE_INFO.whatsappNumber}
              </p>
            </div>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold py-2.5 px-4 text-xs transition"
            >
              {t("WhatsApp पर लिखें →", "Message on WhatsApp →")}
            </a>
          </div>

          <div className="card-lift rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-maroon text-white flex items-center justify-center mb-3 shadow">
                <Mail className="w-5 h-5 text-saffron-light" />
              </div>
              <h2 className="font-bold text-sm sm:text-base text-maroon-dark">
                {t("ईमेल संपर्क", "Email Contact")}
              </h2>
              <p className="mt-1 text-xs text-stone-600">
                {t(
                  "विस्तृत जानकारी या अनुरोध हेतु",
                  "For detailed inquiries or requests"
                )}
              </p>
              <p className="mt-2.5 font-bold text-xs sm:text-sm text-maroon break-all">
                {SITE_INFO.email}
              </p>
            </div>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-amber-100 hover:bg-amber-200 text-maroon-dark border border-saffron font-bold py-2.5 px-4 text-xs transition"
            >
              {t("ईमेल भेजें →", "Send Email →")}
            </a>
          </div>

          <div className="card-lift rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-maroon text-white flex items-center justify-center mb-3 shadow">
                <MapPin className="w-5 h-5 text-saffron-light" />
              </div>
              <h2 className="font-bold text-sm sm:text-base text-maroon-dark">
                {t("पावन स्थान पता", "Sacred Location Address")}
              </h2>
              <p className="mt-1.5 text-xs text-stone-700 leading-relaxed">
                {t(
                  SITE_INFO.address,
                  "Maa Baglamukhi Mandir Marg, Nalkheda, Dist. Agar-Malwa, Madhya Pradesh - 465445"
                )}
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Maa+Baglamukhi+Mandir+Nalkheda+Madhya+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-amber-100 hover:bg-amber-200 text-maroon-dark border border-saffron font-bold py-2.5 px-4 text-xs transition"
            >
              {t("मैप में देखें →", "View on Map →")}
            </a>
          </div>
        </div>

        {/* 2. Booking Form + Guidance Sidebar */}
        <div className="animate-fade-up-delay-1 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-5 sm:p-8 shadow-md">
            <SectionTitle
              topTag={t(
                "|| त्वरित संकल्प एवं बुकिंग अनुरोध ||",
                "|| Quick Sankalp & Booking Request ||"
              )}
              title={t("पूजा एवं हवन बुकिंग फ़ॉर्म", "Pooja & Havan Booking Form")}
              subtitle={t(
                "विवरण भरें — सबमिट करते ही आपका संदेश WhatsApp के माध्यम से तैयार हो जाएगा",
                "Fill in your details — your booking message will be prepared directly on WhatsApp"
              )}
              centered={false}
            />

            {submittedSummary && (
              <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-500/60 p-4 text-xs sm:text-sm text-emerald-950">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold">
                      {t(
                        "बुकिंग विवरण तैयार कर लिया गया है!",
                        "Your booking details are ready!"
                      )}
                    </p>
                    <p className="text-stone-700">
                      {t("पैकेज:", "Package:")}{" "}
                      <strong>{submittedSummary.packageName}</strong> |{" "}
                      {t("नाम:", "Name:")}{" "}
                      <strong>{submittedSummary.name}</strong>
                    </p>
                    <a
                      href={submittedSummary.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-extrabold text-emerald-700 underline pt-1"
                    >
                      {t(
                        "यदि WhatsApp अपने आप न खुले तो यहाँ क्लिक करें →",
                        "Click here if WhatsApp did not open automatically →"
                      )}
                    </a>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-maroon-dark mb-1.5">
                    {t("श्रद्धालु का पूरा नाम *", "Devotee Full Name *")}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("अपना पूरा नाम लिखें", "Enter your full name")}
                    className="w-full rounded-xl bg-white border border-saffron/70 px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-maroon-dark mb-1.5">
                    {t("मोबाइल / WhatsApp नंबर *", "Mobile / WhatsApp Number *")}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t(
                      "10 अंकों का मोबाइल नंबर",
                      "10-digit mobile number"
                    )}
                    className="w-full rounded-xl bg-white border border-saffron/70 px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-maroon-dark mb-1.5">
                    {t("गोत्र (यदि ज्ञात हो)", "Gotra (If Known)")}
                  </label>
                  <input
                    type="text"
                    name="gotra"
                    value={formData.gotra}
                    onChange={handleChange}
                    placeholder={t(
                      "उदा. भारद्वाज, कश्यप, शांडिल्य",
                      "e.g., Bharadwaj, Kashyap, Shandilya"
                    )}
                    className="w-full rounded-xl bg-white border border-saffron/70 px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-maroon-dark mb-1.5">
                    {t("संभावित तिथि / समय", "Preferred Date")}
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-white border border-saffron/70 px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-maroon-dark mb-1.5">
                  {t("हवन / पूजा पैकेज चुनें *", "Select Havan / Pooja Package *")}
                </label>
                <select
                  name="packageName"
                  value={formData.packageName}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-white border border-saffron/70 px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-saffron"
                >
                  {HAVAN_PACKAGES.map((pkg) => {
                    const en = PACKAGE_LABELS_EN[pkg.slug];
                    const titleText = t(pkg.title, en?.title || pkg.title);
                    const subText = t(pkg.subtitle, en?.subtitle || pkg.subtitle);
                    return (
                      <option
                        key={pkg.id}
                        value={`${titleText} (${pkg.price})`}
                      >
                        {titleText} — {pkg.price} ({subText})
                      </option>
                    );
                  })}
                  <option
                    value={t(
                      "विशेष पूजा / अनुष्ठान परामर्श",
                      "Special Pooja / Anushthan Consultation"
                    )}
                  >
                    {t(
                      "विशेष पूजा / अनुष्ठान परामर्श",
                      "Special Pooja / Anushthan Consultation"
                    )}
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-maroon-dark mb-1.5">
                  {t(
                    "संकल्प उद्देश्य या विशेष संदेश",
                    "Sankalp Purpose or Special Message"
                  )}
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t(
                    "अपना संकल्प, निवास स्थान या कोई प्रश्न यहाँ लिखें...",
                    "Write your sankalp intention, city, or any question here..."
                  )}
                  className="w-full rounded-xl bg-white border border-saffron/70 px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-saffron"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-maroon-dark to-maroon hover:from-maroon hover:to-maroon-light text-white font-extrabold py-3.5 px-6 text-xs sm:text-sm shadow-md transition cursor-pointer"
              >
                <Send className="w-4 h-4 text-saffron-light" />
                <span>
                  {t(
                    "WhatsApp पर बुकिंग संदेश भेजें",
                    "Send Booking Message on WhatsApp"
                  )}
                </span>
              </button>
            </form>
          </div>

          {/* Right Info & Sankalp Guide */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-lift rounded-2xl bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark text-white border-2 border-saffron p-6 shadow-md">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-saffron-light/50 text-saffron-light text-xs font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t(SITE_INFO.name, "Acharya Deepak Purohit Ji")}</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-white">
                {t(
                  "संकल्प एवं बुकिंग मार्गदर्शन",
                  "Sankalp & Booking Guidance"
                )}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-amber-100 leading-relaxed">
                {t(
                  `${SITE_INFO.location} में वैदिक मंत्रोच्चार एवं शास्त्रोक्त विधि से हवन व धार्मिक अनुष्ठानों के लिए कृपया निम्नलिखित जानकारी तैयार रखें:`,
                  "For Vedic havan and religious rituals in Nalkheda (M.P.), please keep the following details handy:"
                )}
              </p>

              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-amber-100">
                <li className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-saffron-light shrink-0 mt-0.5" />
                  <span>
                    {t(
                      "अनुष्ठान की संभावित तिथि या शुभ मुहूर्त",
                      "Preferred date or auspicious muhurat for the ritual"
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-saffron-light shrink-0 mt-0.5" />
                  <span>
                    {t(
                      "संकल्प लेने वाले व्यक्ति का नाम, पिता/पति का नाम व गोत्र",
                      "Full name, father/spouse name, and gotra of the person taking sankalp"
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-saffron-light shrink-0 mt-0.5" />
                  <span>
                    {t(
                      "अपेक्षित हवन प्रकार (सामान्य, विशेष, महाविशेष या लाल मिर्च हवन)",
                      "Desired havan type (Samanya, Vishesh, Mahavishesh, or Red Chilli Havan)"
                    )}
                  </span>
                </li>
              </ul>
            </div>

            <div className="card-lift rounded-2xl bg-cream-card border-2 border-saffron/65 p-6 shadow-xs space-y-3">
              <h3 className="font-bold text-base sm:text-lg text-maroon-dark">
                {t("सेवा एवं संपर्क समय", "Service & Consultation Hours")}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {t(
                  "अनुष्ठान एवं दर्शन संबंधी मार्गदर्शन के लिए श्रद्धालु प्रातः से संध्या तक कॉल या WhatsApp के माध्यम से संपर्क कर सकते हैं। विशेष पर्वों व नवरात्रि के दौरान अग्रिम बुकिंग अवश्य कराएं।",
                  "Devotees can reach out via call or WhatsApp from morning to evening for ritual and darshan guidance. Advance booking is recommended during Navratri and special festivals."
                )}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`tel:${SITE_INFO.phone}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-maroon text-white font-bold py-2.5 px-4 text-xs shadow transition"
                >
                  <PhoneCall className="w-4 h-4 text-saffron-light" />
                  <span>{t("कॉल करें", "Call Now")}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-whatsapp text-white font-bold py-2.5 px-4 text-xs shadow transition"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Map Section */}
        <div className="animate-fade-up-delay-2 rounded-2xl overflow-hidden border-2 border-saffron shadow-md bg-white">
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
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-saffron hover:bg-saffron-light text-maroon-dark font-extrabold px-3 py-1.5 text-xs transition self-start sm:self-auto"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{t("Google Maps में खोलें", "Open in Google Maps")}</span>
            </a>
          </div>

          <div className="w-full h-72 sm:h-96">
            <iframe
              title="Nalkheda Location Map"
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
      </section>
    </div>
  );
}