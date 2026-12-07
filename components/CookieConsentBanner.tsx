"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getCookieConsent,
  setCookieConsent,
} from "@/lib/cookie-consent";

/**
 * Simple Accept / Reject bar. Google Analytics only starts after Accept.
 */
export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getCookieConsent() === null) {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!visible) {
      document.body.classList.remove("cookie-consent-visible");
      return;
    }
    document.body.classList.add("cookie-consent-visible");
    return () => document.body.classList.remove("cookie-consent-visible");
  }, [visible]);

  if (!visible) return null;

  function choose(value: "accepted" | "rejected") {
    setCookieConsent(value);
    setVisible(false);
  }

  return (
    <div className="cookie-consent" role="dialog" aria-label="Cookie choices">
      <div className="cookie-consent__inner">
        <p className="cookie-consent__text">
          We use cookies to understand how people use this site (Google Analytics).
          Essential cookies keep the site working. See our{" "}
          <Link href="/privacy/" className="cookie-consent__link">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="cookie-consent__actions">
          <button
            type="button"
            className="cookie-consent__btn cookie-consent__btn--reject"
            onClick={() => choose("rejected")}
          >
            Reject
          </button>
          <button
            type="button"
            className="cookie-consent__btn cookie-consent__btn--accept"
            onClick={() => choose("accepted")}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
