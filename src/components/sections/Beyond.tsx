import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import type { Dict } from "@/content/en";

/** License & paperwork services, as white cards on the canvas. */
export function Beyond({ t, ctaHref, heading = true }: { t: Dict["beyond"]; ctaHref: string; heading?: boolean }) {
  return (
    <section className={heading ? "pt-[clamp(5rem,9vw,8.5rem)]" : "pb-[clamp(4rem,8vw,7rem)] pt-3"}>
      <div className="container-x">
        {heading ? (
          <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} sub={t.sub} />
            <Button href={ctaHref} variant="ink">{t.cta}</Button>
          </div>
        ) : null}
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i % 3) * 0.08} className="card group flex flex-col p-7">
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-[12px] bg-ink text-neon transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6">
                  <Icon name={c.icon} className="size-6" />
                </span>
                <span className="font-display text-lg font-semibold text-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-10 text-h3 text-ink">{c.title}</h3>
              <p className="mt-3 text-muted">{c.body}</p>
              {c.list.length ? (
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {c.list.map((x) => (
                    <li key={x} className="rounded-full bg-canvas px-3 py-1 text-sm font-medium text-ink">{x}</li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
