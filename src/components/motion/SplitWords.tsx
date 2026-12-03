"use client";
import { motion, useReducedMotion } from "motion/react";

/**
 * Masked word-by-word headline reveal. Text stays real text for SEO and screen readers.
 * `accent` words render in the italic wide neon style.
 */
export function SplitWords({
  text,
  accent,
  className = "",
  delay = 0,
  onView = true,
}: {
  text: string;
  accent?: string;
  className?: string;
  delay?: number;
  onView?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ").filter(Boolean).map((w) => ({ w, a: false }));
  const acc = accent ? accent.split(" ").filter(Boolean).map((w) => ({ w, a: true })) : [];
  const all = [...words, ...acc];
  const anim = onView
    ? { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -10% 0px" } }
    : { animate: { y: "0%" } };
  return (
    <span className={className}>
      {all.map(({ w, a }, i) => (
        <span key={i}>
          {a && i === words.length && words.length > 0 ? <br /> : null}
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block will-change-transform ${a ? "accent pe-[0.08em]" : ""}`}
              initial={reduce ? false : { y: "110%" }}
              {...anim}
              transition={{ duration: 1, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              {w}
            </motion.span>
          </span>
          {i < all.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
