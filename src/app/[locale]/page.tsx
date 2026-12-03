import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Stops } from "@/components/sections/Stops";
import { Courses } from "@/components/sections/Courses";
import { Reviews } from "@/components/sections/Reviews";
import { Team } from "@/components/sections/Team";
import { Promos } from "@/components/sections/Promos";
import { Pricing } from "@/components/sections/Pricing";
import { Beyond } from "@/components/sections/Beyond";
import { Docs } from "@/components/sections/Docs";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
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
      <Hero t={d.hero} bookHref={book} offersHref={href(locale, "home", "offers")} bookLabel={d.common.book} callLabel={d.common.call} />
      <Statement t={d.statement} />
      <Stops t={d.stops} />
      <Courses t={d.courses} lessons={d.lessons} bookHref={book} bookLabel={d.courses.book} allHref={href(locale, "lessons")} allLabel={d.common.seeAll} />
      <Pricing t={d.pricing} bookHref={book} bookLabel={d.common.book} />
      <Promos t={d.promos} bookHref={book} />
      <Team t={d.team} bookHref={book} bookLabel={d.common.book} />
      <Reviews t={d.reviews} readLabel={d.common.readReviews} reviewsLabel={d.common.reviews} ratingLabel={d.common.googleRating} />
      <Beyond t={d.beyond} ctaHref={href(locale, "services")} />
      <Docs t={d.docs} />
      <Faq t={d.faq} callLabel={d.common.callUs} />
      <FinalCta t={d.finalCta} bookHref={book} bookLabel={d.common.book} whatsappText={d.common.whatsappText} hoursLine={d.footer.hoursLine} lessonsLine={d.footer.lessonsLine} />
      <JsonLd data={faqSchema(d)} />
    </>
  );
}
