"use client";

import { getWhatsAppUrl } from "@/utils/whatsapp";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp पर संपर्क करें"
      title="WhatsApp पर सीधा संपर्क करें"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-whatsapp text-white flex items-center justify-center shadow-xl border-2 border-white hover:scale-105 active:scale-95 transition-transform"
    >
      <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
    </a>
  );
}