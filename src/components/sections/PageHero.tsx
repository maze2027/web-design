import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Photo } from "@/components/ui/Photo";
import type { ImgKey } from "@/config/images";

/** Inner-page hero: framed photo card with the headline bottom-left. */
export function PageHero({ eyebrow, title, accent, sub, img = "scenic", children }: { eyebrow: string; title: string; accent?: string; sub?: string; img?: ImgKey | null; children?: React.ReactNode }) {
  return (
    <section className="pt-[calc(68px+1.5rem)]">
      <div className="container-x">
        <div className="on-dark relative isolate overflow-hidden rounded-frame bg-ink">
          {img ? (
            <>
              <div className="absolute inset-0 -z-10 animate-[ken-burns_9s_var(--ease-out-quint)_both]">
                <Photo img={img} priority sizes="(min-width: 1340px) 1340px, 100vw" />
              </div>
              <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,16,18,.35),rgba(15,16,18,.55)_45%,rgba(15,16,18,.94))]" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,16,18,.7),transparent_70%)]" />
            </>
          ) : null}
          <div className={`flex flex-col justify-end p-5 sm:p-8 lg:p-10 ${img ? "min-h-[min(620px,72svh)] pt-40" : "pt-28"}`}>
            <Reveal>
              <p className="kicker">{eyebrow}</p>
            </Reveal>
            <h1 className="mt-4 max-w-4xl text-h1 text-white">
              <SplitWords text={title} accent={accent} onView={false} delay={0.1} />
            </h1>
            {sub ? (
              <Reveal delay={0.3}>
                <p className="mt-5 max-w-2xl text-lead text-white/80">{sub}</p>
              </Reveal>
            ) : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
