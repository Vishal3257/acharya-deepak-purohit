import Link from "next/link";
import {
  Award,
  Compass,
  Flame,
  HeartHandshake,
  Users,
  Clock,
} from "lucide-react";
import { GALLERY_ITEMS, WHY_CHOOSE_US } from "@/data/siteData";

function renderWhyIcon(iconKey) {
  const cls = "w-5 h-5 text-saffron-dark shrink-0";
  switch (iconKey) {
    case "award":
      return <Award className={cls} />;
    case "compass":
      return <Compass className={cls} />;
    case "flame":
      return <Flame className={cls} />;
    case "heart":
      return <HeartHandshake className={cls} />;
    case "users":
      return <Users className={cls} />;
    default:
      return <Clock className={cls} />;
  }
}

export default function GalleryPreview() {
  const previewPhotos = GALLERY_ITEMS.slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Gallery Intro & Collage */}
        <div className="lg:col-span-6 rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/60 p-5 sm:p-6 shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 text-center sm:text-left">
              <h2 className="font-display text-2xl sm:text-3xl text-maroon-dark">
                हमारी Gallery
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
                दर्शन करें हमारे धार्मिक अनुष्ठानों की झलकियों
              </p>
              <Link
                href="/gallery"
                className="mt-4 inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-maroon-dark to-maroon hover:from-maroon hover:to-maroon-light text-white font-bold px-4 py-2 text-xs sm:text-sm shadow transition"
              >
                <span>सभी फोटो देखें →</span>
              </Link>
            </div>

            <div className="sm:col-span-7 flex items-center justify-center py-2">
              <div className="flex items-center -space-x-4">
                {previewPhotos.map((photo, index) => {
                  const tiltClass =
                    index === 0
                      ? "-rotate-6 z-10"
                      : index === 1
                      ? "rotate-2 z-20 scale-105"
                      : "rotate-6 z-10";
                  return (
                    <div
                      key={photo.id}
                      className={`w-24 sm:w-28 h-32 sm:h-36 rounded-xl overflow-hidden border-2 border-saffron shadow-lg bg-white transition-transform hover:scale-110 hover:z-30 ${tiltClass}`}
                    >
                      <img
                        src={photo.image}
                        alt={photo.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Why Choose Us Grid */}
        <div className="lg:col-span-6 rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/60 p-5 sm:p-6 shadow-md">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl sm:text-3xl text-maroon-dark">
              क्यों चुनें हमें ?
            </h2>
            <div className="mt-1.5 h-[2px] w-24 mx-auto bg-gradient-to-r from-transparent via-saffron to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-xl bg-white/90 border border-saffron/50 px-3.5 py-2.5 shadow-2xs"
              >
                <div className="w-9 h-9 rounded-lg bg-amber-100 border border-saffron/50 flex items-center justify-center shrink-0">
                  {renderWhyIcon(item.icon)}
                </div>
                <div>
                  <p className="font-bold text-xs sm:text-sm text-maroon-dark leading-tight">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-stone-600 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}