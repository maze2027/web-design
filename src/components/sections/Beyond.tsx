import { Reveal } from "@/components/motion/Reveal";
import { SpotlightGroup } from "@/components/motion/Spotlight";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import type { Dict } from "@/content/en";

export function Beyond({ t, ctaHref, heading = true, dark = false }: { t: Dict["beyond"]; ctaHref: string; heading?: boolean; dark?: boolean }) {
  return (
    <section className={`section-y relative overflow-hidden ${dark ? "grain bg-ink text-white" : "on-light bg-mist"}`}>
      <div className="container-x relative">
        {heading ? (
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading dark={dark} eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} sub={t.sub} />
            <Button href={ctaHref} variant={dark ? "ghost-dark" : "ink"}>{t.cta}</Button>
          </div>
        ) : null}
        <SpotlightGroup className={`grid gap-5 md:grid-cols-3 ${heading ? "mt-14" : ""}`}>
          {t.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1} className="spotlight group relative overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-graphite p-8 text-white">
              <span aria-hidden className="absolute -right-6 -top-6 font-display text-[9rem] font-black italic leading-none text-white/[.04] [font-stretch:125%]">{i + 1}</span>
              <span className="grid size-14 place-items-center rounded-2xl bg-neon text-ink transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                <Icon name={c.icon} className="size-7" />
              </span>
              <h3 className="mt-8 text-h3">{c.title}</h3>
              <p className="mt-3 text-steel">{c.body}</p>
              {c.list.length ? (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.list.map((x) => (
                    <li key={x} className="rounded-full border border-white/12 px-3 py-1 text-sm text-white/85 transition-colors group-hover:border-neon/30">{x}</li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          ))}
        </SpotlightGroup>
      </div>
    </section>
  );
}
