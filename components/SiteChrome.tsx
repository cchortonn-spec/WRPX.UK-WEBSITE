"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCtaBar } from "@/components/StickyCtaBar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ChristmasOverlay } from "@/components/ChristmasOverlay";
import { NewYearOverlay } from "@/components/NewYearOverlay";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { ViewportFit } from "@/components/ViewportFit";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isJarvis = pathname?.startsWith("/jarvis");
  // The analytics dashboard is a private app screen: no public header, footer or Christmas extras.
  const isDashboard = pathname?.startsWith("/dashboard");

  if (isJarvis || isDashboard) {
    return <>{children}</>;
  }

  return (
    <>
      <ViewportFit />
      <Header />
      <main className="pb-4 lg:pb-0">{children}</main>
      <Footer />
      <StickyCtaBar />
      <WhatsAppFloat />
      <ChristmasOverlay />
      <NewYearOverlay />
      <CookieConsentBanner />
    </>
  );
}
