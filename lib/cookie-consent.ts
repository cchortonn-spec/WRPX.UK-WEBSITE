/** localStorage key for the visitor's cookie / analytics choice. */
export const COOKIE_CONSENT_KEY = "wrpx_cookie_consent";

/** Fired on the window when the visitor accepts or rejects cookies. */
export const COOKIE_CONSENT_EVENT = "wrpx-cookie-consent";

export type CookieConsent = "accepted" | "rejected";

export function getCookieConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (value === "accepted" || value === "rejected") return value;
  } catch {
    // Storage blocked (private mode, etc.): treat as no choice yet.
  }
  return null;
}

export function hasAnalyticsConsent(): boolean {
  return getCookieConsent() === "accepted";
}

export function setCookieConsent(value: CookieConsent) {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Storage blocked: choice lasts for this page view only.
  }
  window.dispatchEvent(
    new CustomEvent(COOKIE_CONSENT_EVENT, { detail: value })
  );
}
