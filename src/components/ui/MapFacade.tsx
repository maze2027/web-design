"use client";
import { useState } from "react";
import { mapEmbedSrc } from "@/config/business";
import { Icon } from "./Icon";

/** Click-to-load Google Map (no third-party requests until the visitor opts in). */
export function MapFacade({ button, note, title }: { button: string; note: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-ink">
      {on ? (
        <iframe src={mapEmbedSrc} title={title} className="absolute inset-0 size-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 grid place-items-center text-white">
          <div aria-hidden className="absolute inset-0 opacity-25 [background:repeating-linear-gradient(90deg,#fff_0_1px,transparent_1px_48px),repeating-linear-gradient(0deg,#fff_0_1px,transparent_1px_48px)]" />
          <div aria-hidden className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/20 blur-3xl" />
          <span className="relative flex flex-col items-center gap-3">
            <span className="grid size-16 place-items-center rounded-full bg-neon text-ink animate-pulse-ring transition-transform group-hover:scale-110">
              <Icon name="pin" className="size-7" />
            </span>
            <span className="font-display text-xl font-semibold">{button}</span>
            <span className="text-xs text-muted-dark">{note}</span>
          </span>
        </button>
      )}
    </div>
  );
}
