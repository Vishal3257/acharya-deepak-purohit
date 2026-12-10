"use client";

import { useState } from "react";
import { Quote, Star } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import { TESTIMONIALS } from "@/data/siteData";

const AVATAR_IMAGES = [
  "/images/testimonials/devotee-1.jpg",
  "/images/testimonials/devotee-2.jpg",
  "/images/testimonials/devotee-3.jpg",
];

function TestimonialCard({ item, index }) {
  const [imgError, setImgError] = useState(false);
  const avatarSrc = AVATAR_IMAGES[index % AVATAR_IMAGES.length];
  const initial = item.name?.trim()?.charAt(0) || "ॐ";

  return (
    <div className="card-lift rounded-2xl bg-gradient-to-b from-[#fffdf7] to-cream-card border-2 border-saffron/70 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-0.5 text-amber-500">
            {[...Array(5)].map((_, idx) => (
              <Star key={idx} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <Quote className="w-5 h-5 text-saffron/60 shrink-0" />
        </div>

        <p className="text-xs sm:text-sm text-stone-800 leading-relaxed italic">
          &ldquo;{item.review}&rdquo;
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-saffron/35 flex items-center gap-3">
        {!imgError ? (
          <img
            src={avatarSrc}
            alt={item.name}
            onError={() => setImgError(true)}
            className="w-10 h-10 rounded-full object-cover border-2 border-saffron shrink-0 bg-white"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-maroon text-saffron-light border border-saffron flex items-center justify-center font-bold text-sm shrink-0">
            {initial}
          </div>
        )}

        <div className="min-w-0">
          <p className="font-bold text-sm sm:text-base text-maroon-dark truncate">
            {item.name}
          </p>
          <p className="text-xs text-stone-600 truncate">
            {item.city} • {item.anushthan}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SectionTitle
        topTag="|| भक्तों का विश्वास ||"
        title="श्रद्धालुओं के अनुभव"
        subtitle="जिन भक्तों ने वैदिक मंत्रोच्चार एवं शास्त्रोक्त विधि से अनुष्ठान का लाभ लिया"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {TESTIMONIALS.map((item, index) => (
          <TestimonialCard key={item.name} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}