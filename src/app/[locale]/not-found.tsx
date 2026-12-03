import Link from "next/link";
import { Road } from "@/components/ui/Road";

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[80svh] items-center overflow-hidden bg-ink pt-[var(--header-h)] text-white">
      <Road className="-z-10 h-1/2" speed="2s" />
      <div className="container-x text-center">
        <p className="font-display text-[clamp(6rem,20vw,14rem)] font-black italic leading-none text-neon glow-text [font-stretch:125%]">404</p>
        <h1 className="mt-4 text-h2">Wrong turn. · Te equivocaste de salida.</h1>
        <div className="mt-10 flex justify-center gap-3">
          <Link href="/en" className="rounded-full bg-neon px-6 py-3 font-bold text-ink">Home</Link>
          <Link href="/es" className="rounded-full border border-white/20 px-6 py-3 font-bold">Inicio</Link>
        </div>
      </div>
    </section>
  );
}
