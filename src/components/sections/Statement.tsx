"use client";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import type { Dict } from "@/content/en";

function Word({ w, accent, progress, range }: { w: string; accent: boolean; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const blur = useTransform(progress, range, [8, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.span style={{ opacity, filter }} className={`inline-block ${accent ? "text-neon" : ""}`}>
      {w}
    </motion.span>
  );
}

/** Dark manifesto: words sharpen from blur as you scroll. */
export function Statement({ t }: { t: Dict["statement"] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = t.lead.flatMap((s) => s.t.split(" ").map((w) => ({ w, a: s.a })));
  return (
    <section className="container-x mt-3">
      <div className="on-dark rounded-frame bg-ink px-5 py-[clamp(5rem,11vw,10rem)] text-white">
        <p ref={ref} className="mx-auto max-w-[22ch] text-center font-display text-statement font-semibold tracking-[-0.01em] sm:max-w-[26ch]">
          {words.map(({ w, a }, i) => (
            <span key={i}>
              {reduce ? (
                <span className={a ? "text-neon" : ""}>{w}</span>
              ) : (
                <Word w={w} accent={a} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              )}
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </p>
        <div className="mx-auto mt-12 flex max-w-3xl items-center gap-4">
          <span className="lane h-[3px] flex-1 text-white/15" aria-hidden />
          <p className="max-w-xl text-center text-[1.05rem] leading-relaxed text-muted-dark">
            {t.sub.map((s, i) => (
              <span key={i}>
                {s.b ? <b className="font-semibold text-white">{s.t}</b> : s.t}
                {i < t.sub.length - 1 ? " " : null}
              </span>
            ))}
          </p>
          <span className="lane h-[3px] flex-1 text-white/15" aria-hidden />
        </div>
      </div>
    </section>
  );
}
