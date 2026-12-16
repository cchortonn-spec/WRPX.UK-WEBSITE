import type { NextConfig } from "next";
import { locationRedirects } from "./lib/location-redirects";

// skipTrailingSlashRedirect is on, so each old URL needs a rule with and without the slash.
const locationRedirectRules = locationRedirects.flatMap(({ from, to }) => [
  { source: from, destination: to, statusCode: 301 as const },
  { source: from.replace(/\/$/, ""), destination: to, statusCode: 301 as const },
]);

// Must sit before the broad apex rule, or apex visitors get two hops (apex -> www, then www -> new page).
const apexLocationRedirectRules = locationRedirectRules.map((rule) => ({
  ...rule,
  has: [{ type: "host" as const, value: "wrpx.co.uk" }],
  destination: `https://www.wrpx.co.uk${rule.destination}`,
}));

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
    // Page paths only: no file extension, and not /api or /_next.
    // Next's own trailing-slash redirect is left off (skipTrailingSlashRedirect)
    // because it also 308s API routes and Meta drops the POST body.
    // This pattern is host-qualified so it cannot loop: a user redirect's
    // trailing slash is optional, and a same-host "/path" -> "/path/" rule
    // would match the destination as well.
    const apexPage =
      "/:path((?!api(?:/|$)|_next(?:/|$)|\\.well-known(?:/.*)?)(?:[^/]+/)*[^/\\.]+)";
    return [
      {
        // Before the broad apex rule, so this legacy URL does not stop on
        // the www copy of itself and redirect again.
        source: "/blog/kitchen-wrapping-cost-guide",
        has: [{ type: "host", value: "wrpx.co.uk" }],
        destination: "https://www.wrpx.co.uk/kitchen-wrapping-cost/",
        statusCode: 301,
      },
      {
        source: "/blog/kitchen-wrapping-cost-guide/",
        has: [{ type: "host", value: "wrpx.co.uk" }],
        destination: "https://www.wrpx.co.uk/kitchen-wrapping-cost/",
        statusCode: 301,
      },
      ...apexLocationRedirectRules,
      {
        source: apexPage,
        has: [
          {
            type: "host",
            value: "wrpx.co.uk",
          },
        ],
        destination: "https://www.wrpx.co.uk/:path/",
        permanent: true,
      },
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
