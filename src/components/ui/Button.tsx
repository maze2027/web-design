import Link from "next/link";
import { Icon } from "./Icon";
import { Magnetic } from "@/components/motion/Magnetic";

type Variant = "neon" | "ghost-dark" | "ghost-light" | "ink";
const styles: Record<Variant, string> = {
  neon: "bg-neon text-ink hover:shadow-[0_0_0_6px_rgba(1,255,21,.18),0_18px_50px_-10px_rgba(1,255,21,.55)]",
  "ghost-dark": "border border-white/18 text-white hover:border-neon/70 hover:bg-white/5",
  "ghost-light": "border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[.03]",
  ink: "bg-ink text-white hover:bg-graphite hover:shadow-[0_18px_40px_-12px_rgba(5,6,7,.6)]",
};

export function Button({
  href,
  children,
  variant = "neon",
  icon = "arrow",
  external,
  magnetic = true,
  className = "",
  size = "md",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: string | null;
  external?: boolean;
  magnetic?: boolean;
  className?: string;
  size?: "md" | "lg";
}) {
  const cls = `group relative inline-flex whitespace-nowrap items-center justify-center gap-2.5 overflow-hidden rounded-full font-display font-bold tracking-[-0.01em] [font-stretch:112%] transition-[box-shadow,background-color,border-color,transform] duration-500 ease-[var(--ease-out-quint)] active:scale-[.97] ${
    size === "lg" ? "h-15 px-8 text-[1.05rem]" : "h-12 px-6 text-[0.95rem]"
  } ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon ? (
        <span className="relative z-10 grid size-6 place-items-center overflow-hidden">
          <Icon name={icon} className="size-[18px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-6 flip-rtl" />
          <Icon name={icon} className="absolute size-[18px] -translate-x-6 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 flip-rtl" />
        </span>
      ) : null}
    </>
  );
  const isExternal = external || /^(https?:|tel:|mailto:)/.test(href);
  const el = isExternal ? (
    <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
