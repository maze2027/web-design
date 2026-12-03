import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { display, body } from "../fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDict } from "@/lib/dict";
import { isLocale, locales } from "@/lib/i18n";
import { businessSchema } from "@/lib/schema";
import { SITE_URL } from "@/config/business";

export const viewport: Viewport = { themeColor: "#ecece8", colorScheme: "dark light" };
export const metadata: Metadata = { metadataBase: new URL(SITE_URL), formatDetection: { telephone: false } };
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  return (
    <html lang={locale} dir="ltr" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-btn bg-neon px-5 py-3 font-semibold text-ink focus:translate-y-0">
          {d.common.skip}
        </a>
        <ScrollProgress />
        <SmoothScroll />
        <Header locale={locale} nav={d.nav} common={d.common} />
        <main id="main">{children}</main>
        <Footer locale={locale} d={d} />
        <MobileBar locale={locale} t={{ call: d.common.call, whatsapp: d.common.whatsapp, book: d.common.book, whatsappText: d.common.whatsappText }} />
        <JsonLd data={businessSchema(locale, d)} />
      </body>
    </html>
  );
}
