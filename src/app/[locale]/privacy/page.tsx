import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Confirm } from "@/components/ui/Confirm";
import { getDict } from "@/lib/dict";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return pageMetadata((await params).locale, "privacy");
}

export default async function Privacy({ params }: P) {
  const { locale } = await params;
  const t = getDict(locale).privacy;
  return (
    <>
      <PageHero eyebrow={t.updated} title={t.title} />
      <section className="on-light section-y bg-mist">
        <div className="container-x max-w-3xl space-y-6 text-lead text-ink-soft">
          <Confirm label="legal review" />
          {t.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>
    </>
  );
}
