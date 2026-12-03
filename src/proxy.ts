import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/lib/i18n";

/**
 * - "/" → "/en" or "/es" (cookie first, then Accept-Language).
 * - Paths without a locale prefix ("/lessons") → prefixed with the detected locale.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first)) return NextResponse.next();
  const cookie = req.cookies.get("NEXT_LOCALE")?.value;
  const accept = (req.headers.get("accept-language") ?? "").toLowerCase();
  const prefersEs = /^es\b/.test(accept) || /^[^;]*\bes\b/.test(accept.split(",").slice(0, 2).join(","));
  const locale = cookie && isLocale(cookie) ? cookie : prefersEs ? "es" : defaultLocale;
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|og|brand|fonts|favicon.ico|icon|apple-icon|sitemap.xml|robots.txt|manifest.webmanifest|.*\\..*).*)"],
};
