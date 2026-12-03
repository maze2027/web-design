import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import type { Dict } from "@/content/en";

export function Why({ t }: { t: Dict["why"] }) {
  return (
    <section className="on-light section-y relative overflow-hidden bg-mist">
      <div aria-hidden className="grid-bg-light absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {t.points.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className={`group rounded-[var(--radius-card)] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(5,6,7,.35)] ${i % 2 ? "sm:translate-y-10" : ""}`}>
              <span className="relative grid size-14 place-items-center rounded-2xl bg-ink text-neon">
                <Icon name={p.icon} className="size-7 transition-transform duration-500 group-hover:scale-110" />
                <span className="absolute inset-0 rounded-2xl ring-2 ring-neon/0 transition-all duration-500 group-hover:ring-neon/60 group-hover:ring-offset-4 group-hover:ring-offset-white" />
              </span>
              <h3 className="mt-6 text-h3">{p.title}</h3>
              <p className="mt-2 text-ink-soft">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
