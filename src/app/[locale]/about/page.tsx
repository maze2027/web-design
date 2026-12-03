import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Team } from "@/components/sections/Team";
import { Reviews } from "@/components/sections/Reviews";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MapFacade } from "@/components/ui/MapFacade";
import { Confirm } from "@/components/ui/Confirm";
import { Icon } from "@/components/ui/Icon";
import { business, directionsHref } from "@/config/business";
import { getDict } from "@/lib/dict";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return pageMetadata((await params).locale, "about");
}

export default async function About({ params }: P) {
  const { locale } = await params;
  const d = getDict(locale);
  const a = d.about;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} accent={a.titleAccent} sub={a.sub} img="confident">
        <p className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink">
          <span className="size-2 rounded-full bg-neon-deep" /> {d.common.ownership}
        </p>
      </PageHero>
      <section className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-h2">{a.storyTitle}</h2>
            <div className="mt-3"><Confirm label="story" /></div>
          </div>
          <div className="space-y-6 text-lead text-muted">
            {a.story.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}><p>{p}</p></Reveal>
            ))}
          </div>
        </div>
        <ul className="container-x mt-16 grid gap-4 md:grid-cols-3">
          {a.values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.08} className="card p-8">
              <span className="font-display text-5xl font-semibold text-green-ink">0{i + 1}</span>
              <h3 className="mt-5 text-h3">{v.title}</h3>
              <p className="mt-2 text-muted">{v.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>
      <Team t={d.team} bookHref={href(locale, "book")} bookLabel={d.common.book} />
      <Reviews t={d.reviews} readLabel={d.common.readReviews} reviewsLabel={d.common.reviews} ratingLabel={d.common.googleRating} />
      <section className="section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={d.footer.visit} title={a.officeTitle} />
            <address className="mt-8 text-lead not-italic">
              {business.address.street}
              <br />
              {business.address.city}, {business.address.region} {business.address.postalCode}
            </address>
            <p className="mt-4 text-muted">{d.footer.hours}: {d.footer.hoursLine}<br />{d.footer.lessonsLine}</p>
            <div className="mt-6 flex flex-wrap gap-4 font-semibold">
              <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-green-ink hover:underline">
                <Icon name="pin" className="size-5" /> {d.common.directions}
              </a>
              <a href={business.phone.href} className="inline-flex items-center gap-2 text-green-ink hover:underline">
                <Icon name="phone" className="size-5" /> {business.phone.display}
              </a>
            </div>
          </div>
          <MapFacade button={a.mapButton} note={a.mapNote} title={a.officeTitle} />
        </div>
      </section>
      <FinalCta t={d.finalCta} bookHref={href(locale, "book")} bookLabel={d.common.book} whatsappText={d.common.whatsappText} hoursLine={d.footer.hoursLine} lessonsLine={d.footer.lessonsLine} />
    </>
  );
}
