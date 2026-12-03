import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { LessonsGrid } from "@/components/sections/LessonsGrid";
import { Journey } from "@/components/sections/Journey";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Promos } from "@/components/sections/Promos";
import { FinalCta } from "@/components/sections/FinalCta";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { business } from "@/config/business";
import { getDict } from "@/lib/dict";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return pageMetadata((await params).locale, "lessons");
}

export default async function Lessons({ params }: P) {
  const { locale } = await params;
  const d = getDict(locale);
  const book = href(locale, "book");
  return (
    <>
      <PageHero eyebrow={d.lessonsIntro.eyebrow} title={d.lessonsIntro.title} accent={d.lessonsIntro.titleAccent} sub={d.lessonsIntro.sub}>
        <div className="flex flex-wrap gap-3">
          <Button href={book} size="lg">{d.common.book}</Button>
          <Button href={business.phone.href} variant="ghost-dark" icon="phone" size="lg">{business.phone.display}</Button>
        </div>
      </PageHero>
      <section className="on-light section-y bg-mist">
        <div className="container-x">
          <LessonsGrid items={d.lessons} />
        </div>
      </section>
      <Journey eyebrow={d.journey.eyebrow} title={d.journey.title} accent={d.journey.titleAccent} sub={d.journey.sub} steps={d.journey.steps} />
      <Promos t={d.promos} bookHref={book} />
      <Pricing t={d.pricing} bookHref={book} bookLabel={d.common.book} />
      <Faq t={d.faq} />
      <FinalCta t={d.finalCta} bookHref={book} bookLabel={d.common.book} callLabel={d.common.callUs} whatsappText={d.common.whatsappText} />
      <JsonLd data={faqSchema(d)} />
    </>
  );
}
