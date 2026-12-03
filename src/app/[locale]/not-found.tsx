import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-[calc(68px+1.5rem)]">
      <div className="container-x">
        <div className="on-dark flex min-h-[70svh] flex-col items-center justify-center rounded-frame bg-ink p-8 text-center text-white">
          <p className="font-display text-[clamp(6rem,20vw,14rem)] font-semibold leading-none text-neon">404</p>
          <h1 className="mt-4 text-h2">Wrong turn. · Te equivocaste de salida.</h1>
          <span className="lane mt-8 w-40 text-white/20" aria-hidden />
          <div className="mt-10 flex justify-center gap-3">
            <Link href="/en" className="rounded-btn bg-neon px-6 py-3.5 font-semibold text-ink">Home</Link>
            <Link href="/es" className="rounded-btn border border-white/20 px-6 py-3.5 font-semibold">Inicio</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
