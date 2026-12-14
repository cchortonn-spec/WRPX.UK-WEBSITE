// The four enquiry events, sent to Google Analytics 4 and Vercel Web Analytics.
// Never include a customer's name, email, phone or message.

import { track } from "@vercel/analytics";
import { sendGaEvent } from "@/lib/ga";

export const PUBLIC_ANALYTICS_EVENTS = [
  "generate_lead",
  "phone_click",
  "whatsapp_click",
  "email_click",
] as const;

export type PublicAnalyticsEvent = (typeof PUBLIC_ANALYTICS_EVENTS)[number];

const BLOCKED_PARAM_KEYS = new Set([
  "name",
  "email",
  "phone",
  "mobile",
  "message",
  "description",
  "firstName",
  "lastName",
]);

/**
 * Record one enquiry event on the current page.
 * Safe to call when analytics is blocked: failures are ignored.
 */
export function trackPublicEvent(
  name: PublicAnalyticsEvent,
  params: Record<string, string> = {}
) {
  let pagePath = "";
  try {
    pagePath = window.location.pathname || "";
  } catch {
    pagePath = "";
  }

  const properties: Record<string, string> = { page_path: pagePath, location: pagePath };
  for (const [key, value] of Object.entries(params)) {
    if (BLOCKED_PARAM_KEYS.has(key)) continue;
    if (typeof value !== "string" || value.length > 120) continue;
    properties[key] = value;
  }

  try {
    sendGaEvent(name, properties);
  } catch {
    // Google Analytics blocked.
  }

  try {
    track(name, properties);
  } catch {
    // Vercel Analytics blocked.
  }
}
