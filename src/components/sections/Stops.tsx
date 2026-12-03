"use client";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { SplitWords } from "@/components/motion/SplitWords";
import type { Dict } from "@/content/en";

function StopCard({ i, item, label, onActive }: { i: number; item: Dict["stops"]["items"][number]; label: string; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const mid = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (mid) onActive(i);
  }, [mid, i, onActive]);
  return (
    <motion.li
      ref={ref}
      id={`stop-${i + 1}`}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="card grid gap-2 p-2 md:grid-cols-[1.05fr_1fr]"
    >
      <div className="flex flex-col p-4 sm:p-6">
        <p className="text-sm font-semibold text-muted">
          {label} {String(i + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-auto pt-10 text-h3 text-ink">{item.title}</h3>
        <p className="mt-3 text-muted">{item.body}</p>
        <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink">
          <span className="grid size-6 place-items-center rounded-full bg-neon text-ink">
            <Icon name="check" className="size-3.5" />
          </span>
          {item.check}
        </p>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] md:aspect-auto md:min-h-[340px]">
        <Photo img={item.img} sizes="(min-width: 1024px) 30vw, 100vw" className="transition-transform duration-[1.2s] ease-[var(--ease-out-quint)] hover:scale-105" />
      </div>
    </motion.li>
  );
}

/** Sticky "route" navigator on the left, stacked stop cards on the right. */
export function Stops({ t }: { t: Dict["stops"] }) {
  const [active, setActive] = useState(0);
  return (
    <section className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(68px+3rem)] lg:self-start">
          <h2 className="text-h2 text-ink">
            <SplitWords text={t.title} />
          </h2>
          <ol className="relative mt-10 hidden space-y-1 lg:block">
            <span aria-hidden className="absolute bottom-4 start-[11px] top-4 w-[2px] bg-[repeating-linear-gradient(180deg,var(--color-line)_0_8px,transparent_8px_14px)]" />
            {t.items.map((s, i) => (
              <li key={s.nav}>
                <a href={`#stop-${i + 1}`} className="group relative flex items-center gap-4 py-2.5">
                  <span
                    className={`relative z-10 grid size-6 place-items-center rounded-full border-2 transition-colors duration-500 ${
                      i <= active ? "border-ink bg-ink" : "border-line bg-canvas"
                    }`}
                  >
                    <span className={`size-2 rounded-full transition-colors duration-500 ${i <= active ? "bg-neon" : "bg-line"}`} />
                  </span>
                  <span className={`text-lg font-medium transition-colors duration-500 ${i === active ? "text-ink" : "text-muted group-hover:text-ink"}`}>{s.nav}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
        <ol className="space-y-3">
          {t.items.map((s, i) => (
            <StopCard key={s.nav} i={i} item={s} label={t.stop} onActive={setActive} />
          ))}
        </ol>
      </div>
    </section>
  );
}
