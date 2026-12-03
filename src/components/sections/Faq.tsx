"use client";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitWords } from "@/components/motion/SplitWords";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

export function Faq({ t, callLabel }: { t: Dict["faq"]; callLabel: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section id="faq" className="container-x">
      <div className="on-dark grid gap-10 rounded-frame bg-ink p-[clamp(1.25rem,4vw,3.5rem)] text-white lg:grid-cols-[0.85fr_1.4fr] lg:gap-14">
        <div className="lg:sticky lg:top-[calc(68px+3rem)] lg:self-start lg:py-4">
          <Reveal>
            <p className="kicker">{t.eyebrow}</p>
          </Reveal>
          <h2 className="mt-4 text-h2">
            <SplitWords text={t.title} accent={t.titleAccent} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-sm text-muted-dark">{t.aside}</p>
            <div className="mt-8">
              <Button href={business.phone.href} icon="phone">
                {callLabel} · {business.phone.display}
              </Button>
            </div>
          </Reveal>
        </div>
        <ul className="rounded-card bg-ink-2 px-5 sm:px-7">
          {t.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-dashed border-white/12 last:border-b-0">
                <h3>
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-start font-sans text-[1.05rem] font-semibold sm:text-lg"
                  >
                    <span className={`transition-colors ${isOpen ? "text-white" : "text-white/85 group-hover:text-white"}`}>{f.q}</span>
                    <span className={`grid size-9 shrink-0 place-items-center rounded-[8px] transition-all duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "bg-neon text-ink" : "bg-white/8 text-neon"}`}>
                      <Icon name="plus" className={`size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "rotate-45" : ""}`} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`${base}-a${i}`}
                      role="region"
                      aria-labelledby={`${base}-q${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pe-12 text-muted-dark">{f.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
