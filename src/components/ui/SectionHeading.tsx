import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  sub,
  dark,
  align = "start",
  as: H = "h2",
  className = "",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  sub?: string;
  dark?: boolean;
  align?: "start" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Reveal>
        <p className={`eyebrow ${dark ? "text-neon" : "text-green-ink"} ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      </Reveal>
      <H className={`mt-5 ${H === "h1" ? "text-h1" : "text-h2"} ${dark ? "text-white" : "text-ink"}`}>
        <SplitWords text={title} accent={accent} />
      </H>
      {sub ? (
        <Reveal delay={0.15}>
          <p className={`mt-6 text-lead ${dark ? "text-steel" : "text-ink-soft"} ${center ? "mx-auto" : ""} max-w-2xl`}>{sub}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
