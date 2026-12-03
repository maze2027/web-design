import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CourseCard } from "@/components/sections/CourseCard";
import { Stops } from "@/components/sections/Stops";
import { Reveal } from "@/components/motion/Reveal";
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
      <PageHero eyebrow={d.lessonsIntro.eyebrow} title={d.lessonsIntro.title} accent={d.lessonsIntro.titleAccent} sub={d.lessonsIntro.sub} img="adult">
        <div className="flex flex-wrap gap-3">
          <Button href={book} size="lg">{d.common.book}</Button>
          <Button href={business.phone.href} variant="ghost-dark" icon="phone" size="lg">{business.phone.display}</Button>
        </div>
      </PageHero>
      <section className="pt-3">
        <ul className="container-x grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {d.lessons.map((l, i) => (
            <Reveal as="li" key={l.id} delay={(i % 4) * 0.06}>
              <CourseCard l={l} bookHref={book} bookLabel={d.courses.book} />
            </Reveal>
          ))}
        </ul>
      </section>
      <Stops t={d.stops} />
      <Promos t={d.promos} bookHref={book} />
      <Pricing t={d.pricing} bookHref={book} bookLabel={d.common.book} />
      <Faq t={d.faq} callLabel={d.common.callUs} />
      <FinalCta t={d.finalCta} bookHref={book} bookLabel={d.common.book} whatsappText={d.common.whatsappText} hoursLine={d.footer.hoursLine} lessonsLine={d.footer.lessonsLine} />
      <JsonLd data={faqSchema(d)} />
    </>
  );
}
