import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { photosByName } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site-config";

const PAGE_PATH = "/projects/navy-kitchen-wrap-rotherham/";
const PAGE_URL = `${siteConfig.domain}${PAGE_PATH}`;
const TITLE = "Navy and Marble Kitchen Wrap, Rotherham | WRPX";
const DESCRIPTION =
  "Kitchen wrapping in Rotherham: cabinet doors, panels and the island in deep navy, with white marble-effect worktops and splashback. Supply and fit by WRPX.";

const [hero, before] = photosByName(
  "kitchen-wrap-navy-marble-rotherham-01",
  "kitchen-wrap-navy-marble-rotherham-before-01",
);

const kitchenPhotos = photosByName(
  "kitchen-wrap-navy-marble-rotherham-before-01",
  "kitchen-wrap-navy-marble-rotherham-01",
  "kitchen-wrap-navy-marble-rotherham-02",
  "kitchen-wrap-navy-marble-rotherham-03",
  "kitchen-wrap-navy-marble-rotherham-04",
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
        width: 2000,
        height: 1500,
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
      name: "Navy kitchen wrap in Rotherham",
      item: PAGE_URL,
    },
  ],
};

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: "Navy kitchen wrap in Rotherham",
  headline: "Navy kitchen wrap in Rotherham",
  url: PAGE_URL,
  creator: {
    "@type": "Organization",
    name: "WRPX",
    url: `${siteConfig.domain}/`,
  },
  description: DESCRIPTION,
  locationCreated: {
    "@type": "Place",
    name: "Rotherham",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rotherham",
      addressCountry: "GB",
    },
  },
  image: kitchenPhotos.map((photo) => `${siteConfig.domain}${photo.src}`),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Kitchen wrapping",
  serviceType: "Kitchen wrapping",
  url: PAGE_URL,
  provider: {
    "@type": "Organization",
    name: "WRPX",
    url: `${siteConfig.domain}/`,
  },
  areaServed: [{ "@type": "City", name: "Rotherham" }],
  description:
    "Supply and fit wrapping for kitchen cabinet doors, panels, island, worktops and splashback.",
};

export default function NavyKitchenWrapRotherhamPage() {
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
                Navy kitchen wrap
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Navy and Marble Kitchen Wrap in Rotherham
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            A full kitchen wrap in Rotherham. Cabinet doors, panels and the
            island finished in a deep navy, with the worktops and splashback in
            a white marble effect with soft grey veining. Supply and fit by
            WRPX.
          </p>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="container mx-auto max-w-3xl">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { photo: before, label: "Before" },
              { photo: hero, label: "After" },
            ].map(({ photo, label }) => (
              <figure key={label} className="card-float overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 384px"
                  />
                  <span className={`kw-tag${label === "After" ? " kw-tag-after" : ""}`}>{label}</span>
                </div>
                <figcaption className="border-t border-border bg-card p-4 text-sm text-muted">
                  <span className="font-medium text-foreground">{photo.caption}</span>
                  {photo.projectLine && <span className="mt-1 block">{photo.projectLine}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-4">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              What we wrapped
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              The doors, panels and island now sit in a deep navy, and the
              worktops and splashback share the same white marble effect. The
              finish is even across the doors and island, with crisp edges and
              the marble carried cleanly from the worktop up the splashback.
            </p>
            <p className="mt-4 text-muted">
              <Link
                href="/kitchen-wrapping-rotherham/"
                className="text-accent hover:underline"
              >
                Kitchen wrapping in Rotherham
              </Link>
              {" · "}
              <Link href="/kitchen-wrapping/" className="text-accent hover:underline">
                Kitchen wrapping
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pt-12">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground">Before and after</h2>
          <p className="mt-4 text-muted leading-relaxed">
            The kitchen before the wrap, then the finished navy doors, island,
            worktops and splashback.
          </p>
        </div>
      </section>
      <PortfolioGallery photos={kitchenPhotos} />

      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float p-8 text-center md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Like this finish?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us about the doors and the finish you want.
            </p>
            <Link href="/kitchen-wrapping-quote/" className="btn-primary mt-6 inline-block">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
