"use client";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

/**
 * "What to bring" checklist. Deliberately shows categories, not MVC point values,
 * and links to the official page as the source of truth.
 */
export function Docs({ t }: { t: Dict["docs"] }) {
  const reduce = useReducedMotion();
  const [have, setHave] = useState<boolean[]>(() => t.items.map(() => false));
  const count = have.filter(Boolean).length;
  const total = t.items.length;
  const all = count === total;
  const R = 52, C = 2 * Math.PI * R;
  return (
    <section id="documents" className="on-light section-y relative overflow-hidden bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} sub={t.sub} />
          <div className="mt-10 flex items-center gap-6">
            <div className="relative size-32 shrink-0" aria-hidden>
              <svg viewBox="0 0 120 120" className="size-full -rotate-90">
                <circle cx="60" cy="60" r={R} fill="none" stroke="var(--color-cloud)" strokeWidth="10" />
                <motion.circle
                  cx="60" cy="60" r={R} fill="none" stroke="var(--color-ink)" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={C}
                  animate={{ strokeDashoffset: C * (1 - count / total) }}
                  transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-display text-3xl font-black [font-stretch:120%]">
                {count}/{total}
              </span>
            </div>
            <p className="text-ink-soft" aria-live="polite">
              {all ? <b className="text-ink">{t.done}</b> : <>{t.tap} · {count} {t.progress}</>}
            </p>
          </div>
        </div>

        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {t.items.map((d, i) => {
              const on = have[i];
              return (
                <li key={d.title}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setHave((h) => h.map((v, k) => (k === i ? !v : v)))}
                    className={`group relative flex h-full w-full flex-col rounded-[var(--radius-card)] border p-7 text-start transition-all duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 ${
                      on ? "border-ink bg-ink text-white shadow-[0_30px_60px_-30px_rgba(1,255,21,.6)]" : "border-line bg-mist text-ink hover:border-ink/30"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className={`grid size-12 place-items-center rounded-2xl transition-colors duration-500 ${on ? "bg-neon text-ink" : "bg-ink text-neon"}`}>
                        <Icon name={d.icon} className="size-6" />
                      </span>
                      <span className={`grid size-8 place-items-center rounded-full border-2 transition-all duration-500 ${on ? "border-neon bg-neon text-ink" : "border-ink/20 text-transparent"}`}>
                        <motion.svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <motion.path d="m5 12.5 4.5 4.5L19 7.5" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.45 }} />
                        </motion.svg>
                      </span>
                    </div>
                    <h3 className="mt-6 text-h3">{d.title}</h3>
                    <p className={`mt-2 ${on ? "text-steel" : "text-ink-soft"}`}>{d.body}</p>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-col gap-3 rounded-[var(--radius-card)] border border-dashed border-ink/20 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 font-semibold"><Icon name="file" className="size-5 text-green-ink" /> {t.checklist}</p>
            <a href={business.mvc6Points} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-green-ink underline decoration-2 underline-offset-4">
              {t.official} <Icon name="arrow" className="size-4 -rotate-45 flip-rtl" />
            </a>
          </div>
          <p className="mt-3 text-xs text-ink-soft">{t.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
