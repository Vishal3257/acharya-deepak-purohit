import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Rozha_One } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";
import { LanguageProvider } from "@/context/LanguageContext";
import { SITE_INFO } from "@/data/siteData";

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
});

const rozhaOne = Rozha_One({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-rozha",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${SITE_INFO.name} | ${SITE_INFO.tagline} - ${SITE_INFO.location}`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description:
    "नलखेड़ा (मध्यप्रदेश) में शुद्ध एवं वैदिक विधियों से सामान्य हवन, विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित), विशेष हवन, महाविशेष ललिता त्रिपुरसुंदरी हवन एवं धार्मिक अनुष्ठान बुकिंग के लिए संपर्क करें।",
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${notoDevanagari.variable} ${rozhaOne.variable} max-w-full overflow-x-clip`}
    >
      <body className="font-hindi bg-cream text-stone-900 antialiased max-w-full overflow-x-clip selection:bg-maroon selection:text-white">
        <LanguageProvider>
          <TopBar />
          <Navbar />
          <main className="min-h-screen max-w-full overflow-x-clip">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}