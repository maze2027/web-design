import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import type { Dict } from "@/content/en";

type Lesson = Dict["lessons"][number];

export function CourseCard({ l, bookHref, bookLabel, className = "" }: { l: Lesson; bookHref: string; bookLabel: string; className?: string }) {
  return (
    <article id={l.id} className={`card group flex h-full flex-col p-2 ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-sand">
        <Photo img={l.img} sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 85vw" className="transition-transform duration-[1.2s] ease-[var(--ease-out-quint)] group-hover:scale-105" />
        <span className="absolute start-2.5 top-2.5 rounded-full bg-paper px-3 py-1 text-[0.75rem] font-semibold text-ink">{l.audience}</span>
        {l.tag ? <span className="absolute end-2.5 top-2.5 rounded-full bg-neon px-3 py-1 text-[0.75rem] font-semibold text-ink">{l.tag}</span> : null}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="text-[1.6rem] font-semibold leading-[1.05] text-ink">{l.title}</h3>
        <p className="mb-6 mt-2.5 text-[0.95rem] leading-relaxed text-muted">{l.body}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-line pt-4">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
            <Icon name={l.icon} className="size-4 text-green-ink" />
            {l.meta}
          </span>
          <Link href={bookHref} aria-label={`${bookLabel}: ${l.title}`} className="grid size-10 shrink-0 place-items-center rounded-[8px] bg-ink text-neon transition-colors hover:bg-ink-3">
            <Icon name="arrow" className="size-[18px] -rotate-45 transition-transform duration-500 group-hover:rotate-0 flip-rtl" />
          </Link>
        </div>
      </div>
    </article>
  );
}
