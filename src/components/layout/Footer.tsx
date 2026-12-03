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
    <footer className="pb-28 sm:pb-3">
      <div className="container-x">
        <p aria-hidden className="select-none pb-8 pt-4 font-display text-[clamp(3.2rem,10vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.02em] text-ink">
          {f.signoff}
        </p>
        <div className="on-dark rounded-frame bg-ink p-[clamp(1.25rem,4vw,3.5rem)] text-white">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Logo className="h-20 w-auto" />
              <p className="mt-6 max-w-sm text-muted-dark">{f.tagline}</p>
              <a href={business.google.reviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 flex w-fit items-center gap-3 rounded-[12px] bg-ink-2 px-4 py-3 transition-colors hover:bg-ink-3">
                <Icon name="google" className="size-5 text-white" />
                <span className="flex text-neon">{Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" filled className="size-4" />)}</span>
                <span className="text-sm text-white/85">
                  <b>{business.google.rating.toFixed(1)}</b> · {business.google.reviewCount} {d.common.reviews}
                </span>
              </a>
              <p className="mt-3 text-xs font-medium text-muted-dark">{d.common.ownership}</p>
            </div>
            <div>
              <h2 className="kicker">{f.visit}</h2>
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
              <h2 className="kicker">{f.hours}</h2>
              <p className="mt-5 text-white/85">{f.hoursLine}</p>
              <p className="mt-2 text-muted-dark">{f.lessonsLine}</p>
            </div>
            <nav aria-label={f.explore}>
              <h2 className="kicker">{f.explore}</h2>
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
              <div className="mt-6 text-xs">
                <Confirm label="Facebook / Instagram" />
              </div>
            </nav>
          </div>
          <div className="lane mt-14 text-white/10" aria-hidden />
          <div className="mt-6 flex flex-col gap-3 text-sm text-muted-dark sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {business.name}. {f.rights}</p>
            <Link href={href(locale, "privacy")} className="hover:text-white">{f.privacy}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
