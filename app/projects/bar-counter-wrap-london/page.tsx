import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { photosByName } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site-config";

const PAGE_PATH = "/projects/bar-counter-wrap-london/";
const PAGE_URL = `${siteConfig.domain}${PAGE_PATH}`;
const TITLE = "Bar Counter Wrap in London | WRPX";
const DESCRIPTION =
  "Bar counter tops in London, wrapped in a pale stone effect with the moulded edges included. A horseshoe bar and a long straight bar, over worn timber. Supply and fit by WRPX.";

const hero = photosByName("bar-wrap-london-01")[0];

const barPhotos = photosByName(
  "bar-wrap-london-01",
  "bar-wrap-london-02",
  "bar-wrap-london-03",
  "bar-wrap-london-04",
  "bar-wrap-london-05",
  "bar-wrap-london-06",
  "bar-wrap-london-07",
).map((photo) => ({ ...photo, href: undefined }));

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "article",
    images: [
      {
        url: hero.src,
        width: 1500,
        height: 2000,
        alt: hero.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [hero.src],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${siteConfig.domain}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Gallery",
      item: `${siteConfig.domain}/gallery/`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Bar counter wrap in London",
      item: PAGE_URL,
    },
  ],
};

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: "Bar counter wrap in London",
  headline: "Bar counter wrap in London",
  url: PAGE_URL,
  creator: {
    "@type": "Organization",
    name: "WRPX",
    url: `${siteConfig.domain}/`,
  },
  description: DESCRIPTION,
  locationCreated: {
    "@type": "Place",
    name: "London",
    address: {
      "@type": "PostalAddress",
      addressLocality: "London",
      addressCountry: "GB",
    },
  },
  image: barPhotos.map((photo) => `${siteConfig.domain}${photo.src}`),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Bar counter wrapping",
  serviceType: "Bar counter wrapping",
  url: PAGE_URL,
  provider: {
    "@type": "Organization",
    name: "WRPX",
    url: `${siteConfig.domain}/`,
  },
  areaServed: [{ "@type": "City", name: "London" }],
  description:
    "Supply and fit wrapping for bar counter tops, including moulded edges.",
};

export default function BarCounterWrapLondonPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <section className="border-b border-border bg-card py-12 md:py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/gallery/" className="hover:text-foreground">
                  Gallery
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                Bar counter wrap
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Bar Counter Wrap in London
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            A horseshoe bar and a long straight bar in London. The counter tops,
            moulded edges included, wrapped in a pale stone effect over worn old
            timber. Supply and fit by WRPX.
          </p>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="container mx-auto max-w-3xl">
          <figure className="card-float overflow-hidden">
            <div className="relative mx-auto aspect-[3/4] max-w-xl">
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 576px"
              />
            </div>
            <figcaption className="border-t border-border bg-card p-4 text-sm text-muted">
              <span className="font-medium text-foreground">{hero.caption}</span>
              {hero.projectLine && (
                <span className="mt-1 block">{hero.projectLine}</span>
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="px-4 pb-4">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              A pale stone top
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Both tops were worn timber. The pale stone effect runs over the
              moulded edge, so the horseshoe and the long bar read as one clean
              finish.
            </p>
            <p className="mt-4 text-muted">
              <Link
                href="/architectural-wrap-restaurants/"
                className="text-accent hover:underline"
              >
                Restaurant and bar wrapping
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pt-12">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground">The bars</h2>
          <p className="mt-4 text-muted leading-relaxed">
            The horseshoe, the long straight run, and the detail where the top
            meets a column and turns over the moulded edge.
          </p>
        </div>
      </section>
      <PortfolioGallery photos={barPhotos} />

      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float p-8 text-center md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Like this finish?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us about the counters and the finish you want.
            </p>
            <Link href="/contact/" className="btn-primary mt-6 inline-block">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
