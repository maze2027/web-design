import Link from "next/link";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { HeroWidgets } from "./HeroWidgets";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

/** Framed photo hero: headline bottom-left, testimonial top-right, live widgets along the bottom. */
export function Hero({ t, bookHref, offersHref, bookLabel, callLabel }: { t: Dict["hero"]; bookHref: string; offersHref: string; bookLabel: string; callLabel: string }) {
  const cut = t.title.indexOf(". ") + 1;
  const line1 = cut > 0 ? t.title.slice(0, cut) : t.title;
  const line2 = cut > 0 ? t.title.slice(cut + 1) : "";
  return (
    <section className="pt-[calc(68px+1.5rem)]">
      <div className="container-x">
        <div className="on-dark relative isolate overflow-hidden rounded-frame bg-ink">
          <div className="absolute inset-0 -z-10 animate-[ken-burns_9s_var(--ease-out-quint)_both]">
            <Photo img="road" priority sizes="(min-width: 1340px) 1340px, 100vw" />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,16,18,.55)_0%,rgba(15,16,18,.1)_30%,rgba(15,16,18,.45)_60%,rgba(15,16,18,.92)_100%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,16,18,.55),transparent_65%)]" />

          <div className="flex min-h-[min(880px,calc(100svh-6rem))] flex-col p-4 sm:p-6 lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <Reveal y={-12}>
                <Link href={offersHref} className="inline-flex items-center gap-2 rounded-full bg-paper py-1.5 pe-3 ps-1.5 text-[0.82rem] font-semibold text-ink transition-transform hover:-translate-y-0.5">
                  <span className="rounded-full bg-neon px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide">Promo</span>
                  {t.promo}
                  <Icon name="arrow" className="size-3.5 flip-rtl" />
                </Link>
              </Reveal>
              <Reveal delay={0.5} className="hidden max-w-[22rem] lg:block">
                <figure className="flex items-start gap-3 rounded-card border border-white/10 bg-ink/55 p-3.5 pe-5 backdrop-blur-xl">
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-neon font-display text-lg font-semibold text-ink">J</span>
                  <div>
                    <blockquote lang="en" className="text-[0.9rem] leading-snug text-white">“{t.quote}”</blockquote>
                    <figcaption className="mt-1.5 flex items-center gap-2 text-xs text-muted-dark">
                      <span className="flex text-neon" aria-hidden>
                        {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" filled className="size-3" />)}
                      </span>
                      {t.quoteBy}
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            </div>

            <div className="mt-auto pt-24">
              <Reveal delay={0.1}>
                <p className="kicker">{t.eyebrow}</p>
              </Reveal>
              <h1 className="mt-4 max-w-[22ch] text-hero font-semibold text-white">
                <SplitWords text={line1} onView={false} delay={0.15} />
                {line2 ? (
                  <>
                    <br />
                    <SplitWords text={line2} onView={false} delay={0.4} className="text-neon" />
                  </>
                ) : null}
              </h1>
              <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <Reveal delay={0.6}>
                  <p className="max-w-xl text-lead text-white/85">{t.sub}</p>
                </Reveal>
                <Reveal delay={0.75} className="flex flex-wrap gap-2.5">
                  <Button href={bookHref} size="lg">{bookLabel}</Button>
                  <Button href={business.phone.href} variant="ghost-dark" size="lg" icon="phone" className="backdrop-blur-md">
                    {callLabel}
                  </Button>
                </Reveal>
              </div>
              <div className="mt-8">
                <HeroWidgets t={t} rating={business.google.rating.toFixed(1)} reviewsHref={business.google.reviewsUrl} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
