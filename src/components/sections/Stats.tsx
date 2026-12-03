import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";

export function Stats({ items }: { items: { value: number; decimals: number; suffix: string; label: string }[] }) {
  return (
    <section className="on-light relative bg-mist pt-24 sm:pt-32">
      <div className="container-x">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          {items.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="group relative bg-white p-7 sm:p-9">
              <dt className="text-sm font-semibold uppercase tracking-wider text-ink-soft">{s.label}</dt>
              <dd className="mt-3 font-display text-5xl font-black tracking-tight text-ink [font-stretch:120%] sm:text-6xl">
                <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
              </dd>
              <span className="absolute inset-x-7 bottom-0 h-[3px] origin-left scale-x-0 rounded bg-neon transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
