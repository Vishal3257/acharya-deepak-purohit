"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="relative bg-gradient-to-b from-maroon via-maroon-dark to-[#3b0704] text-amber-100 border-t-4 border-saffron mt-10">
      {/* Top Mantra Ribbon */}
      <div className="bg-maroon-dark/90 border-b border-saffron/40 py-2.5 px-4 text-center">
        <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-saffron-light tracking-wide">
          {SITE_INFO.baglamukhiMantra}
        </p>
      </div>

      {/* Main Footer Content (3 Balanced Columns) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Column 1: Brand & Acharya Intro */}
        <div className="lg:col-span-5 space-y-4">
          <Link href="/" className="inline-flex items-center gap-3">
            {!logoError ? (
              <img
                src="/images/logo.png"
                alt={`${SITE_INFO.name} Logo`}
                onError={() => setLogoError(true)}
                className="w-12 h-12 rounded-full object-cover border-2 border-saffron-light shadow bg-white shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-saffron-light via-saffron to-maroon flex items-center justify-center text-white font-bold text-2xl shadow border-2 border-saffron-light shrink-0">
                ॐ
              </div>
            )}
            <div>
              <p className="font-bold text-lg sm:text-xl text-white leading-tight">
                {SITE_INFO.name}
              </p>
              <p className="text-xs text-saffron-light font-semibold mt-0.5">
                {SITE_INFO.tagline}
              </p>
            </div>
          </Link>

          <p className="text-xs sm:text-sm text-amber-100/95 leading-relaxed">
            {SITE_INFO.location} में शुद्ध एवं वैदिक मंत्रोच्चार के साथ सामान्य हवन, विशेष हवन, महाविशेष ललिता त्रिपुरसुंदरी हवन, विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित) एवं धार्मिक अनुष्ठान सेवा।
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="inline-flex items-center gap-2 rounded-xl bg-saffron hover:bg-saffron-light text-maroon-dark font-extrabold px-4 py-2.5 text-xs shadow transition"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>कॉल करें</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-whatsapp hover:brightness-105 text-white font-bold px-4 py-2.5 text-xs shadow transition"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="font-bold text-sm sm:text-base text-white flex items-center gap-1.5 border-b border-saffron/40 pb-2">
            <Sparkles className="w-4 h-4 text-saffron-light shrink-0" />
            <span>त्वरित लिंक</span>
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1.5 text-amber-100/95 hover:text-saffron-light transition"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-saffron-light shrink-0" />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact & Address */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="font-bold text-sm sm:text-base text-white flex items-center gap-1.5 border-b border-saffron/40 pb-2">
            <Sparkles className="w-4 h-4 text-saffron-light shrink-0" />
            <span>संपर्क एवं पता</span>
          </h3>

          <div className="space-y-3 text-xs sm:text-sm text-amber-100/95">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-saffron-light shrink-0 mt-0.5" />
              <span className="leading-relaxed">{SITE_INFO.address}</span>
            </div>

            <a
              href={`tel:${SITE_INFO.phone}`}
              className="flex items-center gap-2.5 hover:text-saffron-light transition"
            >
              <Phone className="w-4 h-4 text-saffron-light shrink-0" />
              <span>+91 {SITE_INFO.phoneDisplay}</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-saffron-light transition"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>WhatsApp पर सीधा संदेश</span>
            </a>

            <a
              href={`mailto:${SITE_INFO.email}`}
              className="flex items-center gap-2.5 hover:text-saffron-light transition break-all"
            >
              <Mail className="w-4 h-4 text-saffron-light shrink-0" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Prism Infotech Solution Credit (Maroon-Gold Theme) */}
      <div className="border-t border-saffron/45 bg-[#2e0503]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left text-xs text-amber-100">
          <p>{SITE_INFO.copyright}</p>

          <a
            href="https://prisminfotechsolution.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-saffron-light hover:text-white transition"
          >
            <span>Design by Prism Infotech Solution</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </footer>
  );
}