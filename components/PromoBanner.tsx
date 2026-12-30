"use client";

import Link from "next/link";
import { useSeasonActive } from "@/lib/use-season-active";

/**
 * Clickable booking strip across the top of the header. The month it mentions
 * follows the "january" and "february" dates in lib/seasonal-config.ts.
 * Styling: "promo-banner" in app/globals.css.
 */
export function PromoBanner() {
  const january = useSeasonActive("january");
  const february = useSeasonActive("february");
  if (!january && !february) return null;

  const month = february ? "February" : "January";

  return (
    <Link href="/contact/" className="promo-banner">
      <span className="promo-banner-inner">
        <span className="promo-banner-text">
          <span className="promo-banner-long">
            <strong>New year, new kitchen</strong>
            <span className="promo-banner-dash" aria-hidden="true">
              —
            </span>
            now booking {month} installs
          </span>
          <span className="promo-banner-short">Now booking {month}</span>
        </span>
        <span className="promo-banner-cta">
          Book a survey <span aria-hidden="true">→</span>
        </span>
      </span>
    </Link>
  );
}
