import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/business";
import { href, hreflang, locales, routes, type RouteKey } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(routes) as RouteKey[]).flatMap((key) =>
    locales.map((l) => ({
      url: `${SITE_URL}${href(l, key)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: key === "home" ? 1 : key === "privacy" ? 0.2 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((x) => [hreflang[x], `${SITE_URL}${href(x, key)}`])) },
    })),
  );
}
