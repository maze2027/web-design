"use client";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

type Step = { title: string; body: string };
const icons = ["phone", "file", "home", "highway", "flag", "check"];

/**
 * Desktop: pinned section, cards scroll horizontally while a car drives along a neon road.
 * Mobile / reduced motion: vertical timeline whose road line fills as you scroll.
 */
export function Journey({ eyebrow, title, accent, sub, steps }: { eyebrow: string; title: string; accent: string; sub: string; steps: Step[] }) {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 80));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(p, [0, 1], [0, -dist]);
  const carX = useTransform(p, [0, 1], ["0%", "100%"]);
  const fill = useTransform(p, [0, 1], [0, 1]);

  const mobileRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress: mp } = useScroll({ target: mobileRef, offset: ["start 70%", "end 60%"] });

  return (
    <>
      {/* Desktop pinned version */}
      <section ref={section} className="grain relative hidden bg-ink text-white lg:block lg:motion-reduce:hidden" style={{ height: `calc(100vh + ${dist}px)` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div aria-hidden className="absolute left-1/3 top-0 size-[40rem] rounded-full bg-neon/10 blur-[160px]" />
          <div className="container-x relative">
            <SectionHeading dark eyebrow={eyebrow} title={title} accent={accent} sub={sub} />
          </div>
          {/* road */}
          <div className="container-x relative mt-14">
            <div className="relative h-14">
              <div className="absolute inset-x-0 top-1/2 h-10 -translate-y-1/2 rounded-full bg-asphalt" />
              <div className="absolute inset-x-4 top-1/2 h-[3px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,.35)_0_24px,transparent_24px_44px)]" />
              <motion.div className="absolute inset-x-4 top-1/2 h-[3px] -translate-y-1/2 origin-left bg-neon shadow-[0_0_14px_#01ff15] rtl:origin-right" style={{ scaleX: fill }} />
              <motion.div className="absolute inset-y-0 left-4 right-16" aria-hidden>
                <motion.div className="absolute top-1/2 -translate-y-1/2" style={{ left: carX }}>
                  <Car />
                </motion.div>
              </motion.div>
            </div>
          </div>
          <motion.ol ref={track} style={{ x }} className="mt-10 flex gap-5 ps-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] pe-10">
            {steps.map((s, i) => (
              <li key={s.title} className="group relative w-[min(380px,32vw)] shrink-0 rounded-[var(--radius-card)] border border-white/10 bg-white/[.04] p-8 backdrop-blur transition-colors duration-500 hover:border-neon/50 hover:bg-white/[.07]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-6xl font-black italic text-transparent [-webkit-text-stroke:1.5px_rgba(1,255,21,.7)] [font-stretch:125%]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="grid size-12 place-items-center rounded-2xl bg-neon/10 text-neon transition-transform duration-500 group-hover:scale-110">
                    <Icon name={icons[i] ?? "check"} className="size-6" />
                  </span>
                </div>
                <h3 className="mt-8 text-h3">{s.title}</h3>
                <p className="mt-3 text-steel">{s.body}</p>
              </li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* Mobile / reduced-motion version */}
      <section className="grain relative bg-ink py-24 text-white lg:hidden lg:motion-reduce:block">
        <div className="container-x">
          <SectionHeading dark eyebrow={eyebrow} title={title} accent={accent} sub={sub} />
          <ol ref={mobileRef} className="relative mt-14 space-y-6 ps-12">
            <div aria-hidden className="absolute bottom-2 start-[18px] top-2 w-[4px] rounded bg-asphalt" />
            <motion.div aria-hidden className="absolute bottom-2 start-[18px] top-2 w-[4px] origin-top rounded bg-neon shadow-[0_0_12px_#01ff15]" style={{ scaleY: reduce ? 1 : mp }} />
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={reduce ? false : { opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-3xl border border-white/10 bg-white/[.04] p-6"
              >
                <span className="absolute -start-[42px] top-6 grid size-8 place-items-center rounded-full bg-ink text-xs font-black text-neon ring-2 ring-neon">{i + 1}</span>
                <h3 className="text-h3">{s.title}</h3>
                <p className="mt-2 text-steel">{s.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

function Car() {
  return (
    <svg width="64" height="34" viewBox="0 0 64 34" className="-translate-x-1/2 drop-shadow-[0_0_12px_rgba(1,255,21,.8)] flip-rtl">
      <path d="M6 22c0-3 2-5 5-5l8-8c2-2 4-3 7-3h12c3 0 5 1 7 3l6 8h4c3 0 5 2 5 5v3c0 1-1 2-2 2H8c-1 0-2-1-2-2Z" fill="#01ff15" />
      <path d="M22 16l5-6h9v6Zm17 0V10h3c1 0 2 0 3 1l4 5Z" fill="#050607" opacity=".85" />
      <circle cx="18" cy="27" r="5" fill="#050607" stroke="#01ff15" strokeWidth="2" />
      <circle cx="47" cy="27" r="5" fill="#050607" stroke="#01ff15" strokeWidth="2" />
      <rect x="58" y="19" width="4" height="3" rx="1" fill="#fff" />
    </svg>
  );
}
