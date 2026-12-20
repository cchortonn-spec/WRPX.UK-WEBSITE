import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photosByName } from "@/lib/portfolio";
import { getServiceSchema } from "@/lib/schema";

const heroPhoto = photosByName("post-office-counter-vinyl-wrap-sheffield-after-01")[0];

export const metadata: Metadata = {
  title: "Retail Counter & Fixture Wrapping | Yorkshire | WRPX",
  description:
    "Retail counter and fixture wrapping across Yorkshire and the East Midlands — till fascias, service counters, display plinths and branded fixture panels. Phased installation around trading hours.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/architectural-wrap-retail/",
  },
};

const serviceSchema = getServiceSchema(
  "Retail counter and fixture architectural wrapping",
  "Architectural vinyl wrapping for retail counters, till fascias, display fixtures and interior panels across Yorkshire and the East Midlands. Commercial-grade film applied in agreed access windows — often overnight or before opening — with sample sign-off for brand-sensitive work."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Architectural Vinyl Film", item: "https://www.wrpx.co.uk/architectural-vinyl-film/" },
    { "@type": "ListItem", position: 3, name: "Retail Counter & Fixture Wrapping", item: "https://www.wrpx.co.uk/architectural-wrap-retail/" },
  ],
};

const faqItems = [
  {
    q: "Can wrapping fit around our opening hours?",
    a: "Usually, yes — but it depends on scope and access. A single counter fascia is often feasible in one agreed overnight or pre-opening window. Larger programmes are phased area by area so trading can continue in the rest of the unit. We agree dates with your store manager or centre management before we start; some sites need brief partial closure for prep or safety, which we flag at survey rather than promise away.",
  },
  {
    q: "Which retail surfaces can be vinyl wrapped?",
    a: "Till and service counter fascias, cash desks, display plinths, gondola end-panels, fitting room panel faces, built-in shelving back-panels and flat branded feature walls. Surfaces need to be flat or near-flat and in sound condition — we assess at survey and tell you what is not suitable.",
  },
  {
    q: "Can you match our brand colours?",
    a: "We work from physical film samples across CoverStyl, Hexis, Avery Dennison and other commercial ranges — solids, metallics, textures, woodgrains and stone effects. We can advise against RAL or Pantone references; the closest available film is agreed with you before installation. Exact print colour match is not always possible with stock film — signed-off samples are the reference for multi-site work.",
  },
  {
    q: "Can you work across multiple retail sites?",
    a: "Yes, when programme size and lead times allow. We document an agreed finish specification and sample for rollouts, and schedule sites to match your capacity. Film batches can vary slightly between production runs — we plan material so sites look consistent, and flag any batch change before it goes on wall. Photo documentation at handover is standard.",
  },
  {
    q: "How long does retail vinyl wrapping last?",
    a: "Counter and shop-front surfaces in retail environments often last several years with normal use, though high-contact edges and aggressive cleaning can show wear sooner. We specify film and edge finishing by application at survey and advise on cleaners compatible with the film you choose.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const buyerQuestions = [
  {
    q: "How does this fit our programme and opening dates?",
    a: "Tell us your target go-live date, trading hours and any centre or landlord access rules. We propose phased nights or quiet periods per area — counter first, fixtures next — so you can plan staff and customer impact. Centre RAMS and out-of-hours access are coordinated as part of the programme where required.",
  },
  {
    q: "What do you need to price the work?",
    a: "Clear photos of each surface, approximate sizes (or a simple sketch), substrate condition notes, your preferred finish (or a reference swatch), site postcode and how we get in (loading bay, alarm codes, overnight rules). For brand rollouts, the signed-off physical sample is the pricing reference.",
  },
  {
    q: "How do multi-store repeats stay consistent?",
    a: "We agree one film specification and keep a retained sample for the rollout. Material is ordered to cover the programme where possible; if a batch changes mid-programme, we discuss it before installing. Capacity and travel are scoped honestly — we will not commit to every site in a tight window without confirming installer availability.",
  },
];

export default function ArchitecturalWrapRetailPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="border-b border-border bg-card px-4 py-3">
        <div className="container mx-auto max-w-4xl">
          <nav className="text-sm text-muted">
            <Link href="/" className="text-accent hover:underline">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/architectural-vinyl-film/" className="text-accent hover:underline">Architectural Vinyl Film</Link>
            <span className="mx-2">›</span>
            <span className="text-foreground">Retail counter &amp; fixture wrapping</span>
          </nav>
        </div>
      </section>

      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Retail counter &amp; fixture wrapping across Yorkshire
              </h1>
              <p className="mt-5 text-lg text-muted leading-relaxed">
                Service counters, till fascias and display fixtures take daily wear long before the carcass needs replacing. Architectural film refreshes those visible surfaces in agreed access windows — often overnight or before opening — without a full joinery swap.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact/" className="btn-primary">
                  Request a retail survey →
                </Link>
                <Link href="/projects/post-office-counter-wrap-sheffield/" className="btn-secondary">
                  Sheffield counter case study
                </Link>
              </div>
            </div>
            <figure className="card-float overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              <figcaption className="border-t border-border px-4 py-3 text-sm text-muted">
                {heroPhoto.caption} —{" "}
                <Link href="/projects/post-office-counter-wrap-sheffield/" className="text-accent hover:underline">
                  view project
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-semibold text-foreground md:text-3xl">
            Project proof: retail counter in Sheffield
          </h2>
          <p className="text-muted leading-relaxed">
            We wrapped an existing Post Office counter fascia in Sheffield in brand red vinyl with logo application — a local retail counter refresh, not a national endorsement. Same counter structure, new customer-facing finish.{" "}
            <Link href="/projects/post-office-counter-wrap-sheffield/" className="text-accent hover:underline">
              Read the full case study
            </Link>{" "}
            or browse more work on our{" "}
            <Link href="/projects/" className="text-accent hover:underline">
              projects page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            What we wrap in retail environments
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Counter and cash desk fascias</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Till runs and service counters are the highest-contact fixtures in the unit. Wrapping tired or marked fascias in brand colour, stone effect or woodgrain updates the customer view without replacing the counter carcass.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Display plinths and fixture panels</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Gondola end-caps, plinths and built-in fixture faces align the shop floor to your current branding. Film on flat panels is faster than new manufactured units when the structure is sound.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Shop-front panel boards</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Bulkhead fascias, entrance panel boards and soffit panels in covered centres weather and mark over time. Wrapping refreshes the branded presentation without removing the panel structure.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Fitting room panels</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Door faces, dividers and surround panels pick up scuffs quickly. Wrapping gives a clean, consistent look across cubicles where the panels are suitable for film.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Built-in shelving back-panels</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Back-panels behind merchandising set the visual tone. Woodgrain, texture or solid colour film updates the backdrop without a full redecoration programme.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Feature walls and branded surfaces</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Flat brand walls, tiled service surrounds, clad columns and concession desk fronts can be wrapped where the substrate is stable. We confirm suitability at survey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Phased access — trading windows we agree with you
          </h2>
          <div className="space-y-6 text-muted leading-relaxed">
            <p>
              Retail units rarely get a free week with no customers. We schedule wrapping in access windows you approve — overnight, early morning, maintenance days or phased zones — rather than assuming the shop can stay fully open for every step.
            </p>
            <p>
              <strong className="text-foreground">Single-area turnaround.</strong> A counter fascia or one fixture bank is often achievable in one agreed quiet window when prep and access are straightforward.
            </p>
            <p>
              <strong className="text-foreground">Multi-site programmes.</strong> For rollouts we document finish specification, retained samples and site-by-site photos at handover. We work white-label for fit-out contractors and brand managers when required.
            </p>
            <p>
              <strong className="text-foreground">Shopping centre coordination.</strong> Where centre management needs RAMS, waste routes or out-of-hours permits, we build that into the programme plan upfront.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Questions retail buyers ask us
          </h2>
          <div className="space-y-4">
            {buyerQuestions.map(({ q, a }) => (
              <details key={q} className="card-float group overflow-hidden">
                <summary className="cursor-pointer list-none px-6 py-4 font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  {q}
                </summary>
                <div className="border-t border-border px-6 py-4 text-muted">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Why retailers choose vinyl wrapping over replacement
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="card-float p-6">
              <h3 className="font-semibold text-foreground mb-2">Speed</h3>
              <p className="text-sm text-muted leading-relaxed">New counters and joinery mean lead times, delivery and installation — often weeks. Wrapping visible faces is typically days or phased nights on site.</p>
            </div>
            <div className="card-float p-6">
              <h3 className="font-semibold text-foreground mb-2">Cost</h3>
              <p className="text-sm text-muted leading-relaxed">Film wrapping is usually well below equivalent replacement joinery on counters and fixtures. Savings compound on multi-site refreshes when structure is reused.</p>
            </div>
            <div className="card-float p-6">
              <h3 className="font-semibold text-foreground mb-2">Brand alignment</h3>
              <p className="text-sm text-muted leading-relaxed">An agreed film specification and signed sample is the reference for rollouts. We order to keep batches consistent and discuss any material change before it affects live sites.</p>
            </div>
            <div className="card-float p-6">
              <h3 className="font-semibold text-foreground mb-2">Reversible</h3>
              <p className="text-sm text-muted leading-relaxed">Film can be removed at a later refit, leaving the substrate for the next treatment — useful on leased units where permanent surface changes are restricted.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Who we work with in retail
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="card-float p-6">
              <h3 className="font-semibold text-foreground mb-2">Retail brand and area managers</h3>
              <p className="text-sm text-muted leading-relaxed">Direct survey, quote and programming for estate refreshes. White-label available when you need the install under your brand.</p>
            </div>
            <div className="card-float p-6">
              <h3 className="font-semibold text-foreground mb-2">Retail fit-out contractors</h3>
              <p className="text-sm text-muted leading-relaxed">Subcontract wrapping within wider fit-outs — your RAMS, your programme, consolidated handover photos per site.</p>
            </div>
            <div className="card-float p-6">
              <h3 className="font-semibold text-foreground mb-2">Property managers and landlords</h3>
              <p className="text-sm text-muted leading-relaxed">Common areas, unit handover refreshes and tenant improvement work across retail parks and centres.</p>
            </div>
            <div className="card-float p-6">
              <h3 className="font-semibold text-foreground mb-2">Print and sign companies</h3>
              <p className="text-sm text-muted leading-relaxed">Architectural wrapping install partner when graphics briefs include counter and fixture film work.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Retail vinyl wrapping — common questions
          </h2>
          <div className="space-y-4">
            {faqItems.map(({ q, a }) => (
              <details key={q} className="card-float group overflow-hidden">
                <summary className="cursor-pointer list-none px-6 py-4 font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  {q}
                </summary>
                <div className="border-t border-border px-6 py-4 text-muted">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Retail wrapping by city
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <Link href="/architectural-wrap-retail-sheffield/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Sheffield</h3>
              <p className="mt-2 text-sm text-muted">Retail interior wrapping across Sheffield, Meadowhall and Crystal Peaks.</p>
            </Link>
            <Link href="/architectural-wrap-retail-leeds/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Leeds</h3>
              <p className="mt-2 text-sm text-muted">Retail interior wrapping across Leeds, Trinity Leeds, Victoria Gate and White Rose.</p>
            </Link>
            <Link href="/architectural-wrap-retail-nottingham/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Nottingham</h3>
              <p className="mt-2 text-sm text-muted">Retail interior wrapping across Nottingham, Victoria Centre, Intu Broadmarsh and Cornerhouse.</p>
            </Link>
            <Link href="/architectural-wrap-retail-manchester/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Manchester</h3>
              <p className="mt-2 text-sm text-muted">Retail interior wrapping across Manchester Arndale, Trafford Centre, NOMA and Spinningfields.</p>
            </Link>
            <Link href="/architectural-wrap-retail-derby/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Derby</h3>
              <p className="mt-2 text-sm text-muted">Retail interior wrapping across Intu Derby, St Peter&apos;s Quarter, Cathedral Quarter and Pride Park.</p>
            </Link>
            <Link href="/architectural-wrap-retail-leicester/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Leicester</h3>
              <p className="mt-2 text-sm text-muted">Retail interior wrapping across Highcross, Fosse Park, Braunstone Gate and Leicester city centre.</p>
            </Link>
            <Link href="/architectural-wrap-retail-coventry/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Coventry</h3>
              <p className="mt-2 text-sm text-muted">Retail interior wrapping across West Orchards, Belgrade Plaza, Warwick Road and Coventry city centre.</p>
            </Link>
            <Link href="/architectural-wrap-retail-birmingham/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Birmingham</h3>
              <p className="mt-2 text-sm text-muted">Retail interior wrapping across Bullring, Grand Central, Selfridges, the Mailbox and Jewellery Quarter.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Related services
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/window-film/retail-window-film/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Retail window film</h3>
              <p className="mt-2 text-sm text-muted">Frosted privacy, decorative and solar-control film for shop windows and glazed frontages.</p>
            </Link>
            <Link href="/architectural-wrap-restaurants/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Restaurant interior vinyl wrapping</h3>
              <p className="mt-2 text-sm text-muted">Counter fascias, bar fronts and booth panels for restaurant and bar environments.</p>
            </Link>
            <Link href="/retail-fitout-graphics-installation/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Retail fit-out graphics installation</h3>
              <p className="mt-2 text-sm text-muted">Subcontract vinyl graphics installation for retail fit-out contractors and brand rollouts.</p>
            </Link>
            <Link href="/projects/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Commercial project gallery</h3>
              <p className="mt-2 text-sm text-muted">Counters, hospitality and commercial wraps with before and after photos.</p>
            </Link>
            <Link href="/architectural-vinyl-film/" className="card-float p-5 hover:border-accent/60 transition-colors sm:col-span-2">
              <h3 className="font-semibold text-foreground">Architectural vinyl film overview</h3>
              <p className="mt-2 text-sm text-muted">Full overview of commercial architectural wrapping across sectors.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Planning a retail refresh or multi-site programme?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              We survey counters and fixtures across Yorkshire and the East Midlands. Share photos, access windows and how many sites — we will advise on specification, phasing and pricing.
            </p>
            <Link href="/contact/" className="btn-primary mt-8 inline-block">
              Request a retail survey →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}