import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { photosByName } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site-config";

const PAGE_PATH = "/projects/hollingwood-pub-washroom-wrap/";
const PAGE_URL = `${siteConfig.domain}${PAGE_PATH}`;
const TITLE = "Pub Washroom Wrapping in Hollingwood | WRPX";
const DESCRIPTION =
  "Architectural vinyl wrapping for pub washrooms in Hollingwood near Chesterfield — marble-effect vanity tops and oak-effect panels during a Box Construction refurbishment.";

const hero = photosByName("hollingwood-pub-washroom-wrap-06")[0];

const photos = photosByName(
  "hollingwood-pub-washroom-wrap-06",
  "hollingwood-pub-washroom-wrap-11",
  "hollingwood-pub-washroom-wrap-02",
  "hollingwood-pub-washroom-wrap-05",
  "hollingwood-pub-washroom-wrap-03",
  "hollingwood-pub-washroom-wrap-01",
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

export default function HollingwoodPubWashroomWrapPage() {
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
                Hollingwood washrooms
              </li>
            </ol>
          </nav>
          <p className="mt-6 text-xs font-medium uppercase tracking-wide text-accent">
            Hospitality · Chesterfield area
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Pub Washroom Wrapping in Hollingwood
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Washroom vanity tops and oak-effect panel faces wrapped as part of a
            pub refurbishment near Chesterfield. WRPX supplied and fitted the
            architectural film work alongside Box Construction&apos;s wider
            programme.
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
              Surfaces on this job
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted leading-relaxed">
              <li>Vanity tops and apron fronts in a white marble-effect film</li>
              <li>Oak-effect woodgrain film on washroom partition panels</li>
              <li>Cut-outs and edges finished around commercial plumbing</li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              This is a <strong className="font-medium text-foreground">pub</strong>{" "}
              washroom project — not a hotel case study. Access and sequencing
              followed the main contractor&apos;s programme on site.
            </p>
          </div>

          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Working under a main contractor
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Box Construction led the wider refurbishment. WRPX handled the
              architectural wrapping package: surface assessment, film selection
              for the washroom environment, preparation and installation to the
              agreed programme.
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
          <h2 className="text-2xl font-semibold text-foreground">Project photos</h2>
        </div>
      </section>
      <PortfolioGallery photos={photos} />

      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float p-8 text-center md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Pub or hospitality washrooms to refresh?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us the surfaces, access windows and whether you are a venue
              or a main contractor.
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
