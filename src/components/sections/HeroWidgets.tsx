"use client";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

const ease = [0.16, 1, 0.3, 1] as const;

function Widget({ i, children, className = "" }: { i: number; children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.9 + i * 0.12, ease }}
      className={`rounded-card border border-white/8 bg-ink/80 p-5 text-white backdrop-blur-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Ring that fills to 100% once, like a "readiness" meter. */
function Ring() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(reduce ? 100 : 0);
  const [n, setN] = useState(reduce ? 100 : 0);
  const dash = useTransform(v, (x) => `${(x / 100) * 163.4} 163.4`);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(v, 100, { duration: 2.2, delay: 1.3, ease: [0.65, 0, 0.35, 1], onUpdate: (x) => setN(Math.round(x)) });
    return () => c.stop();
  }, [inView, reduce, v]);
  return (
    <div ref={ref} className="relative size-[68px] shrink-0">
      <svg viewBox="0 0 60 60" className="size-full -rotate-90" aria-hidden>
        <circle cx="30" cy="30" r="26" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="5" />
        <motion.circle cx="30" cy="30" r="26" fill="none" stroke="var(--color-neon)" strokeWidth="5" strokeLinecap="round" style={{ strokeDasharray: dash }} />
      </svg>
      <span className="absolute inset-0 grid place-items-center font-display text-lg font-semibold tabular-nums" aria-hidden>
        {n}%
      </span>
    </div>
  );
}

type T = {
  gaugeTitle: string;
  gaugeBody: string;
  gaugeLabel: string;
  liveLabel: string;
  pickupTitle: string;
  pickupBody: string;
  progressStart: string;
  progressEnd: string;
  ratingFrom: string;
  ratingNote: string;
};

export function HeroWidgets({ t, rating, reviewsHref }: { t: T; rating: string; reviewsHref: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Widget i={0} className="flex items-center gap-4">
        <Ring />
        <div>
          <p className="font-display text-xl font-semibold leading-tight">{t.gaugeTitle}</p>
          <p className="mt-1 text-sm leading-snug text-muted-dark">{t.gaugeBody}</p>
        </div>
      </Widget>

      <Widget i={1}>
        <div className="flex items-center justify-between gap-3">
          <p className="font-display text-xl font-semibold leading-tight">{t.pickupTitle}</p>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-neon/12 px-2.5 py-1 text-[0.72rem] font-semibold text-neon">
            <span className="size-1.5 animate-pulse-ring rounded-full bg-neon" />
            {t.liveLabel}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted-dark">{t.pickupBody}</p>
        <div className="relative mt-4 h-1 overflow-hidden text-white/18">
          <div className="lane absolute inset-0" />
          <motion.div
            className="lane absolute inset-0 text-neon"
            initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 18% 0 0)" }}
            transition={{ duration: 2.4, delay: 1.4, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[0.72rem] font-medium text-muted-dark">
          <span>{t.progressStart}</span>
          <span className="inline-flex items-center gap-1">
            <Icon name="flag" className="size-3.5 text-neon" />
            {t.progressEnd}
          </span>
        </div>
      </Widget>

      <Widget i={2}>
        <a href={reviewsHref} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
          <span className="font-display text-[3.2rem] font-semibold leading-none">{rating}</span>
          <span className="min-w-0">
            <span className="flex text-neon" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <Icon key={i} name="star" filled className="size-4" />
              ))}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold">
              <Icon name="google" className="size-3.5" /> {t.ratingFrom}
              <Icon name="arrow" className="size-3.5 text-neon transition-transform group-hover:translate-x-0.5 flip-rtl" />
            </span>
            <span className="mt-0.5 block text-[0.78rem] text-muted-dark">{t.ratingNote}</span>
          </span>
        </a>
      </Widget>
    </div>
  );
}
