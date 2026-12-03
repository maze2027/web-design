import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Confirm } from "@/components/ui/Confirm";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

/** Prices are placeholders ($—) until the client sends them. Edit `price` below. */
const PRICES: (string | null)[] = [null, null, null, null]; // [CONFIRM] e.g. "$65"

export function Pricing({ t, bookHref, bookLabel }: { t: Dict["pricing"]; bookHref: string; bookLabel: string }) {
  return (
    <section id="pricing" className="on-light section-y relative bg-white">
      <div className="container-x">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} sub={t.sub} align="center" />
        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {t.plans.map((p, i) => {
            const featured = i === 2;
            return (
              <Reveal
                key={p.name}
                delay={i * 0.08}
                className={`relative flex flex-col rounded-[var(--radius-card)] p-8 transition-transform duration-500 hover:-translate-y-2 ${
                  featured ? "neon-border grain bg-ink text-white shadow-[0_40px_90px_-40px_rgba(1,255,21,.6)] xl:-translate-y-4 xl:hover:-translate-y-6" : "border border-line bg-mist text-ink"
                }`}
              >
                {featured ? <span className="absolute -top-3.5 start-8 rounded-full bg-neon px-3 py-1 text-xs font-black uppercase tracking-wider text-ink">{t.popular}</span> : null}
                {p.promo ? (
                  <span className="absolute -top-3.5 end-6 rotate-3 rounded-lg bg-neon px-3 py-1 font-display text-xs font-black uppercase text-ink shadow-[0_8px_24px_-6px_rgba(1,255,21,.9)] [font-stretch:115%]">{p.promo}</span>
                ) : null}
                <h3 className="text-h3">{p.name}</h3>
                <p className={`mt-2 min-h-[3rem] text-sm ${featured ? "text-steel" : "text-ink-soft"}`}>{p.desc}</p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className={`text-sm ${featured ? "text-steel" : "text-ink-soft"}`}>{t.from}</span>
                  <span className="font-display text-5xl font-black [font-stretch:120%]">{PRICES[i] ?? t.priceTbd}</span>
                </p>
                {!PRICES[i] ? <div className="mt-2"><Confirm label="price" /></div> : null}
                <ul className="mt-7 space-y-3 border-t border-current/10 pt-7">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[0.95rem]">
                      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${featured ? "bg-neon text-ink" : "bg-ink text-neon"}`}>
                        <Icon name="check" className="size-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Button href={bookHref} variant={featured ? "neon" : "ink"} className="w-full" magnetic={false}>{bookLabel}</Button>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-12 text-center text-ink-soft">
          {t.footnote}{" "}
          <a href={business.phone.href} className="font-semibold text-green-ink underline decoration-2 underline-offset-4">{business.phone.display}</a>
        </p>
      </div>
    </section>
  );
}
