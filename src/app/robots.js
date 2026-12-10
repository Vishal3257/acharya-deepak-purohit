import { SITE_INFO } from "@/data/siteData";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_INFO.siteUrl}/sitemap.xml`,
  };
}