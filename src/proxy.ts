import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/lib/i18n";

/**
 * English first: "/" and unprefixed paths go to English.
 * The only exception is a visitor who picked Spanish with the language toggle (NEXT_LOCALE cookie).
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first)) return NextResponse.next();
  const cookie = req.cookies.get("NEXT_LOCALE")?.value;
  const locale = cookie && isLocale(cookie) ? cookie : defaultLocale;
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|og|brand|fonts|favicon.ico|icon|apple-icon|sitemap.xml|robots.txt|manifest.webmanifest|.*\\..*).*)"],
};
