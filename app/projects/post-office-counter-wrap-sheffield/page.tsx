import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { photosByName } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site-config";

const PAGE_PATH = "/projects/post-office-counter-wrap-sheffield/";
const PAGE_URL = `${siteConfig.domain}${PAGE_PATH}`;
const TITLE = "Post Office Counter Wrap in Sheffield | WRPX";
const DESCRIPTION =
  "Retail counter vinyl wrapping in Sheffield: a Post Office counter fascia wrapped in brand red with logo. Supply and fit by WRPX — no counter replacement.";

const hero = photosByName("post-office-counter-vinyl-wrap-sheffield-after-01")[0];

const photos = photosByName(
  "post-office-counter-vinyl-wrap-sheffield-after-01",
  "post-office-counter-vinyl-wrap-sheffield-after-02",
  "post-office-counter-vinyl-wrap-sheffield-after-03",
  "post-office-counter-vinyl-wrap-sheffield-after-04",
  "post-office-counter-vinyl-wrap-sheffield-before-01",
  "post-office-counter-vinyl-wrap-sheffield-before-03",
  "post-office-counter-vinyl-wrap-sheffield-in-progress-01",
  "post-office-counter-vinyl-wrap-sheffield-in-progress-03",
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
    images: [{ url: hero.src, width: 1500, height: 2000, alt: hero.alt }],
  },
};

export default function PostOfficeCounterWrapPage() {
  return (
    <div>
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
                <Link href="/projects/" className="hover:text-foreground">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                Post Office counter
              </li>
            </ol>
          </nav>
          <p className="mt-6 text-xs font-medium uppercase tracking-wide text-accent">
            Retail · Sheffield
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Post Office Counter Wrap in Sheffield
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            The existing counter fascia was wrapped in brand red vinyl with the
            Post Office logo applied. Same counter structure, new finish — ready
            for trading without a full fixture replacement.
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
        <div className="container mx-auto max-w-3xl space-y-6">
          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              What we wrapped
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted leading-relaxed">
              <li>Counter front fascia in solid brand red</li>
              <li>Logo applied to the wrapped face</li>
              <li>Edges and openings trimmed on site</li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              This is a direct-client retail counter job in Sheffield. Naming the
              premises describes the work we did — it is not a corporate
              endorsement.
            </p>
          </div>

          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Why wrapping suited this counter
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              The carcass and layout still worked. The finish did not. Architectural
              vinyl refreshed the fascia and branding face without ripping out a
              serviceable retail counter.
            </p>
            <p className="mt-4 text-muted">
              <Link
                href="/architectural-wrap-retail/"
                className="text-accent hover:underline"
              >
                Retail counter &amp; fixture wrapping
              </Link>
              {" · "}
              <Link
                href="/architectural-vinyl-film/"
                className="text-accent hover:underline"
              >
                Architectural wrapping overview
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pt-12">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground">
            Before, during and after
          </h2>
        </div>
      </section>
      <PortfolioGallery photos={photos} />

      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float p-8 text-center md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Need a retail counter wrap?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Send photos of the counter, approximate sizes and your opening or
              handover date.
            </p>
            <Link href="/contact/" className="btn-primary mt-6 inline-block">
              Request a retail survey
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
