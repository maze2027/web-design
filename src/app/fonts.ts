import localFont from "next/font/local";

/** Condensed display face for headlines. */
export const display = localFont({
  src: [
    { path: "../fonts/barlow-semi-condensed-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/barlow-semi-condensed-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/barlow-semi-condensed-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-display-face",
  display: "swap",
});

/** Body face. */
export const body = localFont({
  src: [{ path: "../fonts/overpass-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-body-face",
  display: "swap",
});
