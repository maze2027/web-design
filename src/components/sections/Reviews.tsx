"use client";
import { motion, useReducedMotion } from "motion/react";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

/** Dark masonry wall of Google review excerpts. */
export function Reviews({ t, readLabel, reviewsLabel, ratingLabel }: { t: Dict["reviews"]; readLabel: string; reviewsLabel: string; ratingLabel: string }) {
  const reduce = useReducedMotion();
  return (
    <section id="reviews" className="container-x">
      <div className="on-dark rounded-frame bg-ink px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(3.5rem,7vw,6rem)] text-white">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <p className="kicker">{t.eyebrow}</p>
            </Reveal>
            <h2 className="mt-4 text-h2">
              <SplitWords text={t.title} accent={t.titleAccent} />
            </h2>
          </div>
          <a href={business.google.reviewsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-card bg-ink-2 p-5 transition-colors hover:bg-ink-3">
            <span className="font-display text-[4.2rem] font-semibold leading-none">{business.google.rating.toFixed(1)}</span>
            <span>
              <span className="flex gap-0.5 text-neon">
                {Array.from({ length: 5 }, (_, i) => (
                  <motion.span key={i} initial={reduce ? false : { opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 260, damping: 12 }}>
                    <Icon name="star" filled className="size-5" />
                  </motion.span>
                ))}
              </span>
              <span className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-dark">
                <Icon name="google" className="size-3.5 text-white" />
                {business.google.reviewCount} {reviewsLabel} {ratingLabel}
              </span>
            </span>
          </a>
        </div>

        <ul className="mt-14 gap-3 sm:columns-2 lg:columns-3 [&>li]:mb-3 [&>li]:break-inside-avoid">
          {t.items.map((r, i) => (
            <motion.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-card bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink-3"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neon/12 px-2.5 py-1 text-xs font-semibold text-neon">
                <Icon name="check" className="size-3.5" strokeWidth={2.6} /> {r.tag}
              </span>
              <blockquote className="mt-5 text-[1.05rem] leading-relaxed text-white/90" lang="en">“{r.text}”</blockquote>
              <div className="mt-6 flex items-center gap-3">
                <span aria-hidden className="grid size-10 place-items-center rounded-full bg-paper font-display text-lg font-semibold text-ink">{r.name.charAt(0)}</span>
                <div>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="flex items-center gap-1.5 text-xs text-muted-dark">
                    <span className="flex text-neon" aria-hidden>{Array.from({ length: 5 }, (_, k) => <Icon key={k} name="star" filled className="size-3" />)}</span>
                    Google
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-muted-dark">{t.note}</p>
          <Button href={business.google.reviewsUrl} variant="ghost-dark" external>{readLabel}</Button>
        </div>
      </div>
    </section>
  );
}
