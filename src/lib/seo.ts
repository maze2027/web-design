import type { Metadata } from "next";
import { SITE_URL } from "@/config/business";
import { getDict } from "./dict";
import { href, hreflang, locales, type Locale, type RouteKey } from "./i18n";

export function pageMetadata(locale: Locale, key: Exclude<RouteKey, never>): Metadata {
  const d = getDict(locale);
  const m = d.meta[key];
  const url = `${SITE_URL}${href(locale, key)}`;
  const languages = Object.fromEntries(locales.map((l) => [hreflang[l], `${SITE_URL}${href(l, key)}`]));
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    alternates: { canonical: url, languages: { ...languages, "x-default": `${SITE_URL}${href("en", key)}` } },
    openGraph: {
      type: "website",
      url,
      title: m.title,
      description: m.description,
      siteName: d.meta.siteName,
      locale: locale === "es" ? "es_US" : "en_US",
      images: [{ url: `/og/${locale}`, width: 1200, height: 630, alt: d.meta.siteName }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [`/og/${locale}`] },
  };
}
