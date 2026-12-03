import type { NextConfig } from "next";
import { esSlugPairs } from "./src/lib/i18n";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // [CONFIRM] stock placeholders; remove once the client's photos live in /public/photos
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async rewrites() {
    return esSlugPairs.map(({ en, es }) => ({ source: `/es/${es}`, destination: `/es/${en}` }));
  },
  async redirects() {
    return esSlugPairs.map(({ en, es }) => ({ source: `/es/${en}`, destination: `/es/${es}`, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
export default nextConfig;
