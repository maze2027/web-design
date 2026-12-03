import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { Dict } from "@/content/en";

/** Coupon-style offer cards. Toggle offers with `active` in the content files. */
export function Promos({ t, bookHref }: { t: Dict["promos"]; bookHref: string }) {
  const items = t.items.filter((i) => i.active);
  if (!items.length) return null;
  return (
    <section id="offers" className="on-light section-y relative overflow-hidden bg-mist">
      <div aria-hidden className="grid-bg-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container-x relative">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} align="center" />
        <div className={`mx-auto mt-14 grid max-w-5xl gap-6 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
          {items.map((o, i) => (
            <Reveal key={o.id} delay={i * 0.12} className="group relative">
              <article className="grain relative flex h-full flex-col sm:flex-row overflow-hidden rounded-[var(--radius-card)] bg-ink text-white shadow-[0_40px_90px_-45px_rgba(1,255,21,.7)] transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:-translate-y-1.5 group-hover:-rotate-[.4deg]">
                {/* stub */}
                <div className="relative flex shrink-0 flex-col items-center justify-center bg-neon px-3 py-6 text-ink sm:w-[38%] sm:py-8">
                  <span className="font-display text-[clamp(2.4rem,6vw,3.6rem)] font-black italic leading-none tracking-tight whitespace-nowrap [font-stretch:120%]">{o.amount}</span>
                  <span className="mt-1 font-display text-sm font-black tracking-[0.3em] [font-stretch:125%]">{o.unit}</span>
                  {/* perforation */}
                  <span aria-hidden className="absolute inset-y-3 -end-[5px] hidden w-[10px] sm:block bg-[radial-gradient(circle,var(--color-ink)_3.5px,transparent_4px)] bg-[length:10px_14px]" />
                </div>
                {/* notches */}
                <span aria-hidden className="absolute -top-3 start-[38%] hidden sm:block size-6 -translate-x-1/2 rounded-full bg-mist rtl:translate-x-1/2" />
                <span aria-hidden className="absolute -bottom-3 start-[38%] hidden sm:block size-6 -translate-x-1/2 rounded-full bg-mist rtl:translate-x-1/2" />
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-h3">{o.title}</h3>
                  <p className="mt-2 text-steel">{o.body}</p>
                  {o.fine ? <p className="mt-2 text-xs text-steel">{o.fine}</p> : null}
                  <div className="mt-auto pt-6">
                    <Button href={bookHref} size="md" magnetic={false}>{t.cta}</Button>
                  </div>
                </div>
                {/* shine sweep */}
                <span aria-hidden className="pointer-events-none absolute inset-y-0 -start-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-[var(--ease-out-quint)] group-hover:translate-x-[420%] rtl:group-hover:-translate-x-[420%]" />
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink-soft">{t.note}</p>
      </div>
    </section>
  );
}
