import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Confirm } from "@/components/ui/Confirm";
import type { Dict } from "@/content/en";

export function Team({ t }: { t: Dict["team"] }) {
  return (
    <section className="on-light section-y bg-mist">
      <div className="container-x">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {t.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1} className="group relative grid overflow-hidden rounded-[var(--radius-card)] border border-line bg-white sm:grid-cols-[220px_1fr]">
              {/* Photo placeholder: animated monogram until real photos arrive */}
              <div className="grain relative grid aspect-square place-items-center overflow-hidden bg-ink sm:aspect-auto">
                <div aria-hidden className="absolute size-44 rounded-full border-2 border-dashed border-neon/40 animate-spin-slow motion-reduce:animate-none" />
                <div aria-hidden className="absolute size-32 rounded-full bg-neon/15 blur-2xl transition-transform duration-700 group-hover:scale-150" />
                <span className="relative font-display text-7xl font-black italic text-neon [font-stretch:125%]">{m.name.replace("Don ", "").charAt(0)}</span>
                <span className="absolute bottom-3 start-3 text-[0.68rem] font-semibold uppercase tracking-wider text-white/50">{t.photoNote}</span>
              </div>
              <div className="flex flex-col p-7 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold uppercase tracking-wider text-green-ink">{m.role}</p>
                  <span className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-bold tracking-wider text-neon">{m.langs}</span>
                </div>
                <h3 className="mt-3 text-h2">{m.name}</h3>
                <p className="mt-4 text-ink-soft">{m.bio}</p>
                <div className="mt-auto pt-5"><Confirm label="photo, bio & languages" /></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
