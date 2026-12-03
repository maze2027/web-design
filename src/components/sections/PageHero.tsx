import { SectionHeading } from "@/components/ui/SectionHeading";
import { Road } from "@/components/ui/Road";

/** Dark hero for inner pages. */
export function PageHero({ eyebrow, title, accent, sub, children }: { eyebrow: string; title: string; accent?: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink pb-24 pt-[calc(var(--header-h)+5rem)] text-white sm:pb-32">
      <div aria-hidden className="absolute -left-40 -top-20 -z-10 size-[38rem] rounded-full bg-neon/12 blur-[140px]" />
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-20 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
      <Road className="-z-10 h-[38%] opacity-60" speed="1.2s" />
      <div className="container-x">
        <SectionHeading as="h1" dark eyebrow={eyebrow} title={title} accent={accent} sub={sub} className="max-w-4xl" />
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}
