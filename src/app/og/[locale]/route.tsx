import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const COPY = {
  en: { l1: "Nervous at first.", l2: "Confident for life.", sub: "Driving lessons · North Plainfield, NJ · Rated 5.0 on Google" },
  es: { l1: "Nervioso al principio.", l2: "Seguro para siempre.", sub: "Clases de manejo · North Plainfield, NJ · 5.0 en Google" },
};

export const dynamic = "force-static";
export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "es" }];
}

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = COPY[locale === "es" ? "es" : "en"];
  const logo = await readFile(join(process.cwd(), "public/brand/logo-on-dark.svg"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#050607", padding: 64, color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <img src={logoSrc} width={300} height={162} alt="" />
          <div style={{ display: "flex", gap: 10 }}>
            {["#ffffff22", "#ffffff22", "#01ff15"].map((bg, i) => (
              <div key={i} style={{ width: 34, height: 34, borderRadius: 34, background: bg, boxShadow: i === 2 ? "0 0 30px #01ff15" : "none" }} />
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 900, letterSpacing: -2 }}>{c.l1}</div>
          <div style={{ fontSize: 76, fontWeight: 900, fontStyle: "italic", color: "#01ff15", letterSpacing: -2 }}>{c.l2}</div>
          <div style={{ display: "flex", marginTop: 28, gap: 14 }}>
            {Array.from({ length: 14 }, (_, i) => <div key={i} style={{ width: 40, height: 7, borderRadius: 6, background: "#01ff15" }} />)}
          </div>
          <div style={{ marginTop: 26, fontSize: 30, color: "#9a9c9f" }}>{c.sub}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
