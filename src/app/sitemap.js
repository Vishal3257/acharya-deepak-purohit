import { HAVAN_PACKAGES, SITE_INFO } from "@/data/siteData";

export default function sitemap() {
  const baseUrl = SITE_INFO.siteUrl;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/mandir",
    "/pooja-havan",
    "/gallery",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const packageRoutes = HAVAN_PACKAGES.map((pkg) => ({
    url: `${baseUrl}/pooja-havan/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...packageRoutes];
}