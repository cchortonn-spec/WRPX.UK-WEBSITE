import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photosByName } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site-config";

const postOffice = photosByName("post-office-counter-vinyl-wrap-sheffield-after-01")[0];
const hollingwood = photosByName("hollingwood-pub-washroom-wrap-06")[0];
const londonBar = photosByName("london-bar-counter-wrap-09")[0];

const projectProof = [
  {
    photo: postOffice,
    title: "Sheffield retail counter",
    body: "Post Office counter fascia wrapped in red vinyl with logo — a local retail counter refresh in Sheffield, not a national brand endorsement.",
    href: "/projects/post-office-counter-wrap-sheffield/",
  },
  {
    photo: hollingwood,
    title: "Hollingwood pub washrooms",
    body: "Pub washroom vanity and panel wraps during a Box Construction refurbishment near Chesterfield — hospitality WC joinery, not hotel bedrooms.",
    href: "/projects/hollingwood-pub-washroom-wrap/",
  },
  {
    photo: londonBar,
    title: "London bar counter",
    body: "Hospitality bar top and panelled front wrapped on site in London — counter evidence for bars and hotel F&B, not proof of a London office.",
    href: "/projects/london-bar-counter-wrap/",
  },
] as const;

export const metadata: Metadata = {
  title: "Commercial Architectural Wrapping Yorkshire | WRPX",
  description:
    "Commercial architectural vinyl wrapping across Yorkshire and the East Midlands — counters, reception desks, hospitality joinery and fit-out panels. Domestic kitchens available; commercial installation is our lead focus.",
  alternates: { canonical: "https://www.wrpx.co.uk/architectural-vinyl-film/" },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ArchitecturalVinylFilmPage() {
  return (
    <div>
      <section className="border-b border-border bg-card py-14 md:py-18">
        <div className="container mx-auto max-w-4xl px-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Commercial architectural wrapping across Yorkshire
          </h1>
          <p className="mt-5 text-muted leading-relaxed">
            Architectural vinyl film is a durable interior finish applied to existing joinery and panels — counters, reception desks, bar fronts, washroom vanities and fitted furniture — without replacing sound carcasses. WRPX installs across Yorkshire, the East Midlands and along the M1/A1(M) corridor for contractors, operators and direct clients.
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            We also wrap domestic kitchens and furniture; this page focuses on{" "}
            <strong className="text-foreground">commercial</strong> survey, phasing and handover. Finish selection and sample books live on{" "}
            <Link href="/architectural-vinyl-finishes/" className="text-accent hover:underline">
              architectural vinyl finishes
            </Link>
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a commercial survey
            </Link>
            <Link href="/projects/" className="btn-secondary">
              View projects
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="container mx-auto max-w-4xl">
          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              What commercial architectural wrapping is
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              A trained installer cleans and prepares stable surfaces, then applies commercial-grade architectural film with heat and pressure to wrap faces, edges and detail profiles where suitable. The existing structure stays in place; the customer-facing finish changes. Programmes are phased in access windows you agree — overnight retail, weekend office, void-period student, or wing-by-wing hotel — rather than one-size-fits-all “no closure” promises.
            </p>
            <ul className="mt-5 list-inside list-disc space-y-2 text-muted">
              <li>Retail counters, till fascias and fixture panels</li>
              <li>Reception desks and office built-in joinery</li>
              <li>Pub and bar fronts, restaurant counters and washroom joinery</li>
              <li>Hotel bedroom furniture panels and communal joinery (phased)</li>
              <li>Education, student, care-home and other sector-specific pages below</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-14">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-3 text-2xl font-semibold text-foreground md:text-3xl">
            Recent commercial project proof
          </h2>
          <p className="mb-8 max-w-3xl text-muted leading-relaxed">
            Three verified installs — click through for scope photos and context.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {projectProof.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="card-float overflow-hidden hover:border-accent/60 transition-colors"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.photo.src}
                    alt={item.photo.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{item.body}</p>
                  <p className="mt-3 text-sm font-medium text-accent">View case study →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Commercial architectural wrapping — by sector
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/architectural-wrap-retail/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Retail</h3>
              <p className="mt-2 text-sm text-muted">Counters, fixtures and phased trading-window installs.</p>
            </Link>
            <Link href="/architectural-wrap-offices/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Offices</h3>
              <p className="mt-2 text-sm text-muted">Reception desks and fitted joinery — evenings and weekends.</p>
            </Link>
            <Link href="/architectural-wrap-restaurants/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Restaurants &amp; bars</h3>
              <p className="mt-2 text-sm text-muted">Bar fronts, counters and pub washroom panels.</p>
            </Link>
            <Link href="/architectural-wrap-hotels/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Hotels</h3>
              <p className="mt-2 text-sm text-muted">Reception, guest furniture panels and phased room programmes.</p>
            </Link>
            <Link href="/architectural-wrap-education/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Education</h3>
              <p className="mt-2 text-sm text-muted">Holiday-period wrapping for schools and colleges.</p>
            </Link>
            <Link href="/architectural-wrap-student-accommodation/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Student accommodation</h3>
              <p className="mt-2 text-sm text-muted">Void-period kitchen and furniture refresh.</p>
            </Link>
            <Link href="/architectural-wrap-care-homes/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Care homes</h3>
              <p className="mt-2 text-sm text-muted">Bedroom and communal joinery without full replacement.</p>
            </Link>
            <Link href="/commercial-installation/" className="card-float p-5 hover:border-accent/60 transition-colors sm:col-span-2 lg:col-span-1">
              <h3 className="font-semibold text-foreground">Commercial installation</h3>
              <p className="mt-2 text-sm text-muted">Graphics and wider commercial install support.</p>
            </Link>
          </div>
        </div>
      </section>

      <section id="contractors" className="bg-card px-4 py-14 scroll-mt-28">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
            Working with main contractors &amp; fit-out teams
          </h2>
          <div className="mt-6 space-y-6 text-muted leading-relaxed">
            <p>
              We attend as a specialist wrapping subcontract — white-label when you need it. Example:{" "}
              <strong className="text-foreground">Box Construction</strong> on the Hollingwood pub washroom refurbishment — marble-effect vanity wraps and oak-effect WC panels installed to their programme on site.
            </p>
            <p>
              <strong className="text-foreground">What we need to quote:</strong> photos, dimensions or counts, substrate condition notes, named finish or sample reference, postcode, access rules and target dates. For rollouts, the signed physical sample is the specification anchor.
            </p>
            <p>
              <strong className="text-foreground">Handover:</strong> photographic record of wrapped areas in your format, snagging walk where required, and cleaning guidance per film manufacturer — not invented certification packs.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="container mx-auto max-w-4xl">
          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Finishes vs installation — two different pages
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Choosing colour, texture and sample books is{" "}
              <Link href="/architectural-vinyl-finishes/" className="text-accent hover:underline">
                architectural vinyl finishes
              </Link>
              . Survey, prep standards, phasing and sector coverage are here. Domestic kitchen customers can still use{" "}
              <Link href="/kitchen-wrapping/" className="text-accent hover:underline">
                kitchen wrapping
              </Link>{" "}
              and the finishes page before a home survey.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="container mx-auto max-w-4xl">
          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">Coverage</h2>
            <p className="mt-4 text-muted leading-relaxed">
              Based in South Yorkshire with regular commercial work across West Yorkshire and the East Midlands,
              including Sheffield, Leeds, Doncaster, Rotherham, Barnsley, Huddersfield, Chesterfield, Wakefield,
              Bradford and Nottingham. Further afield for contractor and multi-site projects.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="container mx-auto max-w-4xl">
          <div className="card-float p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Why clients choose WRPX
            </h2>
            <ul className="mt-5 list-inside list-disc space-y-2 text-muted">
              <li>Practical commercial wrapping experience on counters and hospitality joinery</li>
              <li>Honest suitability checks — we flag strip-out scope early</li>
              <li>One point of contact from survey to handover photos</li>
              <li>{siteConfig.guaranteeYears}-year guarantee on eligible installs (as per your quote terms)</li>
              <li>Agreed samples and phased access language — not blanket closure guarantees</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Request a commercial architectural wrap survey
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Share sector, photos, access windows and finish references. We will confirm what can be wrapped, what cannot, and a realistic programme.
            </p>
            <Link href="/contact/" className="btn-primary mt-8 inline-block">
              Contact WRPX
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}