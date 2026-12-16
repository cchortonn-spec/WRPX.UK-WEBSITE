import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

const isJarvisApiRoute = createRouteMatcher(["/api/jarvis(.*)"]);
const isClerkRoute = createRouteMatcher([
  "/jarvis(.*)",
  "/api/jarvis(.*)",
  "/__clerk/:path*",
]);

const handleClerk = clerkMiddleware(async (auth, request) => {
  if (isJarvisApiRoute(request)) {
    await auth.protect();
  }
});

const APEX_HOST = "wrpx.co.uk";

// Already redirected in one hop by next.config. Do not add a slash first.
const LEGACY_REDIRECT_PATHS = new Set(["/blog/kitchen-wrapping-cost-guide"]);

function needsTrailingSlash(pathname: string): boolean {
  if (pathname === "/" || pathname.endsWith("/")) return false;
  if (pathname === "/api" || pathname.startsWith("/api/")) return false;
  if (pathname === "/_next" || pathname.startsWith("/_next/")) return false;
  // sitemap.xml, robots.txt, images, and any other file.
  if (pathname.includes(".")) return false;
  if (LEGACY_REDIRECT_PATHS.has(pathname)) return false;
  return true;
}

export default function middleware(request: NextRequest, event: NextFetchEvent) {
  const pathname = request.nextUrl.pathname;
  const headerHost = (request.headers.get("host") || request.nextUrl.host)
    .split(":")[0]
    .toLowerCase();
  const apex = headerHost === APEX_HOST;
  const addSlash = needsTrailingSlash(pathname);

  const legacy =
    pathname === "/blog/kitchen-wrapping-cost-guide" ||
    pathname === "/blog/kitchen-wrapping-cost-guide/";
  if (legacy) {
    const dest = new URL(request.url);
    if (apex || headerHost === "www.wrpx.co.uk") {
      dest.protocol = "https:";
      dest.hostname = "www.wrpx.co.uk";
      dest.port = "";
    }
    dest.pathname = "/kitchen-wrapping-cost/";
    return NextResponse.redirect(dest, 301);
  }

  // One permanent redirect: apex host and a missing slash are fixed together.
  // next.config also sends apex page URLs to www with a slash; whichever
  // layer runs first finishes the hop, and the result matches neither rule.
  // Use a standard URL. NextURL remembers whether the incoming path had a
  // slash and will strip one we add when the redirect Location is serialised.
  if (apex || addSlash) {
    const dest = new URL(request.url);
    if (apex) {
      dest.protocol = "https:";
      dest.hostname = "www.wrpx.co.uk";
      dest.port = "";
    }
    if (addSlash) {
      dest.pathname = pathname.endsWith("/") ? pathname : `${pathname}/`;
    }
    return NextResponse.redirect(dest, 308);
  }

  if (isClerkRoute(request)) {
    return handleClerk(request, event);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Pages only. Files (a dot in the path), /api and /_next are excluded
    // so they never receive a trailing slash.
    "/((?!api/|_next/|.*\\..*).*)",
    "/jarvis(.*)",
    "/api/jarvis(.*)",
    "/__clerk/:path*",
  ],
};
