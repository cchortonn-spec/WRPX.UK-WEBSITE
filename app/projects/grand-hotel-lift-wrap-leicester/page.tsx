import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { photosByName } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site-config";

const PAGE_PATH = "/projects/grand-hotel-lift-wrap-leicester/";
const PAGE_URL = `${siteConfig.domain}${PAGE_PATH}`;
const TITLE = "Hotel Lift Interior Wrap | The Grand Hotel Leicester | WRPX";
const DESCRIPTION =
  "Lift interior wrapping at The Grand Hotel, Leicester: scratched metal wall panels, ceiling and button panel refreshed with wood-effect architectural film.";

const [hero, before] = photosByName(
  "grand-hotel-lift-wrap-leicester-01",
  "grand-hotel-lift-wrap-leicester-08",
);

const photos = photosByName(
  "grand-hotel-lift-wrap-leicester-01",
  "grand-hotel-lift-wrap-leicester-02",
  "grand-hotel-lift-wrap-leicester-03",
  "grand-hotel-lift-wrap-leicester-04",
  "grand-hotel-lift-wrap-leicester-05",
  "grand-hotel-lift-wrap-leicester-06",
  "grand-hotel-lift-wrap-leicester-07",
  "grand-hotel-lift-wrap-leicester-08",
  "grand-hotel-lift-wrap-leicester-09",
  "grand-hotel-lift-wrap-leicester-10",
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
    images: [{ url: hero.src, width: 1200, height: 1600, alt: hero.alt }],
  },
};

export default function GrandHotelLiftWrapPage() {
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
                The Grand Hotel lift
              </li>
            </ol>
          </nav>
          <p className="mt-6 text-xs font-medium uppercase tracking-wide text-accent">
            Hotel · Leicester
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Lift Interior Wrap at The Grand Hotel, Leicester
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Scratched bronze metal lift panels were wrapped in a warm
            wood-effect architectural film, with the ceiling and button panel
            finished to match. Guests step into what looks like a new lift car,
            without replacing a single panel.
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
                <div className="relative aspect-[3/4]">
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
        <div className="container mx-auto max-w-3xl space-y-6">
          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              What we wrapped
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted leading-relaxed">
              <li>Lift wall panels in a wood-effect architectural film</li>
              <li>The lift ceiling</li>
              <li>The button panel, wrapped around the controls and display</li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              We carried out the installation on site as the specialist wrapping
              subcontractor for the refurbishment.
            </p>
          </div>

          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Why wrap a lift instead of replacing panels
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Lift interiors take constant knocks from luggage, trolleys and
              cleaning. Replacing panels means specialist lift contractors and a
              lift out of service for longer. Wrapping covers the scratches and
              changes the look while the original panels stay in place, so the
              lift is back in use quickly.
            </p>
            <p className="mt-4 text-muted">
              <Link href="/architectural-wrap-hotels/" className="text-accent hover:underline">
                Hotel wrapping
              </Link>
              {" · "}
              <Link href="/architectural-vinyl-film/#samples" className="text-accent hover:underline">
                Browse finish samples
              </Link>
              {" · "}
              <Link href="/architectural-vinyl-film/" className="text-accent hover:underline">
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
              Lifts or hotel interiors looking tired?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Send photos of the lift or area, your preferred finish and any
              access restrictions. We&apos;ll confirm what can be wrapped and
              how long it will be out of use.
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
