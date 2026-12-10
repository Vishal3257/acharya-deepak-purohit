import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Users, Flame } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import { HAVAN_PACKAGES } from "@/data/siteData";
import { getPackageBookingUrl } from "@/utils/whatsapp";

export async function generateStaticParams() {
  return HAVAN_PACKAGES.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pkg = HAVAN_PACKAGES.find((item) => item.slug === slug);
  if (!pkg) {
    return { title: "हवन विवरण" };
  }
  return {
    title: `${pkg.title} (${pkg.price})`,
    description: pkg.shortDesc,
  };
}

export default async function HavanDetailPage({ params }) {
  const { slug } = await params;
  const pkg = HAVAN_PACKAGES.find((item) => item.slug === slug);

  if (!pkg) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title={pkg.title}
        subtitle={`${pkg.subtitle} — दक्षिणा / पैकेज: ${pkg.price}`}
        breadcrumbLabel={pkg.title}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="mb-6">
          <Link
            href="/pooja-havan"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-maroon-dark hover:text-saffron-dark transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>सभी हवन पैकेज पर वापस जाएं</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/70 p-6 sm:p-8 shadow-md">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border-2 border-saffron shadow-md bg-white">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-64 sm:h-72 object-cover"
              />
            </div>

            <div className="mt-4 rounded-xl bg-white/95 border border-saffron/60 p-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between border-b border-saffron/25 pb-2">
                <span className="text-stone-600 font-medium">पैकेज मूल्य:</span>
                <span className="text-xl font-extrabold text-maroon">
                  {pkg.price}
                </span>
              </div>
              <div className="flex items-center justify-between text-stone-800">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Clock className="w-4 h-4 text-saffron-dark" />
                  अवधि:
                </span>
                <span className="font-bold">{pkg.duration}</span>
              </div>
              <div className="flex items-center justify-between text-stone-800">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Users className="w-4 h-4 text-saffron-dark" />
                  व्यवस्था:
                </span>
                <span className="font-bold">{pkg.pandits}</span>
              </div>
            </div>

            <a
              href={getPackageBookingUrl(pkg.title, pkg.price)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-maroon-dark to-maroon hover:from-maroon hover:to-maroon-light text-white font-bold py-3.5 px-5 text-sm sm:text-base shadow-md transition"
            >
              <Flame className="w-4 h-4 text-saffron-light" />
              <span>अभी बुक करें ({pkg.price}) →</span>
            </a>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-maroon-dark">
                अनुष्ठान का विवरण
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-stone-800 leading-relaxed">
                {pkg.description}
              </p>
            </div>

            <div className="rounded-xl bg-white/90 border border-saffron/60 p-5">
              <h3 className="font-bold text-base sm:text-lg text-maroon-dark mb-3">
                मुख्य लाभ एवं महत्व
              </h3>
              <ul className="space-y-2.5">
                {pkg.benefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-stone-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-saffron-dark shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white/90 border border-saffron/60 p-5">
              <h3 className="font-bold text-base sm:text-lg text-maroon-dark mb-3">
                हवन एवं पूजन सामग्री व्यवस्था
              </h3>
              <ul className="space-y-2.5">
                {pkg.samagri.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-stone-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}