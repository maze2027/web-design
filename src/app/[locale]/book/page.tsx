import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { LeadForm } from "@/components/sections/LeadForm";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Confirm } from "@/components/ui/Confirm";
import { business, GHL_CALENDAR_URL, waHref } from "@/config/business";
import { getDict } from "@/lib/dict";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return pageMetadata((await params).locale, "book");
}

export default async function Book({ params }: P) {
  const { locale } = await params;
  const d = getDict(locale);
  const b = d.book;
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} accent={b.titleAccent} sub={b.sub}>
        <div className="flex flex-wrap gap-3">
          <a href={business.phone.href} className="group flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 px-5 py-4 transition-colors hover:border-neon/60">
            <span className="grid size-11 place-items-center rounded-full bg-neon text-ink"><Icon name="phone" className="size-5" /></span>
            <span><span className="block text-xs uppercase tracking-wider text-steel">{d.common.callUs}</span><b>{business.phone.display}</b></span>
          </a>
          <a href={waHref(d.common.whatsappText)} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 px-5 py-4 transition-colors hover:border-neon/60">
            <span className="grid size-11 place-items-center rounded-full bg-neon text-ink"><Icon name="whatsapp" className="size-5" /></span>
            <span><span className="block text-xs uppercase tracking-wider text-steel">WhatsApp</span><b>{business.phone.display}</b></span>
          </a>
        </div>
      </PageHero>
      <section className="on-light relative bg-mist pb-28">
        <div aria-hidden className="h-20 bg-ink" />
        <div className="container-x -mt-20 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="relative z-10 rounded-[32px] border border-line bg-white p-6 shadow-[0_40px_100px_-50px_rgba(5,6,7,.5)] sm:p-10">
            <h2 className="text-h3">{b.formTitle}</h2>
            <p className="mt-2 text-ink-soft">{b.formSub}</p>
            <div className="mt-8">
              <LeadForm t={d.form} locale={locale} defaultLanguage={locale} />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative z-10 flex flex-col overflow-hidden rounded-[32px] border border-line bg-white p-6 sm:p-10">
            <h2 className="flex items-center gap-3 text-h3"><Icon name="calendar" className="size-6 text-green-ink" /> {b.calendarTitle}</h2>
            {GHL_CALENDAR_URL ? (
              <iframe src={GHL_CALENDAR_URL} title={b.calendarTitle} className="mt-6 min-h-[680px] w-full flex-1 rounded-2xl border-0" loading="lazy" data-lenis-prevent />
            ) : (
              <div className="grain relative mt-6 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl bg-ink p-10 text-center text-white">
                <div aria-hidden className="grid-bg absolute inset-0 opacity-30" />
                <div className="relative grid grid-cols-7 gap-1.5" aria-hidden>
                  {Array.from({ length: 28 }, (_, i) => (
                    <span key={i} className={`size-7 rounded-md ${[9, 12, 17, 22].includes(i) ? "bg-neon shadow-[0_0_14px_rgba(1,255,21,.7)]" : "bg-white/8"}`} />
                  ))}
                </div>
                <p className="relative mt-8 max-w-sm text-white/80">{b.calendarPlaceholder}</p>
                <div className="relative mt-4"><Confirm label="GHL calendar URL" /></div>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
