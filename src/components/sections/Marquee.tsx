/** Two crossing "lane tape" bands, the logo's dashed stripes as kinetic type. Pure CSS. */
export function Marquee({ items }: { items: string[] }) {
  const row = (dark: boolean) => (
    <div className="flex w-max animate-marquee items-center gap-8 pe-8 [--marquee-duration:46s] motion-reduce:animate-none">
      {[...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-8" aria-hidden={i >= items.length}>
          <span className={`whitespace-nowrap font-display text-2xl font-extrabold italic tracking-tight [font-stretch:122%] sm:text-3xl ${dark ? "text-white" : "text-ink"}`}>{t}</span>
          <span className={`flex gap-1.5 ${dark ? "text-neon" : "text-ink"}`}>
            <i className="block h-1 w-5 rounded bg-current" />
            <i className="block h-1 w-5 rounded bg-current" />
            <i className="block h-1 w-5 rounded bg-current" />
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative z-10 -my-12 overflow-hidden py-16" role="presentation">
      <div className="translate-y-6 rotate-[2.4deg] scale-x-110 border-y border-white/10 bg-ink py-3.5">{row(true)}</div>
      <div className="absolute inset-x-0 top-1/2 -translate-y-[85%] -rotate-[1.8deg] scale-x-110 bg-neon py-4 shadow-[0_0_60px_rgba(1,255,21,.35)] [&>div]:[animation-direction:reverse]">{row(false)}</div>
    </div>
  );
}
