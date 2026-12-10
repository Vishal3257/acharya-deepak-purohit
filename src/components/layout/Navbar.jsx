"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-[#fff8eb] via-[#fffdf7] to-[#fff8eb] border-b-2 border-saffron/70 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 md:h-20 flex items-center justify-between gap-2">
        {/* Brand Logo & Title */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2 sm:gap-3 min-w-0"
        >
          {!logoError ? (
            <img
              src="/images/logo.png"
              alt={`${SITE_INFO.name} Logo`}
              onError={() => setLogoError(true)}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-saffron shadow shrink-0 bg-white"
            />
          ) : (
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-saffron-light via-saffron to-maroon flex items-center justify-center text-white font-bold text-lg sm:text-2xl shadow border-2 border-saffron-dark shrink-0">
              ॐ
            </div>
          )}

          <div className="leading-tight truncate">
            <div className="font-bold text-sm sm:text-xl text-maroon-dark truncate">
              {SITE_INFO.name}
            </div>
            <div className="text-[10px] sm:text-xs font-medium text-saffron-dark truncate">
              {SITE_INFO.tagline}
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition whitespace-nowrap ${
                  active
                    ? "bg-maroon text-white shadow-sm"
                    : "text-maroon-dark hover:bg-saffron/15 hover:text-maroon"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Call & WhatsApp Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={`tel:${SITE_INFO.phone}`}
            aria-label="कॉल करें"
            title={`कॉल करें: ${SITE_INFO.phoneDisplay}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-maroon hover:bg-maroon-dark text-white text-xs sm:text-sm font-bold px-2.5 sm:px-3.5 py-2 shadow border border-saffron-light/60 transition"
          >
            <Phone className="w-4 h-4 text-saffron-light shrink-0" />
            <span className="hidden xl:inline">Call</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp पर मैसेज करें"
            title="WhatsApp पर मैसेज करें"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-whatsapp hover:brightness-105 text-white text-xs sm:text-sm font-bold px-2.5 sm:px-3.5 py-2 shadow border border-white/60 transition"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span className="hidden xl:inline">WhatsApp</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-maroon-dark hover:bg-saffron/15 border border-saffron/50"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-cream border-t border-saffron/40 px-4 py-3.5 space-y-1.5 shadow-lg">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-bold transition ${
                  active
                    ? "bg-maroon text-white"
                    : "text-maroon-dark hover:bg-saffron/15"
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          <div className="pt-3 border-t border-saffron/30 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-maroon text-white font-bold py-2.5 px-3 text-xs"
            >
              <Phone className="w-4 h-4 text-saffron-light" />
              <span>कॉल करें</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-whatsapp text-white font-bold py-2.5 px-3 text-xs"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}