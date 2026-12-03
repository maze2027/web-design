import { SHOW_CONFIRM } from "@/config/business";

/** Visible marker for unverified placeholder content. Hidden with NEXT_PUBLIC_SHOW_CONFIRM=false. */
export function Confirm({ label }: { label: string }) {
  if (!SHOW_CONFIRM) return null;
  return <span className="confirm-badge" title="Placeholder: verify before launch">[CONFIRM] {label}</span>;
}
