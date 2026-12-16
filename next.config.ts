import type { NextConfig } from "next";
import { locationRedirects } from "./lib/location-redirects";

// skipTrailingSlashRedirect is on, so each old URL needs a rule with and without the slash.
const locationRedirectRules = locationRedirects.flatMap(({ from, to }) => [
  { source: from, destination: to, statusCode: 301 as const },
  { source: from.replace(/\/$/, ""), destination: to, statusCode: 301 as const },
]);

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Meta POSTs to /api/whatsapp/webhook (no trailing slash). Without this,
  // Next.js returns 308 and Meta often drops the POST body on redirect.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {
        source: "/api/whatsapp/webhook",
        destination: "/api/whatsapp/webhook/",
      },
      {
        source: "/api/meta/leadgen/webhook",
        destination: "/api/meta/leadgen/webhook/",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "wrpx.co.uk",
          },
        ],
        destination: "https://www.wrpx.co.uk/:path*",
        permanent: true,
      },
      {
        source: "/blog/kitchen-wrapping-cost-guide",
        destination: "/kitchen-wrapping-cost/",
        statusCode: 301,
      },
      {
        source: "/blog/kitchen-wrapping-cost-guide/",
        destination: "/kitchen-wrapping-cost/",
        statusCode: 301,
      },
      ...locationRedirectRules,
    ];
  },
};

export default nextConfig;
