"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { redactAnalyticsUrl } from "@/lib/vercel-analytics-url";

function redactEvent<T extends { url: string }>(event: T): T {
  return { ...event, url: redactAnalyticsUrl(event.url) };
}

function redactWebAnalyticsEvent(event: BeforeSendEvent): BeforeSendEvent {
  return redactEvent(event);
}

export function VercelAnalytics() {
  return (
    <>
      <Analytics beforeSend={redactWebAnalyticsEvent} />
      <SpeedInsights
        beforeSend={(event) => ({
          ...redactEvent(event),
          ...(event.route ? { route: redactAnalyticsUrl(event.route) } : {}),
        })}
      />
    </>
  );
}
