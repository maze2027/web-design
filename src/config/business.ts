/**
 * Single source of truth for business facts.
 * Source: JK Speedy's Google Business Profile (read Dec 2026) unless marked [CONFIRM].
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.jkspeedydrivingschool.com").replace(/\/$/, "");
export const SHOW_CONFIRM = process.env.NEXT_PUBLIC_SHOW_CONFIRM !== "false";
export const GHL_CALENDAR_URL = process.env.NEXT_PUBLIC_GHL_CALENDAR_URL || "";

export const business = {
  name: "JK Speedy Driving School",
  phone: { display: "(908) 757-3456", href: "tel:+19087573456", e164: "+19087573456" },
  whatsapp: "19087573456",
  email: null as string | null, // [CONFIRM]
  address: {
    street: "134 Somerset St, 2nd Floor",
    city: "North Plainfield",
    region: "NJ",
    postalCode: "07060",
    oneLine: "134 Somerset St, 2nd Floor, North Plainfield, NJ 07060",
  },
  geo: { lat: 40.6200972, lng: -74.426205 }, // Google Maps pin
  google: {
    rating: 5.0,
    reviewCount: 356,
    placeId: "ChIJV13HUme7w4kRTb2VU4DDnC8",
    mapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJV13HUme7w4kRTb2VU4DDnC8",
    reviewsUrl: "https://search.google.com/local/reviews?placeid=ChIJV13HUme7w4kRTb2VU4DDnC8",
    writeReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJV13HUme7w4kRTb2VU4DDnC8",
  },
  /** Office hours (Google). Lessons run 7 days a week incl. evenings, by appointment. */
  officeHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "20:00" },
  ],
  mvc6Points: "https://www.nj.gov/mvc/license/6pointid.htm",
  social: {
    facebook: null as string | null, // [CONFIRM]
    instagram: null as string | null, // [CONFIRM]
  },
} as const;

export const telHref = business.phone.href;
export const waHref = (text = "") =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  business.name + ", " + business.address.oneLine,
)}&destination_place_id=${business.google.placeId}`;
export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  business.name + ", " + business.address.oneLine,
)}&output=embed`;
