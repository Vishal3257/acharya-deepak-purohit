import HeroSection from "@/components/home/HeroSection";
import CategoryStrip from "@/components/home/CategoryStrip";
import AboutPreview from "@/components/home/AboutPreview";
import PopularPackages from "@/components/home/PopularPackages";
import ProcessAndReviews from "@/components/home/ProcessAndReviews";
import GalleryPreview from "@/components/home/GalleryPreview";
import { SITE_INFO } from "@/data/siteData";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ReligiousOrganization",
    name: SITE_INFO.name,
    alternateName: SITE_INFO.englishName,
    description:
      "शुद्ध एवं वैदिक विधियों से सामान्य हवन, विशेष लाल मिर्च हवन, विशेष हवन एवं महाविशेष हवन बुकिंग सेवा।",
    telephone: `+91-${SITE_INFO.phone}`,
    email: SITE_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_INFO.address,
      addressLocality: "Nalkheda",
      addressRegion: "Madhya Pradesh",
      postalCode: "465445",
      addressCountry: "IN",
    },
  };

  return (
    <div className="overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <CategoryStrip />
      <AboutPreview />
      <PopularPackages />
      <GalleryPreview />
      <ProcessAndReviews />
    </div>
  );
}