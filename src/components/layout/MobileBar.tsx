"use client";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { business, waHref } from "@/config/business";
import { href, type Locale } from "@/lib/i18n";

/** Thumb-zone action bar on phones; appears once the hero CTAs have scrolled away. */
export function MobileBar({ locale, t }: { locale: Locale; t: { call: string; whatsapp: string; book: string; whatsappText: string } }) {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 520));
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed inset-x-3 bottom-3 z-40 sm:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="glass grid grid-cols-[1fr_1fr_1.4fr] gap-1.5 rounded-full border border-white/10 p-1.5 shadow-[0_20px_40px_-12px_rgba(0,0,0,.6)]">
            <a href={business.phone.href} className="flex h-12 items-center justify-center gap-1.5 rounded-full text-sm font-semibold text-white">
              <Icon name="phone" className="size-4 text-neon" /> {t.call}
            </a>
            <a href={waHref(t.whatsappText)} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-1.5 rounded-full text-sm font-semibold text-white">
              <Icon name="whatsapp" className="size-4 text-neon" /> {t.whatsapp}
            </a>
            <Link href={href(locale, "book")} className="flex h-12 items-center justify-center rounded-full bg-neon font-display text-sm font-bold text-ink [font-stretch:112%]">
              {t.book}
            </Link>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
