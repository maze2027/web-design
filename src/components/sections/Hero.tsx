"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SplitWords } from "@/components/motion/SplitWords";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Road } from "@/components/ui/Road";
import { Gauge } from "./Gauge";
import { business } from "@/config/business";

type HeroT = {
  promo: string;
  eyebrow: string;
  line1: string;
  line2pre: string;
  line2accent: string;
  sub: string;
  gauge: { label: string; done: string };
  chips: string[];
};

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ t, bookHref, bookLabel, callLabel, ratingLabel, reviewsLabel, ownership }: {
  t: HeroT;
  bookHref: string;
  bookLabel: string;
  callLabel: string;
  ratingLabel: string;
  reviewsLabel: string;
  ownership: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);
  const gaugeY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section ref={ref} className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pb-20 pt-[calc(var(--header-h)+2.5rem)] text-white">
      {/* glows */}
      <div aria-hidden className="absolute -left-40 top-10 -z-10 size-[42rem] rounded-full bg-neon/12 blur-[140px]" />
      <div aria-hidden className="absolute -right-40 bottom-0 -z-10 size-[36rem] rounded-full bg-green-deep/20 blur-[140px]" />
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-[.18] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <Road className="-z-10 h-[42%]" />

      <div className="container-x">
        <motion.div style={{ y, opacity }}>
          <motion.a
            {...fade(0.05)}
            href="#offers"
            className="group mb-6 flex w-fit max-w-full items-center gap-2.5 rounded-full border border-neon/40 bg-neon/10 py-1.5 pe-4 ps-1.5 text-sm font-semibold text-white transition-colors hover:bg-neon/20"
          >
            <span className="rounded-full bg-neon px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-ink">Promo</span>
            {t.promo}
            <Icon name="arrow" className="size-4 text-neon transition-transform group-hover:translate-x-1 flip-rtl" />
          </motion.a>
          <motion.p {...fade(0.1)} className="eyebrow text-neon">{t.eyebrow}</motion.p>
          <h1 className="mt-6 text-hero">
            <span className="block text-white">
              <SplitWords text={t.line1} onView={false} delay={0.2} />
            </span>
            <span className="block">
              <SplitWords text={t.line2pre} onView={false} delay={0.45} />{" "}
              <span className="glow"><SplitWords text="" accent={t.line2accent} onView={false} delay={0.55} /></span>
            </span>
          </h1>
        </motion.div>
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1.3fr_1fr] xl:grid-cols-[1.5fr_1fr]">
        <motion.div style={{ y, opacity }}>
          <motion.p {...fade(0.8)} className="max-w-xl text-lead text-white/75">{t.sub}</motion.p>
          <motion.div {...fade(0.95)} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={bookHref} size="lg">{bookLabel}</Button>
            <Button href={business.phone.href} variant="ghost-dark" icon="phone" size="lg">
              {callLabel} {business.phone.display}
            </Button>
          </motion.div>
          <motion.div {...fade(1.1)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={business.google.reviewsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-white">
                <Icon name="google" className="size-5 text-ink" />
              </span>
              <span>
                <span className="flex items-center gap-1 text-neon">
                  {Array.from({ length: 5 }, (_, i) => (
                    <motion.span key={i} initial={reduce ? false : { scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 1.3 + i * 0.08, type: "spring", stiffness: 300, damping: 14 }}>
                      <Icon name="star" filled className="size-4" />
                    </motion.span>
                  ))}
                  <b className="ms-1.5 text-white">{business.google.rating.toFixed(1)}</b>
                </span>
                <span className="text-sm text-white/65 group-hover:text-white">
                  {business.google.reviewCount} {reviewsLabel} {ratingLabel}
                </span>
              </span>
            </a>
            <span className="hidden h-10 w-px bg-white/15 sm:block" />
            <span className="text-sm font-semibold uppercase tracking-wider text-white/65">{ownership}</span>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: gaugeY }} className="relative mx-auto w-full max-w-[360px] lg:me-0">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.4, delay: 0.4, ease }}
            className="relative rounded-[36px] border border-white/10 bg-gradient-to-b from-white/[.07] to-white/[.02] p-7 pb-8 shadow-[0_40px_120px_-30px_rgba(1,255,21,.35)] backdrop-blur-md"
          >
            <div className="absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-neon to-transparent" />
            <Gauge label={t.gauge.label} done={t.gauge.done} />
            <ul className="mt-6 flex flex-wrap justify-center gap-2">
              {t.chips.map((c, i) => (
                <motion.li
                  key={c}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 + i * 0.1, duration: 0.6, ease }}
                  className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/85"
                >
                  <Icon name="check" className="size-3.5 text-neon" /> {c}
                </motion.li>
              ))}
            </ul>
          </motion.div>
          {/* floating traffic light from the logo */}
          <motion.div
            aria-hidden
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1, ease }}
            className="absolute -right-3 -top-8 hidden flex-col gap-1.5 rounded-2xl border border-white/15 bg-ink p-2 shadow-xl sm:flex [animation:float-y_5s_ease-in-out_infinite]"
          >
            <span className="size-3.5 rounded-full bg-white/15" />
            <span className="size-3.5 rounded-full bg-white/15" />
            <span className="size-3.5 rounded-full bg-neon shadow-[0_0_14px_#01ff15]" />
          </motion.div>
        </motion.div>
        </div>
      </div>

      <motion.div aria-hidden style={{ opacity }} className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="h-10 w-[22px] rounded-full border-2 border-white/30 p-1">
          <motion.span className="block size-1.5 rounded-full bg-neon mx-auto" animate={reduce ? {} : { y: [0, 14, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        </span>
      </motion.div>
    </section>
  );
}
