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
  const [raised, setRaised] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setRaised(y > 24);
    setHidden(y > 420 && y > prev && !open);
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
        className="fixed inset-x-0 top-0 z-50 pt-3"
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-x">
          <div
            className={`flex h-[68px] items-center justify-between gap-4 rounded-card bg-paper ps-4 pe-2 transition-shadow duration-500 sm:ps-5 ${
              raised || open ? "shadow-[0_12px_40px_-18px_rgba(20,21,23,.35)]" : "shadow-[0_1px_0_rgba(20,21,23,.04)]"
            }`}
          >
            <Link href={href(locale, "home")} className="shrink-0" aria-label="JK Speedy Driving School, home">
              <Logo variant="light" className="h-11 w-auto" priority />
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
                        className={`rounded-btn px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${active ? "bg-canvas text-ink" : "text-muted hover:text-ink"}`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              <a href={business.phone.href} className="hidden items-center gap-2 px-2 text-[0.95rem] font-semibold text-ink transition-colors hover:text-green-ink xl:inline-flex">
                <Icon name="phone" className="size-4" />
                {business.phone.display}
              </a>
              <LangSwitch locale={locale} label={common.languageLabel} short={common.languageShort} />
              <Link
                href={href(locale, "book")}
                className="group hidden h-[52px] items-center gap-3 rounded-btn bg-neon pe-1.5 ps-4 font-semibold text-ink transition-colors hover:bg-[#3dff4c] sm:inline-flex"
              >
                {common.book}
                <span className="grid size-10 place-items-center rounded-[7px] bg-ink text-neon">
                  <Icon name="arrow" className="size-[18px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 flip-rtl" />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? common.close : common.menu}
                className="grid size-[52px] place-items-center rounded-btn bg-ink text-white lg:hidden"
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
            className="fixed inset-0 z-40 bg-canvas pt-[calc(68px+1.5rem)] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav aria-label="Mobile" className="container-x flex h-full flex-col pb-8 pt-4">
              <ul className="card divide-y divide-line px-5">
                {[...links, { label: nav.book, to: href(locale, "book") }].map((l, i) => (
                  <motion.li key={l.to} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={l.to} onClick={() => setOpen(false)} className="flex items-center justify-between py-5 font-display text-[2rem] font-semibold leading-none text-ink">
                      {l.label}
                      <span className="grid size-9 place-items-center rounded-[7px] bg-ink text-neon">
                        <Icon name="arrow" className="size-4 flip-rtl" />
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto grid grid-cols-2 gap-2">
                <a href={business.phone.href} className="flex h-14 items-center justify-center gap-2 rounded-btn bg-ink font-semibold text-white">
                  <Icon name="phone" className="size-5 text-neon" /> {common.callUs}
                </a>
                <Link href={href(locale, "book")} onClick={() => setOpen(false)} className="flex h-14 items-center justify-center rounded-btn bg-neon font-semibold text-ink">
                  {common.book}
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
