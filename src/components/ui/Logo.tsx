import Image from "next/image";

export function Logo({ variant = "dark", className = "h-12 w-auto", priority }: { variant?: "dark" | "light"; className?: string; priority?: boolean }) {
  return (
    <Image
      src={variant === "dark" ? "/brand/logo-on-dark.svg" : "/brand/logo-on-light.svg"}
      alt="JK Speedy Driving School"
      width={986}
      height={534}
      priority={priority}
      unoptimized
      className={className}
    />
  );
}
