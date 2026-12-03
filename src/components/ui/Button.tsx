import Link from "next/link";
import { Icon } from "./Icon";

type Variant = "neon" | "ink" | "paper" | "ghost-dark" | "ghost-light";
const styles: Record<Variant, { btn: string; tile: string }> = {
  neon: { btn: "bg-neon text-ink hover:bg-[#3dff4c]", tile: "bg-ink text-neon" },
  ink: { btn: "bg-ink text-white hover:bg-ink-3", tile: "bg-neon text-ink" },
  paper: { btn: "bg-paper text-ink hover:bg-sand", tile: "bg-ink text-neon" },
  "ghost-dark": { btn: "border border-white/18 text-white hover:border-white/40 hover:bg-white/5", tile: "bg-white/10 text-neon" },
  "ghost-light": { btn: "border border-ink/15 text-ink hover:border-ink/35 hover:bg-ink/[.03]", tile: "bg-ink text-neon" },
};

/** Pill-less rectangular button with an arrow tile, as in the design reference. */
export function Button({
  href,
  children,
  variant = "neon",
  icon = "arrow",
  external,
  className = "",
  size = "md",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: string | null;
  external?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const s = styles[variant];
  const h = size === "lg" ? "h-[60px] text-[1.05rem] ps-6" : size === "sm" ? "h-11 text-[0.9rem] ps-4" : "h-[54px] text-[0.98rem] ps-5";
  const tile = size === "sm" ? "size-8" : size === "lg" ? "size-11" : "size-10";
  const cls = `group inline-flex items-center gap-3 whitespace-nowrap rounded-btn font-semibold transition-colors duration-300 active:scale-[.98] ${icon ? "pe-[7px]" : "pe-5"} ${h} ${s.btn} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className={`relative grid ${tile} shrink-0 place-items-center overflow-hidden rounded-[7px] ${s.tile}`}>
          <Icon name={icon} className="size-[18px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-10 flip-rtl" />
          <Icon name={icon} className="absolute size-[18px] -translate-x-10 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 flip-rtl" />
        </span>
      ) : null}
    </>
  );
  const isExternal = external || /^(https?:|tel:|mailto:)/.test(href);
  return isExternal ? (
    <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
