# JK Speedy Driving School: website v2

Bilingual (EN / ES) marketing site for **JK Speedy Driving School**, 134 Somerset St, 2nd Floor, North Plainfield, NJ.
Rebuilt from scratch around the real logo palette (neon `#01FF15`, deep green `#00A60D`, white, grays, black).

**Stack:** Next.js 16 (App Router, static pages) · TypeScript · Tailwind CSS 4 · Motion (motion/react) · Lenis · self-hosted Barlow Semi Condensed (headlines) + Overpass (body). Deploys to Vercel with zero config.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000 → /en or /es
npm run build && npm start
npm run lint       # type-check
```

## Where the content came from
Google Business Profile (read Dec 2026): 5.0★ / 356 reviews, women-owned + Latino-owned, office hours Mon–Fri 9 AM–8 PM,
the full service list (nervous drivers, teen J program, Class D, written + vision test, road test prep, highway, defensive,
refreshers, home pick-up, 7-day lessons incl. evenings, ES/EN/PT/AR), notary, translation and MVC services, and the
review quotes on the site (Julian C., Amy M., Alberto Q., a parent, two short snippets). Instructors **Katia** and **Don Julio**
are named in those reviews.

Client brief (six supplied assets: flyers, summer postcard, 6-point ID checklist…) added: learn-from-zero beginner classes,
evaluations, the 6-hour package and 6-hour + road test package, "we take you to your road test", night/weekend scheduling,
ITIN help, suspended licenses & tickets, registration & plates, English classes, the 6 Points of ID checklist, and promotions.

Interview decisions: start fresh · EN + ES · hybrid dark/light look · office hours + "lessons 7 days" · notary/MVC as a
secondary page · leads → GoHighLevel + GHL calendar + call/WhatsApp · real photos to come from the client.

## Design
Layout language follows the reference site the client picked (drivana.framer.website), re-skinned to JK Speedy's
brand: the logo's neon green (`#01FF15`) replaces the reference's yellow, and none of its copy or images are used.
Warm gray canvas, floating white header card, framed photo hero with live widgets, scroll-sharpened statement,
sticky "route" timeline, neon course carousel, ticket-stub packages, dark review wall and FAQ, neon closing band.
Tokens live in `src/app/globals.css` (`@theme`). Neon is never used as text on light backgrounds (WCAG AA).

## [CONFIRM] before launch
Visible dashed yellow badges mark every placeholder. Hide them all with `NEXT_PUBLIC_SHOW_CONFIRM=false` once verified.

| Item | Where |
|---|---|
| Package prices (none appear on any asset) | `PRICES` in `src/components/sections/Pricing.tsx` |
| Promotions on/off | `promos.items[].active` in both content files. `$20 off 6-hour` and `5 students → 1 free class` are on; the `$25 summer 6-hour + road test` offer is built but **off** (seasonal) |
| Evaluation & road-test-day as separate packages | `pricing.plans`. Assets list them as services; confirm they're sold on their own |
| MVC 6 Points link | `business.mvc6Points`. The checklist deliberately shows categories, not point values |
| Package names / contents | `pricing.plans` in `src/content/en.ts` + `es.ts` |
| Instructor photos, bios, languages, attributes | `team` in content files; photo slot in `src/components/sections/Team.tsx` |
| Stock photos (Unsplash placeholders) | `src/config/images.ts`. Swap each for a client photo in `/public/photos`, then drop the `remotePatterns` entry in `next.config.ts` |
| "Our story" copy (written from the profile, not from the owners) | `about.story` in content files |
| GHL calendar widget URL | `NEXT_PUBLIC_GHL_CALENDAR_URL` |
| GHL inbound webhook | `GHL_WEBHOOK_URL` (+ optional `GHL_WEBHOOK_SECRET`) |
| Facebook / Instagram | `business.social` in `src/config/business.ts` |
| Email | `business.email` |
| Production domain | `NEXT_PUBLIC_SITE_URL` |
| Privacy policy | `privacy.body`, needs legal review |
| Teen "J" program wording, road-test car details | `lessons`, `faq` in content files |

## Leads → GoHighLevel
`POST /api/lead` validates, filters bots (honeypot, minimum fill time, per-IP rate limit) and forwards JSON to the GHL inbound webhook:
```json
{ "first_name": "Ana", "last_name": "López", "full_name": "Ana López", "phone": "+19085550101", "email": "",
  "preferred_language": "es", "service": "road-test", "experience": "ready", "best_days": "sat", "message": "",
  "sms_consent": true, "site_locale": "es", "page": "/es/reservar", "source": "jkspeedy-website",
  "tags": ["website-lead", "svc-road-test", "lang-es"], "submitted_at": "…" }
```
In GHL: Automation → new Workflow → trigger **Inbound Webhook** → paste URL into `GHL_WEBHOOK_URL`, submit a test lead,
then map the fields with a "Create/Update Contact" action. In production with no webhook set, the API returns 503 and the
form tells the visitor to call. Leads are never silently dropped. In `npm run dev` they're logged to the console.

## Structure
- `src/content/en.ts`, `es.ts`: all copy (typed; Spanish must match the English shape).
- `src/config/business.ts`: NAP, Google place ID, hours, links.
- `src/lib/i18n.ts`: locales and localized slugs (`/es/clases`, `/es/servicios`, `/es/nosotros`, `/es/reservar`, `/es/privacidad`, served via rewrites in `next.config.ts`).
- `src/proxy.ts`: English first. `/` → `/en`, unless the visitor chose Spanish with the toggle (cookie).
- `public/brand/logo-on-dark.svg`, `logo-on-light.svg`: vector logo extracted from the client PDF (transparent, cropped).

## Motion
Hero: CSS 3D perspective road with streaming lane dashes, a masked word reveal, and the logo's speedometer sweeping to 100% before drawing the check (click to replay).
Crossing "lane tape" marquee · count-up stats · cursor spotlight cards · pinned horizontal "road to your license" with a car driving a neon road (vertical timeline on mobile) ·
review carousel · rotating neon border on the featured package · traffic light red → amber → green on the final CTA · magnetic buttons · Lenis smooth scroll · scroll progress bar.
Everything honors `prefers-reduced-motion` (no Lenis, no pinning, static gauge, CSS animations off).

## SEO / a11y
Per-page titles and descriptions, canonical + hreflang (`en-US`, `es-US`, `x-default`), OG images per language (`/og/en`, `/og/es`),
`DrivingSchool` + `FAQPage` JSON-LD (no self-served AggregateRating, per Google's guidelines), sitemap with alternates.
WCAG AA contrast on all text pairs (neon is never used as text on light backgrounds; `green-ink #007A0A` is), skip link,
one H1 per page, labelled form controls, click-to-load map.
