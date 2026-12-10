import Link from "next/link";
import SectionTitle from "@/components/shared/SectionTitle";
import PackageCard from "@/components/shared/PackageCard";
import { HAVAN_PACKAGES } from "@/data/siteData";

export default function PopularPackages() {
  return (
    <section className="bg-gradient-to-b from-cream-card/70 via-cream to-cream-card/70 border-y-2 border-saffron/50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          title="लोकप्रिय हवन पैकेज"
          subtitle="शुद्ध वैदिक मंत्रोच्चार एवं शास्त्रोक्त विधि से संपन्न प्रमुख हवन अनुष्ठान"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {HAVAN_PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/pooja-havan"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-maroon text-maroon-dark hover:bg-maroon hover:text-white font-bold px-6 py-2.5 text-sm transition"
          >
            <span>सभी हवन एवं अनुष्ठान देखें →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}