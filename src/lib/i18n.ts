export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Page keys → localized slug. Folders under app/[locale] use the English slug; Spanish slugs are rewrites. */
export const routes = {
  home: { en: "", es: "" },
  lessons: { en: "lessons", es: "clases" },
  services: { en: "services", es: "servicios" },
  about: { en: "about", es: "nosotros" },
  book: { en: "book", es: "reservar" },
  privacy: { en: "privacy", es: "privacidad" },
} as const;
export type RouteKey = keyof typeof routes;

export const href = (locale: Locale, key: RouteKey, hash?: string) => {
  const slug = routes[key][locale];
  return `/${locale}${slug ? `/${slug}` : ""}${hash ? `#${hash}` : ""}`;
};

/** Spanish rewrites/redirects consumed by next.config.ts */
export const esSlugPairs = (Object.keys(routes) as RouteKey[])
  .filter((k) => routes[k].es && (routes[k].es as string) !== routes[k].en)
  .map((k) => ({ en: routes[k].en, es: routes[k].es }));

export const hreflang: Record<Locale, string> = { en: "en-US", es: "es-US" };
