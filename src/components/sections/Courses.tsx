"use client";
import { useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitWords } from "@/components/motion/SplitWords";
import { CourseCard } from "./CourseCard";
import type { Dict } from "@/content/en";

/** Neon band with a draggable, snap-scrolling course carousel. */
export function Courses({ t, lessons, bookHref, bookLabel, allHref, allLabel }: { t: Dict["courses"]; lessons: Dict["lessons"]; bookHref: string; bookLabel: string; allHref: string; allLabel: string }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 12 : 360;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: dir * w * rtl, behavior: "smooth" });
  };

  return (
    <section className="container-x" aria-labelledby="courses-title">
      <div className="overflow-hidden rounded-frame bg-neon py-[clamp(3.5rem,7vw,6rem)] text-ink">
        <div className="flex flex-col gap-8 px-[clamp(1.25rem,4vw,3.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <p className="kicker !text-ink">{t.eyebrow}</p>
            </Reveal>
            <h2 id="courses-title" className="mt-4 text-h2">
              <SplitWords text={t.title} />
              <br />
              <span className="text-ink/60">
                <SplitWords text={t.titleAccent} delay={0.2} />
              </span>
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-xl text-lead text-ink/80">{t.sub}</p>
            </Reveal>
          </div>
          <div className="flex items-center gap-2">
            <Button href={allHref} variant="ink">{allLabel}</Button>
            <button type="button" onClick={() => step(-1)} aria-label="Previous" className="grid size-[54px] place-items-center rounded-btn border border-ink/20 transition-colors hover:bg-ink hover:text-neon">
              <Icon name="arrow" className="size-5 rotate-180 flip-rtl" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next" className="grid size-[54px] place-items-center rounded-btn border border-ink/20 transition-colors hover:bg-ink hover:text-neon">
              <Icon name="arrow" className="size-5 flip-rtl" />
            </button>
          </div>
        </div>

        <ul
          ref={track}
          data-lenis-prevent-wheel
          className="no-scrollbar mt-12 flex cursor-grab snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,3.5rem)] px-[clamp(1.25rem,4vw,3.5rem)] pb-2 select-none active:cursor-grabbing [&_img]:pointer-events-none"
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || !track.current) return;
            drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
            track.current.style.scrollSnapType = "none";
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d || !track.current) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 4) d.moved = true;
            track.current.scrollLeft = d.left - dx;
          }}
          onPointerUp={() => {
            if (track.current) track.current.style.scrollSnapType = "";
            setTimeout(() => (drag.current = null), 0);
          }}
          onPointerLeave={() => {
            if (track.current) track.current.style.scrollSnapType = "";
            drag.current = null;
          }}
          onClickCapture={(e) => {
            if (drag.current?.moved) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
        >
          {lessons.map((l, i) => (
            <Reveal as="li" key={l.id} delay={Math.min(i, 3) * 0.08} className="w-[min(82vw,360px)] shrink-0 snap-start">
              <CourseCard l={l} bookHref={bookHref} bookLabel={bookLabel} />
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 px-[clamp(1.25rem,4vw,3.5rem)]">
          <div className="lane text-ink/25" aria-hidden />
          <p className="mt-3 text-sm font-medium text-ink/70">{t.drag} →</p>
        </div>
      </div>
    </section>
  );
}
