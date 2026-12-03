import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Confirm } from "@/components/ui/Confirm";
import { Button } from "@/components/ui/Button";
import type { Dict } from "@/content/en";

/** Instructor cards with an attribute grid. Photos are monogram placeholders until the client sends them. */
export function Team({ t, bookHref, bookLabel }: { t: Dict["team"]; bookHref: string; bookLabel: string }) {
  const keys = ["goodWith", "speaks", "focus", "covers"] as const;
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.titleAccent} />
        <div className="mt-14 grid gap-3 lg:grid-cols-[1fr_1fr_0.8fr]">
          {t.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1} className="card group flex flex-col p-2">
              <div className="on-dark relative grid aspect-[16/10] place-items-center overflow-hidden rounded-[12px] bg-ink">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(1,255,21,.28),transparent_60%)] transition-transform duration-700 group-hover:scale-125" />
                <span className="relative font-display text-[7rem] font-semibold leading-none text-neon">{m.name.replace("Don ", "").charAt(0)}</span>
                <span className="absolute bottom-3 start-3 rounded-full bg-white/10 px-2.5 py-1 text-[0.7rem] font-semibold text-white/80 backdrop-blur">{t.photoNote}</span>
                <span className="absolute end-3 top-3 rounded-full bg-neon px-2.5 py-1 text-[0.72rem] font-bold tracking-wide text-ink">{m.langs}</span>
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <p className="text-sm font-semibold text-green-ink">{m.role}</p>
                <h3 className="mt-1 text-[2.4rem] font-semibold leading-none text-ink">{m.name}</h3>
                <p className="mt-3 text-muted">{m.bio}</p>
                <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-line bg-line">
                  {keys.map((k) => (
                    <div key={k} className="bg-paper p-3.5">
                      <dt className="text-xs font-medium text-muted">{t.labels[k]}</dt>
                      <dd className="mt-1 text-sm font-semibold leading-snug text-ink">{m.attrs[k]}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4">
                  <Confirm label="photo, bio & details" />
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.2} className="on-dark flex flex-col justify-between gap-10 rounded-card bg-ink p-7 text-white">
            <span aria-hidden className="lane w-24 text-neon" />
            <div>
              <p className="font-display text-[2rem] font-semibold leading-[1.05]">{t.help}</p>
              <div className="mt-8">
                <Button href={bookHref}>{bookLabel}</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
