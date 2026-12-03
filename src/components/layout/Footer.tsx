import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { Confirm } from "@/components/ui/Confirm";
import { business, directionsHref, waHref } from "@/config/business";
import { href, type Locale } from "@/lib/i18n";
import type { Dict } from "@/content/en";

export function Footer({ locale, d }: { locale: Locale; d: Dict }) {
  const f = d.footer;
  const links = [
    { label: d.nav.lessons, to: href(locale, "lessons") },
    { label: d.nav.services, to: href(locale, "services") },
    { label: d.nav.about, to: href(locale, "about") },
    { label: d.nav.book, to: href(locale, "book") },
  ];
  return (
    <footer className="grain relative overflow-hidden bg-ink pb-28 pt-20 text-white sm:pb-10">
      <div className="lane-dashes absolute inset-x-0 top-0 opacity-60" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo className="h-20 w-auto" />
            <p className="mt-6 max-w-sm text-steel">{f.tagline}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/12 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
              <span className="size-1.5 rounded-full bg-neon" /> {d.common.ownership}
            </p>
            <a href={business.google.reviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex w-fit items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 transition-colors hover:bg-white/10">
              <Icon name="google" className="size-5 text-white" />
              <span className="flex text-neon">{Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" filled className="size-4" />)}</span>
              <span className="text-sm text-white/85">
                <b>{business.google.rating.toFixed(1)}</b> · {business.google.reviewCount} {d.common.reviews}
              </span>
            </a>
          </div>
          <div>
            <h2 className="eyebrow text-neon">{f.visit}</h2>
            <address className="mt-5 not-italic text-white/85">
              {business.address.street}
              <br />
              {business.address.city}, {business.address.region} {business.address.postalCode}
            </address>
            <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-neon hover:underline">
              {d.common.directions} <Icon name="arrow" className="size-4 flip-rtl" />
            </a>
            <div className="mt-6 space-y-2">
              <a href={business.phone.href} className="flex items-center gap-2 text-white/85 hover:text-neon">
                <Icon name="phone" className="size-4" /> {business.phone.display}
              </a>
              <a href={waHref(d.common.whatsappText)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/85 hover:text-neon">
                <Icon name="whatsapp" className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
          <div>
            <h2 className="eyebrow text-neon">{f.hours}</h2>
            <p className="mt-5 text-white/85">{f.hoursLine}</p>
            <p className="mt-2 text-steel">{f.lessonsLine}</p>
          </div>
          <nav aria-label={f.explore}>
            <h2 className="eyebrow text-neon">{f.explore}</h2>
            <ul className="mt-5 space-y-2.5">
              {links.map((l) => (
                <li key={l.to}>
                  <Link href={l.to} className="group inline-flex items-center gap-2 text-white/85 hover:text-white">
                    <span className="h-px w-0 bg-neon transition-all duration-500 group-hover:w-4" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-2 text-xs">
              <Confirm label="Facebook / Instagram" />
            </div>
          </nav>
        </div>

        <p aria-hidden className="pointer-events-none mt-20 select-none whitespace-nowrap text-center font-display text-[min(12.5vw,190px)] font-black italic leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.14)] [font-stretch:125%]">
          JK SPEEDY
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {business.name}. {f.rights}</p>
          <Link href={href(locale, "privacy")} className="hover:text-white">{f.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
