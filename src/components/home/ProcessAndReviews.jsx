import { Star, Sparkles } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import { ANUSHTHAN_STEPS, TESTIMONIALS } from "@/data/siteData";

export default function ProcessAndReviews() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 md:pb-16 space-y-12 md:space-y-16">
      {/* 3-Step Sankalp & Anushthan Process */}
      <div className="rounded-2xl bg-gradient-to-br from-[#fffdf7] via-cream to-cream-card border-2 border-saffron/65 p-5 sm:p-8 shadow-md">
        <SectionTitle
          topTag="|| सरल अनुष्ठान प्रक्रिया ||"
          title="पूजा एवं हवन कैसे संपन्न होता है?"
          subtitle="संपर्क से लेकर वैदिक पूर्णाहुति तक संपूर्ण मार्गदर्शन"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {ANUSHTHAN_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl bg-white/95 border border-saffron/60 p-5 shadow-2xs relative"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon text-saffron-light font-extrabold text-xs mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>चरण {item.step}</span>
              </div>
              <h3 className="font-bold text-base sm:text-lg text-maroon-dark">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bhakt Anubhav / Testimonials */}
      <div>
        <SectionTitle
          topTag="|| भक्तों का विश्वास ||"
          title="श्रद्धालुओं के अनुभव"
          subtitle="जिन भक्तों ने वैदिक मंत्रोच्चार एवं शास्त्रोक्त विधि से अनुष्ठान का लाभ लिया"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl bg-gradient-to-b from-cream-card to-cream border-2 border-saffron/65 p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-saffron-dark mb-3">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
                  “{item.review}”
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-saffron/35">
                <p className="font-bold text-sm text-maroon-dark">{item.name}</p>
                <p className="text-xs text-stone-600">
                  {item.city} • {item.anushthan}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}