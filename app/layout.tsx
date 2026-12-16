import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { VercelAnalytics } from "@/components/VercelAnalytics";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { getLocalBusinessSchema } from "@/lib/schema";
import { googleReviews } from "@/lib/google-reviews";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wrpx.co.uk"),
  title: "Kitchen & Commercial Vinyl Installation | South Yorkshire | WRPX",
  description:
    "WRPX installs kitchen wraps, commercial window graphics, wall wraps and floor graphics across South Yorkshire. 7+ years experience. 5-year guarantee. Free survey.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/",
  },
  openGraph: {
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

// Lock the page width to the screen so it re-fits when a phone rotates or folds.
// Pinch-zoom is still allowed (no maximumScale / userScalable) for accessibility.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  viewportFit: "cover",
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = getLocalBusinessSchema();
  const reviewSchema = googleReviews.reviews.map((item) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: item.name,
    },
    reviewBody: item.quote,
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
      worstRating: "1",
    },
    itemReviewed: {
      "@type": "LocalBusiness",
      name: "WRPX",
    },
  }));
  const aggregateRatingSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "WRPX",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(googleReviews.rating),
      reviewCount: String(googleReviews.reviewCount ?? googleReviews.reviews.length),
      bestRating: "5",
      worstRating: "1",
    },
    review: reviewSchema,
  };

  return (
    <html lang="en">
      <head>
        {/* Google Search Console: add your property at https://www.wrpx.co.uk, choose HTML tag, copy the content value and paste below */}
        <meta name="google-site-verification" content="" />
        <meta name="business-profile-verification" content="meBX6rTeyJeIEEY-goG1viVWzT564TberCMnLY89TcM" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(aggregateRatingSchema),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} min-h-dvh antialiased`}
      >
        <ClerkProvider
          afterSignOutUrl="/jarvis/"
          signInFallbackRedirectUrl="/jarvis/"
          signInForceRedirectUrl="/jarvis/"
        >
          <SiteChrome>{children}</SiteChrome>
          <AnalyticsTracker />
          <VercelAnalytics />
          <GoogleAnalytics />
        </ClerkProvider>
      </body>
    </html>
  );
}
