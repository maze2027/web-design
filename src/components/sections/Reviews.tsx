"use client";
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

export function Reviews({ t, readLabel, reviewsLabel, ratingLabel }: { t: Dict["reviews"]; readLabel: string; reviewsLabel: string; ratingLabel: string }) {
  const track = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: dir * rtl * ((card?.clientWidth ?? 360) + 20), behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <section id="reviews" className="grain section-y relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute -right-40 top-20 size-[36rem] rounded-full bg-neon/10 blur-[150px]" />
      <div className="container-x relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading dark eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} />
          <div className="flex items-center gap-5">
            <div className="text-end">
              <p className="font-display text-7xl font-black leading-none [font-stretch:120%]">{business.google.rating.toFixed(1)}</p>
              <div className="mt-2 flex justify-end gap-0.5 text-neon">
                {Array.from({ length: 5 }, (_, i) => (
                  <motion.span key={i} initial={reduce ? false : { opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 260, damping: 12 }}>
                    <Icon name="star" filled className="size-5" />
                  </motion.span>
                ))}
              </div>
              <p className="mt-1 text-sm text-steel">{business.google.reviewCount} {reviewsLabel} {ratingLabel}</p>
            </div>
          </div>
        </div>

        <ul ref={track} data-lenis-prevent className="mt-14 -mx-[clamp(1.25rem,4vw,2.5rem)] flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,4vw,2.5rem)] gap-5 overflow-x-auto px-[clamp(1.25rem,4vw,2.5rem)] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {t.items.map((r, i) => (
            <motion.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex w-[85vw] max-w-[420px] shrink-0 snap-start flex-col rounded-[var(--radius-card)] border border-white/10 bg-gradient-to-b from-white/[.07] to-white/[.02] p-8 transition-colors duration-500 hover:border-neon/40"
            >
              <Icon name="quote" className="size-10 text-neon/80" />
              <blockquote className="mt-5 flex-1 text-[1.05rem] leading-relaxed text-white/85" lang="en">“{r.text}”</blockquote>
              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <span className="grid size-11 place-items-center rounded-full bg-neon font-display font-black text-ink">{r.name.charAt(0)}</span>
                <div>
                  <p className="font-semibold">{r.name}</p>
                  <p className="flex items-center gap-1.5 text-xs text-steel">
                    <Icon name="google" className="size-3.5" />
                    <span className="flex text-neon">{Array.from({ length: 5 }, (_, k) => <Icon key={k} name="star" filled className="size-3" />)}</span>
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex gap-2">
            {([-1, 1] as const).map((d) => (
              <button key={d} type="button" onClick={() => scroll(d)} aria-label={d === -1 ? "Previous" : "Next"} className="grid size-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-neon hover:text-neon">
                <Icon name="arrow" className={`size-5 ${d === -1 ? "rotate-180" : ""} flip-rtl`} />
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-xs text-steel">{t.note}</p>
            <Button href={business.google.reviewsUrl} variant="ghost-dark" icon="arrow" external>{readLabel}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
