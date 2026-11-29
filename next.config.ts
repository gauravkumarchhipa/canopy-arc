import type { NextConfig } from "next";
import { SITE_URL } from "./app/lib/site-url";

const LEGACY_HOST = "canopyarc.vercel.app";

const nextConfig: NextConfig = {
  async redirects() {
    if (new URL(SITE_URL).hostname === LEGACY_HOST) return [];

    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "canopyarc\\.vercel\\.app" }],
        destination: `${SITE_URL}/:path*`,
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/.well-known/assetlinks.json",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
