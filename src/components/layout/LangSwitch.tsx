"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, routes, type Locale, type RouteKey } from "@/lib/i18n";

export function LangSwitch({ locale, label, short, className = "" }: { locale: Locale; label: string; short: string; className?: string }) {
  const pathname = usePathname() || `/${locale}`;
  const other: Locale = locale === "en" ? "es" : "en";
  const slug = pathname.split("/")[2] ?? "";
  const key = ((Object.keys(routes) as RouteKey[]).find((k) => routes[k][locale] === slug || routes[k].en === slug) ?? "home") as RouteKey;
  const target = href(other, key) + (typeof window !== "undefined" ? window.location.hash : "");
  return (
    <Link
      href={target}
      hrefLang={other}
      lang={other}
      aria-label={label}
      onClick={() => {
        document.cookie = `NEXT_LOCALE=${other};path=/;max-age=31536000;samesite=lax`;
      }}
      className={`inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 px-3.5 font-display text-[0.8rem] font-bold tracking-wider text-white transition-colors hover:border-neon/70 hover:text-neon [font-stretch:120%] ${className}`}
    >
      <span className="size-1.5 rounded-full bg-neon" />
      {short}
    </Link>
  );
}
