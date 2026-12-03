"use client";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { business } from "@/config/business";
import type { Dict } from "@/content/en";

type F = Dict["form"];
const field =
  "peer h-14 w-full rounded-2xl border border-line bg-white px-4 pt-4 text-ink outline-none transition-[border-color,box-shadow] placeholder-transparent focus:border-ink focus:shadow-[0_0_0_4px_rgba(1,255,21,.35)]";
const floating =
  "pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ink-soft transition-all duration-300 peer-focus:top-3.5 peer-focus:text-xs peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold";

function Chips<T extends string>({ name, options, value, onChange, multi }: { name: string; options: Record<T, string>; value: T[]; onChange: (v: T[]) => void; multi?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2" role={multi ? "group" : "radiogroup"} aria-label={name}>
      {(Object.keys(options) as T[]).map((k) => {
        const on = value.includes(k);
        return (
          <button
            key={k}
            type="button"
            role={multi ? "checkbox" : "radio"}
            aria-checked={on}
            onClick={() => onChange(multi ? (on ? value.filter((x) => x !== k) : [...value, k]) : [k])}
            className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95 ${on ? "border-ink bg-ink text-neon" : "border-line bg-white text-ink hover:border-ink/40"}`}
          >
            {on ? <Icon name="check" className="-ms-1 me-1.5 inline size-3.5" strokeWidth={3} /> : null}
            {options[k]}
          </button>
        );
      })}
    </div>
  );
}

export function LeadForm({ t, locale, defaultLanguage }: { t: F; locale: string; defaultLanguage: "en" | "es" }) {
  const pathname = usePathname();
  const started = useRef(Date.now());
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const [language, setLanguage] = useState<string[]>([defaultLanguage]);
  const [service, setService] = useState<string[]>(["six-hour"]);
  const [experience, setExperience] = useState<string[]>([]);
  const [days, setDays] = useState<string[]>([]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    if (!name || !phone) return setErr(t.required);
    if (phone.replace(/\D/g, "").length < 10) return setErr(t.invalidPhone);
    setErr("");
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email: fd.get("email"),
          message: fd.get("message"),
          company: fd.get("company"),
          consent: fd.get("consent") === "on",
          language: language[0],
          service: service[0],
          experience: experience[0] ?? "",
          days,
          locale,
          page: pathname,
          startedAt: started.current,
        }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="on-light relative">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
            <svg viewBox="0 0 80 80" className="size-24" aria-hidden>
              <circle cx="40" cy="40" r="36" fill="#050607" />
              <motion.path d="M24 41 L35 52 L57 29" fill="none" stroke="#01ff15" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} />
            </svg>
            <h3 className="mt-6 text-h3">{t.successTitle}</h3>
            <p className="mt-3 text-ink-soft">
              {t.successBody} <a className="font-semibold text-green-ink underline" href={business.phone.href}>{business.phone.display}</a>.
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -10 }} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="relative block">
                <input name="name" autoComplete="name" required placeholder=" " className={field} />
                <span className={floating}>{t.name} *</span>
              </label>
              <label className="relative block">
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder=" " className={field} />
                <span className={floating}>{t.phone} *</span>
              </label>
            </div>
            <label className="relative block">
              <input name="email" type="email" autoComplete="email" placeholder=" " className={field} />
              <span className={floating}>{t.email}</span>
            </label>
            <fieldset>
              <legend className="mb-2.5 text-sm font-semibold">{t.service}</legend>
              <Chips name={t.service} options={t.services} value={service} onChange={setService} />
            </fieldset>
            <fieldset>
              <legend className="mb-2.5 text-sm font-semibold">{t.experience}</legend>
              <Chips name={t.experience} options={t.experiences} value={experience} onChange={setExperience} />
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <fieldset>
                <legend className="mb-2.5 text-sm font-semibold">{t.language}</legend>
                <Chips name={t.language} options={t.languages} value={language} onChange={setLanguage} />
              </fieldset>
              <fieldset>
                <legend className="mb-2.5 text-sm font-semibold">{t.days}</legend>
                <Chips name={t.days} options={t.dayNames} value={days} onChange={setDays} multi />
              </fieldset>
            </div>
            <label className="relative block">
              <textarea name="message" rows={3} placeholder=" " className={`${field} h-auto min-h-28 resize-y pt-7`} />
              <span className={`${floating} !top-5 peer-focus:!top-3.5 peer-[:not(:placeholder-shown)]:!top-3.5`}>{t.message}</span>
            </label>
            {/* honeypot */}
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <label className="flex items-start gap-3 text-xs leading-relaxed text-ink-soft">
              <input name="consent" type="checkbox" className="mt-0.5 size-4 shrink-0 accent-[var(--color-green-ink)]" />
              {t.consent}
            </label>
            {err ? <p role="alert" className="text-sm font-semibold text-danger">{err}</p> : null}
            {status === "error" ? (
              <p role="alert" className="text-sm font-semibold text-danger">
                {t.error} <a className="underline" href={business.phone.href}>{business.phone.display}</a>.
              </p>
            ) : null}
            <button
              type="submit"
              disabled={status === "sending"}
              className="group relative flex h-15 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-ink font-display text-lg font-bold text-white transition-shadow [font-stretch:112%] hover:shadow-[0_20px_50px_-15px_rgba(5,6,7,.6)] disabled:opacity-70"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-neon transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
              <span className="relative transition-colors duration-500 group-hover:text-ink">{status === "sending" ? t.sending : t.submit}</span>
              <Icon name="arrow" className="relative size-5 transition-colors duration-500 group-hover:text-ink flip-rtl" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
