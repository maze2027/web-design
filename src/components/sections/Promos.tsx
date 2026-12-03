import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SplitWords } from "@/components/motion/SplitWords";
import type { Dict } from "@/content/en";

/** Dark offers band with coupon cards. Toggle offers with `active` in the content files. */
export function Promos({ t, bookHref }: { t: Dict["promos"]; bookHref: string }) {
  const items = t.items.filter((i) => i.active);
  if (!items.length) return null;
  return (
    <section id="offers" className="container-x">
      <div className="on-dark grid gap-10 rounded-frame bg-ink p-[clamp(1.25rem,4vw,3.5rem)] text-white lg:grid-cols-[0.8fr_1.6fr] lg:items-center">
        <div>
          <Reveal>
            <p className="kicker">{t.eyebrow}</p>
          </Reveal>
          <h2 className="mt-4 text-h2">
            <SplitWords text={t.title} accent={t.titleAccent} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-4 text-muted-dark">{t.note}</p>
          </Reveal>
        </div>
        <ul className={`grid gap-3 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
          {items.map((o, i) => (
            <Reveal as="li" key={o.id} delay={i * 0.1}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-ink-2 transition-transform duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1">
                <div className="relative flex items-baseline gap-2 bg-neon px-5 pb-5 pt-4 text-ink">
                  <span className="whitespace-nowrap font-display text-[3.2rem] font-semibold leading-none">{o.amount}</span>
                  <span className="font-display text-lg font-semibold tracking-[0.18em]">{o.unit}</span>
                  <span aria-hidden className="absolute inset-x-3 -bottom-[5px] h-[10px] bg-[radial-gradient(circle,var(--color-ink-2)_3.5px,transparent_4px)] bg-[length:14px_10px]" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[1.5rem] font-semibold leading-tight">{o.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted-dark">{o.body}</p>
                  {o.fine ? <p className="mt-2 text-xs text-muted-dark">{o.fine}</p> : null}
                  <div className="mt-auto pt-6">
                    <Button href={bookHref} size="sm">{t.cta}</Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
