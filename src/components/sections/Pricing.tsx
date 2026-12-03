import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Confirm } from "@/components/ui/Confirm";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

/** Prices are placeholders ($—) until the client sends them. */
const PRICES: (string | null)[] = [null, null, null, null]; // [CONFIRM] e.g. "$65"
const FEATURED = 2;

/** Ticket-style package rows: big stub number on the left, price + CTA on the right. */
export function Pricing({ t, bookHref, bookLabel }: { t: Dict["pricing"]; bookHref: string; bookLabel: string }) {
  return (
    <section id="pricing" className="section-y">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} sub={t.sub} />
          <Reveal delay={0.2}>
            <p className="max-w-xs text-muted lg:text-end">
              {t.footnote}{" "}
              <a href={business.phone.href} className="whitespace-nowrap font-semibold text-ink underline decoration-neon-deep decoration-2 underline-offset-4">
                {business.phone.display}
              </a>
            </p>
          </Reveal>
        </div>
        <ul className="mt-14 space-y-3">
          {t.plans.map((p, i) => {
            const dark = i === FEATURED;
            return (
              <Reveal as="li" key={p.name} delay={i * 0.06}>
                <article
                  className={`group grid gap-2 rounded-card p-2 transition-transform duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 md:grid-cols-[180px_1fr_auto] ${
                    dark ? "on-dark bg-ink text-white" : "bg-paper text-ink"
                  }`}
                >
                  <div className={`relative flex items-center gap-3 rounded-[12px] px-5 py-4 md:flex-col md:items-start md:justify-between md:py-5 ${dark ? "bg-neon text-ink" : "bg-canvas"}`}>
                    <span className="font-display text-[3.6rem] font-semibold leading-[0.85] tracking-tight md:text-[4.4rem]">{p.stubN}</span>
                    <span className={`text-sm font-semibold ${dark ? "text-ink/70" : "text-muted"}`}>{p.stubUnit}</span>
                    <span aria-hidden className={`absolute -end-[9px] top-1/2 hidden size-[18px] -translate-y-1/2 rounded-full md:block ${dark ? "bg-ink" : "bg-paper"}`} />
                  </div>
                  <div className="px-4 py-4 md:px-6 md:py-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-[1.75rem] font-semibold leading-none">{p.name}</h3>
                      {dark ? <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-neon">{t.popular}</span> : null}
                      {p.promo ? <span className="rounded-full bg-neon px-2.5 py-1 text-xs font-bold text-ink">{p.promo}</span> : null}
                    </div>
                    <p className={`mt-2.5 max-w-xl text-[0.95rem] ${dark ? "text-muted-dark" : "text-muted"}`}>{p.desc}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                      {p.features.map((f) => (
                        <li key={f} className="inline-flex items-center gap-1.5 text-sm font-medium">
                          <Icon name="check" className={`size-4 ${dark ? "text-neon" : "text-green-ink"}`} strokeWidth={2.6} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`flex items-center justify-between gap-6 border-t border-dashed px-4 py-4 md:flex-col md:items-end md:justify-center md:border-s md:border-t-0 md:px-6 ${dark ? "border-white/15" : "border-line"}`}>
                    <div className="md:text-end">
                      <p className={`text-xs font-medium ${dark ? "text-muted-dark" : "text-muted"}`}>{t.from}</p>
                      <p className="font-display text-[2.6rem] font-semibold leading-none">{PRICES[i] ?? t.priceTbd}</p>
                      {!PRICES[i] ? <div className="mt-1.5"><Confirm label="price" /></div> : null}
                    </div>
                    <Button href={bookHref} variant={dark ? "neon" : "ink"} size="sm">{bookLabel}</Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
