import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { photosByName } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site-config";

const PAGE_PATH = "/projects/london-bar-counter-wrap/";
const PAGE_URL = `${siteConfig.domain}${PAGE_PATH}`;
const TITLE = "Bar Counter Architectural Wrap in London | WRPX";
const DESCRIPTION =
  "Hospitality bar counter wrapping in London: bar tops and raised-panel fronts refreshed with architectural film. Direct-client counter competence from WRPX.";

const hero = photosByName("london-bar-counter-wrap-09")[0];

const photos = photosByName(
  "london-bar-counter-wrap-09",
  "london-bar-counter-wrap-12",
  "london-bar-counter-wrap-05",
  "london-bar-counter-wrap-08",
  "london-bar-counter-wrap-03",
  "london-bar-counter-wrap-01",
  "london-bar-counter-wrap-02",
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
    images: [{ url: hero.src, width: 1500, height: 2000, alt: hero.alt }],
  },
};

export default function LondonBarCounterWrapPage() {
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
                London bar counter
              </li>
            </ol>
          </nav>
          <p className="mt-6 text-xs font-medium uppercase tracking-wide text-accent">
            Hospitality · London
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Bar Counter Wrap in London
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            A hospitality bar countertop and raised-panel front were prepared
            and wrapped on site. Worn surfaces got a durable new finish without
            replacing the fitted bar.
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
              <li>Bar countertop in a light architectural film</li>
              <li>Raised-panel bar front and related panel faces</li>
              <li>Edge profiles and mouldings worked on site</li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              This London job shows counter competence on a hospitality bar. It
              does not mean WRPX has a London office or a standing London team —
              project travel is agreed per job.
            </p>
          </div>

          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Preparation mattered
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              The original top was worn and uneven. Preparation and film choice
              decided the finish quality as much as the application itself. We
              assess substrate condition before promising a wrap.
            </p>
            <p className="mt-4 text-muted">
              <Link
                href="/architectural-wrap-restaurants/"
                className="text-accent hover:underline"
              >
                Restaurant &amp; pub wrapping
              </Link>
              {" · "}
              <Link
                href="/architectural-wrap-hotels/"
                className="text-accent hover:underline"
              >
                Hotel wrapping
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
              Planning a bar or counter wrap?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Share photos, edge details and your programme. We&apos;ll confirm
              what can be wrapped and what preparation is needed.
            </p>
            <Link href="/contact/" className="btn-primary mt-6 inline-block">
              Request a commercial survey
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
