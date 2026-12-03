import { business, SITE_URL } from "@/config/business";
import type { Dict } from "@/content/en";
import { href, type Locale } from "./i18n";

/**
 * DrivingSchool (LocalBusiness) structured data. AggregateRating is intentionally omitted:
 * Google ignores self-served review markup for local businesses and it can trigger a manual action.
 */
export function businessSchema(locale: Locale, d: Dict) {
  return {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    "@id": `${SITE_URL}/#business`,
    name: business.name,
    url: `${SITE_URL}${href(locale, "home")}`,
    logo: `${SITE_URL}/brand/logo-on-dark.svg`,
    image: `${SITE_URL}/og/${locale}`,
    telephone: business.phone.e164,
    description: d.meta.home.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    hasMap: business.google.mapsUrl,
    openingHoursSpecification: business.officeHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    knowsLanguage: ["es", "en", "pt", "ar"],
    areaServed: { "@type": "City", name: "North Plainfield, NJ" },
    makesOffer: d.lessons.map((l) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: l.title, description: l.body } })),
    sameAs: [business.google.mapsUrl, business.social.facebook, business.social.instagram].filter(Boolean),
  };
}

export function faqSchema(d: Dict) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
