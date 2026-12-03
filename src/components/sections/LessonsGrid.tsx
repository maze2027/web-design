import { Reveal } from "@/components/motion/Reveal";
import { SpotlightGroup } from "@/components/motion/Spotlight";
import { Icon } from "@/components/ui/Icon";
import type { Dict } from "@/content/en";

/** Bento grid of lesson types. First card is the hero card (nervous drivers = specialty). */
export function LessonsGrid({ items, limit }: { items: Dict["lessons"]; limit?: number }) {
  const list = limit ? items.slice(0, limit) : items;
  return (
    <SpotlightGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((l, i) => {
        const big = i === 0;
        const wide = !big && i === list.length - 1 && list.length === 8;
        return (
          <Reveal
            key={l.id}
            delay={(i % 4) * 0.07}
            id={l.id}
            className={`spotlight group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1.5 ${
              big
                ? "grain border-ink bg-ink text-white sm:col-span-2 lg:row-span-2 hover:shadow-[0_30px_80px_-30px_rgba(1,255,21,.45)]"
                : `${wide ? "lg:col-span-2" : ""} border-line bg-white text-ink hover:border-ink/20 hover:shadow-[0_24px_60px_-28px_rgba(5,6,7,.35)]`
            }`}
          >
            {big ? <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-neon/20 blur-3xl" /> : null}
            <div className="flex items-start justify-between gap-4">
              <span className={`grid place-items-center rounded-2xl transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-110 ${big ? "size-16 bg-neon text-ink" : "size-12 bg-ink text-neon"}`}>
                <Icon name={l.icon} className={big ? "size-8" : "size-6"} />
              </span>
              {l.tag ? <span className="rounded-full border border-neon/40 bg-neon/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neon">{l.tag}</span> : null}
            </div>
            <h3 className={`mt-auto pt-10 ${big ? "text-h2" : "text-h3"}`}>{l.title}</h3>
            <p className={`mt-3 ${big ? "max-w-md text-lead text-white/70" : "text-ink-soft"}`}>{l.body}</p>
            {big ? <div className="lane-dashes mt-8 w-40 opacity-80 transition-all duration-700 group-hover:w-64" aria-hidden /> : null}
          </Reveal>
        );
      })}
    </SpotlightGroup>
  );
}
