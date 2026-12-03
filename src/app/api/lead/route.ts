import { NextResponse } from "next/server";

/**
 * Lead intake → GoHighLevel inbound webhook (GHL_WEBHOOK_URL).
 * Spam guards: honeypot, minimum fill time, per-IP rate limit, server-side validation.
 */
const hits = new Map<string, number[]>();
const LIMIT = 5, WINDOW = 10 * 60 * 1000;

const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const LANGS = ["en", "es", "pt", "ar"];
const SERVICES = ["six-hour", "six-hour-road", "road-test", "evaluation", "nervous", "paperwork", "english", "other"];
const EXPERIENCE = ["none", "some", "ready", "licensed"];
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Bots: honeypot filled or submitted faster than a human could type → pretend success.
  if (clean(body.company) || now - Number(body.startedAt || 0) < 2500) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 30);
  const digits = phone.replace(/\D/g, "");
  if (!name || digits.length < 10 || digits.length > 15) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const [firstName, ...rest] = name.split(/\s+/);
  const language = LANGS.includes(clean(body.language)) ? clean(body.language) : "en";
  const service = SERVICES.includes(clean(body.service)) ? clean(body.service) : "other";
  const experience = EXPERIENCE.includes(clean(body.experience)) ? clean(body.experience) : "";
  const days = Array.isArray(body.days) ? body.days.filter((d): d is string => typeof d === "string" && DAYS.includes(d)) : [];

  const payload = {
    first_name: firstName,
    last_name: rest.join(" "),
    full_name: name,
    phone: digits.length === 10 ? `+1${digits}` : `+${digits}`,
    email: clean(body.email, 200),
    preferred_language: language,
    service,
    experience,
    best_days: days.join(", "),
    message: clean(body.message, 2000),
    sms_consent: body.consent === true,
    site_locale: clean(body.locale, 5),
    page: clean(body.page, 200),
    source: "jkspeedy-website",
    tags: ["website-lead", `svc-${service}`, `lang-${language}`],
    submitted_at: new Date(now).toISOString(),
  };

  const url = process.env.GHL_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[lead] GHL_WEBHOOK_URL not set; lead logged only:", payload);
      return NextResponse.json({ ok: true, dev: true });
    }
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.GHL_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.GHL_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`GHL ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[lead] delivery failed", e);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
