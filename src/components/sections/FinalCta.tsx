import { Reveal } from "@/components/motion/Reveal";
import { SplitWords } from "@/components/motion/SplitWords";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { business, directionsHref, waHref } from "@/config/business";
import type { Dict } from "@/content/en";

/** Neon closing band: headline on the left, contact card on the right. */
export function FinalCta({ t, bookHref, bookLabel, whatsappText, hoursLine, lessonsLine }: { t: Dict["finalCta"]; bookHref: string; bookLabel: string; whatsappText: string; hoursLine: string; lessonsLine: string }) {
  const rows = [
    { icon: "phone", label: t.rows.call, value: business.phone.display, href: business.phone.href },
    { icon: "whatsapp", label: t.rows.whatsapp, value: business.phone.display, href: waHref(whatsappText) },
    { icon: "pin", label: t.rows.visit, value: `${business.address.street}, ${business.address.city}`, href: directionsHref },
    { icon: "clock", label: t.rows.hours, value: hoursLine, sub: lessonsLine },
  ];
  return (
    <section className="container-x pb-[clamp(5rem,9vw,8.5rem)] pt-3">
      <div className="grid grid-cols-1 gap-10 overflow-hidden rounded-frame bg-neon p-[clamp(1.25rem,4vw,3.5rem)] text-ink lg:grid-cols-[1.25fr_1fr] lg:items-end [&>*]:min-w-0">
        <div>
          <h2 className="text-h1">
            <SplitWords text={t.title} />
            <br />
            <span className="text-ink/60">
              <SplitWords text={t.titleAccent} delay={0.2} />
            </span>
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-lead text-ink/80">{t.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={bookHref} variant="ink" size="lg">{bookLabel}</Button>
              <p className="max-w-[16rem] text-sm font-medium text-ink/75">{t.note}</p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="card p-2">
          <ul className="divide-y divide-dashed divide-line">
            {rows.map((r) => {
              const inner = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-ink text-neon">
                    <Icon name={r.icon} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-muted">{r.label}</span>
                    <span className="block truncate font-semibold text-ink">{r.value}</span>
                    {r.sub ? <span className="block text-xs text-muted">{r.sub}</span> : null}
                  </span>
                  {r.href ? <Icon name="arrow" className="size-4 shrink-0 text-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-ink flip-rtl" /> : null}
                </>
              );
              return (
                <li key={r.label}>
                  {r.href ? (
                    <a href={r.href} {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 rounded-[12px] p-3 transition-colors hover:bg-canvas">
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-3">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
