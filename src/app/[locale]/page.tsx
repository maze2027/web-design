import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Stats } from "@/components/sections/Stats";
import { LessonsGrid } from "@/components/sections/LessonsGrid";
import { Journey } from "@/components/sections/Journey";
import { Why } from "@/components/sections/Why";
import { Reviews } from "@/components/sections/Reviews";
import { Team } from "@/components/sections/Team";
import { Pricing } from "@/components/sections/Pricing";
import { Beyond } from "@/components/sections/Beyond";
import { Faq } from "@/components/sections/Faq";
import { Promos } from "@/components/sections/Promos";
import { Docs } from "@/components/sections/Docs";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDict } from "@/lib/dict";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return pageMetadata((await params).locale, "home");
}

export default async function Home({ params }: P) {
  const { locale } = await params;
  const d = getDict(locale);
  const book = href(locale, "book");
  return (
    <>
      <Hero t={d.hero} bookHref={book} bookLabel={d.common.book} callLabel={d.common.call} ratingLabel={d.common.googleRating} reviewsLabel={d.common.reviews} ownership={d.common.ownership} />
      <Marquee items={d.marquee} />
      <Stats items={d.stats} />
      <section className="on-light bg-mist pb-24 pt-24 sm:pb-32">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow={d.lessonsIntro.eyebrow} title={d.lessonsIntro.title} accent={d.lessonsIntro.titleAccent} sub={d.lessonsIntro.sub} />
            <Button href={href(locale, "lessons")} variant="ghost-light">{d.common.seeAll}</Button>
          </div>
          <div className="mt-14">
            <LessonsGrid items={d.lessons} />
          </div>
        </div>
      </section>
      <Journey eyebrow={d.journey.eyebrow} title={d.journey.title} accent={d.journey.titleAccent} sub={d.journey.sub} steps={d.journey.steps} />
      <Why t={d.why} />
      <Reviews t={d.reviews} readLabel={d.common.readReviews} reviewsLabel={d.common.reviews} ratingLabel={d.common.googleRating} />
      <Team t={d.team} />
      <Promos t={d.promos} bookHref={book} />
      <Pricing t={d.pricing} bookHref={book} bookLabel={d.common.book} />
      <Beyond t={d.beyond} ctaHref={href(locale, "services")} dark />
      <Docs t={d.docs} />
      <Faq t={d.faq} />
      <FinalCta t={d.finalCta} bookHref={book} bookLabel={d.common.book} callLabel={d.common.callUs} whatsappText={d.common.whatsappText} />
      <JsonLd data={faqSchema(d)} />
    </>
  );
}
