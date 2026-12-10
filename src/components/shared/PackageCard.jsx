import Link from "next/link";
import { getPackageBookingUrl } from "@/utils/whatsapp";

export default function PackageCard({ pkg }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-gradient-to-b from-cream-card to-cream border-2 border-saffron/70 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div>
        <div className="relative h-44 sm:h-48 w-full overflow-hidden border-b-2 border-saffron/60 bg-maroon-dark/10">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <span className="absolute bottom-2 left-2 right-2 text-center text-xs font-semibold text-amber-100 bg-maroon-dark/80 backdrop-blur-[2px] py-1 px-2 rounded-md border border-saffron/40">
            {pkg.subtitle}
          </span>
        </div>

        <div className="p-4 text-center">
          <h3 className="font-bold text-lg sm:text-xl text-maroon-dark leading-snug">
            {pkg.title}
          </h3>
          <p className="mt-1.5 text-2xl font-extrabold text-maroon tracking-tight">
            {pkg.price}
          </p>
          <p className="mt-2 text-xs sm:text-sm text-stone-700 line-clamp-2 leading-relaxed">
            {pkg.shortDesc}
          </p>
        </div>
      </div>

      <div className="px-4 pb-4 pt-1 flex flex-col gap-2">
        <a
          href={getPackageBookingUrl(pkg.title, pkg.price)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-maroon-dark to-maroon hover:from-maroon hover:to-maroon-light text-white font-bold py-2.5 px-4 text-sm shadow transition cursor-pointer"
        >
          <span>बुक करें →</span>
        </a>
        <Link
          href={`/pooja-havan/${pkg.slug}`}
          className="w-full inline-flex items-center justify-center rounded-lg border border-saffron-dark/50 bg-white/80 hover:bg-saffron/15 text-maroon-dark font-semibold py-1.5 px-3 text-xs transition"
        >
          विवरण एवं विधि देखें
        </Link>
      </div>
    </article>
  );
}