"use client";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Road } from "@/components/ui/Road";
import { business, waHref } from "@/config/business";

/** Traffic light from the logo cycles red → amber → green when scrolled into view, then the CTA lights up. */
export function FinalCta({ t, bookHref, bookLabel, callLabel, whatsappText }: { t: { title: string; titleAccent: string; sub: string }; bookHref: string; bookLabel: string; callLabel: string; whatsappText: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(reduce ? 2 : -1);
  useEffect(() => {
    if (!inView || reduce) return;
    setStage(0);
    const a = setTimeout(() => setStage(1), 700);
    const b = setTimeout(() => setStage(2), 1400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [inView, reduce]);
  const go = stage === 2;
  const lights = [
    { on: stage === 0, color: "#ff3b30" },
    { on: stage === 1, color: "#ffb800" },
    { on: go, color: "#01ff15" },
  ];
  return (
    <section className="grain relative isolate overflow-hidden bg-ink py-28 text-white sm:py-40">
      <Road className="-z-10 h-[55%] opacity-70" speed={go ? "0.45s" : "4s"} />
      <motion.div aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]" animate={{ backgroundColor: go ? "rgba(1,255,21,.18)" : "rgba(255,59,48,.06)" }} transition={{ duration: 1.2 }} />
      <div ref={ref} className="container-x flex flex-col items-center text-center">
        <div aria-hidden className="flex flex-col gap-3 rounded-[28px] border border-white/15 bg-carbon p-3.5 shadow-2xl">
          {lights.map((l, i) => (
            <motion.span
              key={i}
              className="size-10 rounded-full sm:size-12"
              animate={{ backgroundColor: l.on ? l.color : "rgba(255,255,255,.08)", boxShadow: l.on ? `0 0 40px 6px ${l.color}` : "0 0 0 0 transparent" }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
        <h2 className="mt-12 text-mega">
          <motion.span className="block" animate={{ opacity: stage >= 0 || reduce ? 1 : 0.25 }}>{t.title}</motion.span>
          <motion.span className="accent glow-text block" initial={false} animate={{ opacity: go ? 1 : 0.15, scale: go ? 1 : 0.96, filter: go ? "blur(0px)" : "blur(4px)" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            {t.titleAccent}
          </motion.span>
        </h2>
        <p className="mt-7 max-w-xl text-lead text-white/70">{t.sub}</p>
        <motion.div className="mt-10 flex flex-wrap justify-center gap-3" animate={{ opacity: go ? 1 : 0.4, y: go ? 0 : 10 }} transition={{ duration: 0.8 }}>
          <span className={go ? "rounded-full animate-pulse-ring" : ""}>
            <Button href={bookHref} size="lg">{bookLabel}</Button>
          </span>
          <Button href={business.phone.href} variant="ghost-dark" icon="phone" size="lg">{callLabel}</Button>
          <Button href={waHref(whatsappText)} variant="ghost-dark" icon="whatsapp" size="lg" external>WhatsApp</Button>
        </motion.div>
      </div>
    </section>
  );
}
