import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Beyond } from "@/components/sections/Beyond";
import { FinalCta } from "@/components/sections/FinalCta";
import { Docs } from "@/components/sections/Docs";
import { Button } from "@/components/ui/Button";
import { business, waHref } from "@/config/business";
import { getDict } from "@/lib/dict";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return pageMetadata((await params).locale, "services");
}

export default async function Services({ params }: P) {
  const { locale } = await params;
  const d = getDict(locale);
  return (
    <>
      <PageHero eyebrow={d.beyond.eyebrow} title={d.beyond.title} accent={d.beyond.titleAccent} sub={d.beyond.sub} img="evaluation">
        <div className="flex flex-wrap gap-3">
          <Button href={business.phone.href} icon="phone" size="lg">{d.common.callUs}</Button>
          <Button href={waHref(d.common.whatsappText)} variant="ghost-dark" icon="whatsapp" size="lg" external>WhatsApp</Button>
        </div>
      </PageHero>
      <Beyond t={d.beyond} ctaHref={href(locale, "book")} heading={false} />
      <Docs t={d.docs} />
      <FinalCta t={d.finalCta} bookHref={href(locale, "book")} bookLabel={d.common.book} whatsappText={d.common.whatsappText} hoursLine={d.footer.hoursLine} lessonsLine={d.footer.lessonsLine} />
    </>
  );
}
