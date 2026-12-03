"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { LangSwitch } from "./LangSwitch";
import { business } from "@/config/business";
import { href, type Locale } from "@/lib/i18n";

type Nav = { lessons: string; services: string; about: string; reviews: string; book: string };
type Common = { book: string; callUs: string; menu: string; close: string; language: string; languageShort: string; languageLabel: string };

export function Header({ locale, nav, common }: { locale: Locale; nav: Nav; common: Common }) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    setHidden(y > 320 && y > prev && !open);
  });
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const links = [
    { label: nav.lessons, to: href(locale, "lessons") },
    { label: nav.services, to: href(locale, "services") },
    { label: nav.about, to: href(locale, "about") },
    { label: nav.reviews, to: href(locale, "home", "reviews") },
  ];

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${solid || open ? "glass border-b border-white/8" : "border-b border-transparent"}`}>
          <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
            <Link href={href(locale, "home")} className="shrink-0" aria-label="JK Speedy Driving School, home">
              <Logo className="h-[52px] w-auto" priority />
            </Link>
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {links.map((l) => {
                  const active = pathname === l.to;
                  return (
                    <li key={l.to}>
                      <Link
                        href={l.to}
                        aria-current={active ? "page" : undefined}
                        className={`group relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors ${active ? "text-neon" : "text-white/80 hover:text-white"}`}
                      >
                        {l.label}
                        <span className={`absolute inset-x-4 -bottom-0.5 h-[2px] origin-left rounded bg-neon transition-transform duration-500 ease-[var(--ease-out-expo)] ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="flex items-center gap-2.5">
              <a href={business.phone.href} className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white/85 transition-colors hover:text-neon xl:inline-flex">
                <Icon name="phone" className="size-4" />
                {business.phone.display}
              </a>
              <LangSwitch locale={locale} label={common.languageLabel} short={common.languageShort} />
              <Link
                href={href(locale, "book")}
                className="hidden h-10 items-center gap-2 rounded-full bg-neon px-5 font-display text-sm font-bold text-ink transition-shadow duration-500 [font-stretch:112%] hover:shadow-[0_0_0_5px_rgba(1,255,21,.2),0_10px_30px_-6px_rgba(1,255,21,.6)] sm:inline-flex"
              >
                {common.book}
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? common.close : common.menu}
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
              >
                <Icon name={open ? "x" : "menu"} className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-ink pt-[var(--header-h)] lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid-bg absolute inset-0 opacity-30" aria-hidden />
            <nav aria-label="Mobile" className="container-x relative flex h-full flex-col pb-10 pt-8">
              <ul className="space-y-1">
                {[{ label: nav.book, to: href(locale, "book") }, ...links].map((l, i) => (
                  <motion.li key={l.to} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={l.to} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-white/10 py-5 font-display text-4xl font-extrabold text-white [font-stretch:120%]">
                      {l.label}
                      <Icon name="arrow" className="size-6 text-neon flip-rtl" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-3">
                <a href={business.phone.href} className="flex h-14 items-center justify-center gap-2 rounded-full bg-neon font-display font-bold text-ink">
                  <Icon name="phone" className="size-5" /> {business.phone.display}
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
