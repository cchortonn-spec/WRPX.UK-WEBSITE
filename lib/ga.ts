// Small helper for sending events to Google Analytics (GA4).
// The Google tag itself is loaded once by components/GoogleAnalytics.tsx
// after cookie consent. Do not load a second gtag.

import { isOwnerBrowser } from "@/lib/track-client";

/**
 * The one Google tag the site loads.
 * Google combined both properties under this tag, so loading G-XK2PXVX5XM
 * sends visits to both WRPX.UK-WEBSITE (G-XK2PXVX5XM) and WRPX (G-4D32FG8MK0,
 * the www.wrpx.co.uk stream).
 *
 * gtag/js?id=G-4D32FG8MK0 returns 404, so that measurement ID must not be
 * used as its own script. A second gtag('config') would count page views twice.
 */
export const GA_MEASUREMENT_ID = "G-XK2PXVX5XM";
export const GA_LINKED_DESTINATION_IDS = ["G-XK2PXVX5XM", "G-4D32FG8MK0"] as const;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Send a named event to the tag already on the page.
 * Never put phone numbers, emails or names in params: only safe labels.
 * Does nothing if the Google tag has not loaded (cookie choice still pending,
 * or an ad blocker) and never throws.
 */
export function sendGaEvent(
  name: string,
  params: Record<string, string | number> = {}
) {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") {
      return;
    }

    // The owner's own browser (set when the dashboard is opened) is not counted.
    if (isOwnerBrowser()) {
      return;
    }

    const pagePath = window.location.pathname;
    window.gtag("event", name, {
      page_path: pagePath,
      location: pagePath,
      ...params,
      // Makes sure the event is still sent if the click opens WhatsApp or the dialler.
      transport_type: "beacon",
    });
  } catch {
    // Blocked or unavailable analytics must never break the page.
  }
}

/** Which button on the page was clicked: floating, sticky bar, header, footer or in the page. */
export function placementOf(link: Element): string {
  if (link.classList.contains("whatsapp-float")) return "floating";
  if (link.closest(".sticky-cta-bar")) return "sticky";
  if (link.closest("header")) return "header";
  if (link.closest("footer")) return "footer";
  return "content";
}
