import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Office Reception & Furniture Wrapping | Yorkshire | WRPX",
  description:
    "Office vinyl wrapping across Yorkshire and the East Midlands — reception desks, breakout joinery and fitted furniture panels. Fixed-surface film work; phased evening and weekend access.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/architectural-wrap-offices/",
  },
};

const serviceSchema = getServiceSchema(
  "Office interior vinyl wrapping — reception desks and fitted furniture",
  "Architectural vinyl wrapping for offices: reception desks, breakout kitchenette doors, meeting room joinery and built-in furniture panels across Yorkshire and the East Midlands. On-site wrapping of fixed surfaces — not removals, packing or loose furniture haulage."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Architectural Vinyl Film", item: "https://www.wrpx.co.uk/architectural-vinyl-film/" },
    { "@type": "ListItem", position: 3, name: "Office Interior Vinyl Wrapping", item: "https://www.wrpx.co.uk/architectural-wrap-offices/" },
  ],
};

const buyerQuestions = [
  {
    q: "Can staff keep working nearby?",
    a: "Often yes, when we phase by zone — reception one evening, breakout the next — and keep dust and noise localised. Strong adhesive prep may need the immediate area clear for a few hours. We agree cordons and timing with facilities before mobilising.",
  },
  {
    q: "Will the old substrate show through?",
    a: "Film hides colour and minor scuffs on sound surfaces; dark stains, open grain telegraphing, dents or delamination may still read through unless repaired or a thicker/textured film is chosen. We flag this at survey with sample on your actual panel where possible.",
  },
  {
    q: "How will it look up close at reception?",
    a: "Reception desks are inspected at arm’s length all day. We prioritise edge work, mitres and handle cut-outs. Gloss and brush-effect films show fingerprints differently to matt — samples viewed in your lobby lighting are the best predictor.",
  },
  {
    q: "Lease return and dilapidations",
    a: "Film can be removed to expose the original substrate if removal is feasible and the lease allows. We do not promise invisible removal on every material — condition at install and adhesive choice matter. Document before/after photos at handover for your records.",
  },
  {
    q: "Snagging and aftercare",
    a: "We walk the wrapped areas with your PM or facilities contact at handover. Minor edge lifts in high-contact zones can sometimes be addressed under normal use guidance; intentional damage or chemical abuse is outside typical aftercare. Cleaning instructions follow the film manufacturer’s guidance.",
  },
];

const faqItems = [
  {
    q: "What office surfaces can be vinyl wrapped?",
    a: "Reception desk fascias and panel faces, breakout kitchenette doors and drawer fronts, meeting room built-in joinery, credenza panels and flat feature walls. We wrap fixed joinery on site — not freestanding desks you would normally replace or relocate as whole units unless panels are permanently built in.",
  },
  {
    q: "Can you work around office hours?",
    a: "Yes. Evenings and weekends are common on occupied floors. Phased daytime access works when zones can be isolated. Schedule is agreed with facilities before start.",
  },
  {
    q: "How long does office vinyl wrapping last?",
    a: "Joinery film in office environments often lasts many years with appropriate cleaning. Reception edges and kitchen doors may show wear sooner. Film grade is specified per location at survey.",
  },
  {
    q: "Can you match a brand colour or RAL reference?",
    a: "We advise on the closest available architectural film to your reference and supply physical samples. The signed sample is the contract finish — not a screen swatch.",
  },
  {
    q: "Can you subcontract for our fit-out company?",
    a: "Yes — white-label by default. Your paperwork, your client relationship; photographic sign-off supplied.",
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

export default function ArchitecturalWrapOfficesPage() {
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
            <span className="text-foreground">Office interior vinyl wrapping</span>
          </nav>
        </div>
      </section>

      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Office wrapping — reception desks &amp; fitted furniture panels
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            We refresh fixed office joinery with architectural vinyl film — reception desks, breakout kitchenettes, meeting room built-ins and panelled feature walls. This is on-site surface wrapping, not office removals, packing services or loose furniture logistics.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request an office survey →
            </Link>
            <Link href="/architectural-vinyl-film/" className="btn-secondary">
              Architectural film overview
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            What we wrap in office environments
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Reception desks</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Desk fascias, returns and built-in reception joinery — brushed metal, stone-effect or corporate colour film when carcasses are sound.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Breakout kitchenettes</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Doors, drawer fronts and end panels on staff kitchens — durable finishes for daily use without replacing entire kitchen runs.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Meeting room joinery</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Credenzas, media walls and built-in storage faces — one film specification across a suite refresh.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Built-in furniture panels</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Banquette backs, booth dividers and lounge joinery with flat panel faces — aligned to the wider fit-out palette.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Feature walls and panels</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Flat wall panels in open plan and collaboration zones — woodgrain, concrete-effect or matt solids where substrates are suitable.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Door faces (assessed per item)</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Internal door faces and frames can be wrapped when condition and compliance allow. Fire-rated doors need item-specific assessment — we do not apply blanket fire-door claims to every wrap.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Questions facilities and fit-out teams ask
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
            Why teams choose vinyl wrapping over replacement
          </h2>
          <div className="space-y-6 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">Speed.</strong> New joinery means design, manufacture and install lead time. Wrapping visible panels is typically days when access is agreed.
            </p>
            <p>
              <strong className="text-foreground">Cost.</strong> Film on existing carcasses is usually well below replacement for the same visual update, subject to substrate condition.
            </p>
            <p>
              <strong className="text-foreground">Phased access.</strong> Reception one weekend, floors phased through evenings — planned with facilities, not assumed zero disruption.
            </p>
            <p>
              <strong className="text-foreground">Samples.</strong> Physical sign-off before roll-out on multi-floor programmes.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Working around a live office
          </h2>
          <ol className="space-y-6">
            {[
              { title: "Survey and scope", body: "Substrates, prep needs and unsuitable items documented before quote." },
              { title: "Film specification", body: "Samples in your lighting; corporate palette matched to available film." },
              { title: "Access scheduling", body: "Evenings, weekends or phased floors — confirmed with facilities." },
              { title: "Installation", body: "Clean, prep and wrap; areas checked before handback." },
              { title: "Photographic sign-off", body: "Handover photos in your PM format." },
            ].map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-muted leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Office vinyl wrapping — common questions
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
            Office wrapping by city
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <Link href="/architectural-wrap-offices-sheffield/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Sheffield</h3>
              <p className="mt-2 text-sm text-muted">Office architectural wrap across Sheffield, St Paul&apos;s Quarter and South Yorkshire.</p>
            </Link>
            <Link href="/architectural-wrap-offices-leeds/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Leeds</h3>
              <p className="mt-2 text-sm text-muted">Office architectural wrap across Leeds, Wellington Place and West Yorkshire.</p>
            </Link>
            <Link href="/architectural-wrap-offices-nottingham/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Nottingham</h3>
              <p className="mt-2 text-sm text-muted">Office architectural wrap across Nottingham, Lace Market and Nottinghamshire.</p>
            </Link>
            <Link href="/architectural-wrap-offices-manchester/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Manchester</h3>
              <p className="mt-2 text-sm text-muted">Office architectural wrap across Manchester, Spinningfields and Greater Manchester.</p>
            </Link>
            <Link href="/architectural-wrap-offices-leicester/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Leicester</h3>
              <p className="mt-2 text-sm text-muted">Office architectural wrap across Leicester, Meridian Business Park, Grove Park and LE1 city centre.</p>
            </Link>
            <Link href="/architectural-wrap-offices-birmingham/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Birmingham</h3>
              <p className="mt-2 text-sm text-muted">Office architectural wrap across Birmingham, Colmore Row, Brindleyplace, Jewellery Quarter and Solihull.</p>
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
            <Link href="/window-film/office-solar-film/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Office solar control window film</h3>
              <p className="mt-2 text-sm text-muted">Heat and glare reduction for glazed offices.</p>
            </Link>
            <Link href="/office-graphics-installation/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Office graphics installation</h3>
              <p className="mt-2 text-sm text-muted">Subcontract graphics for office fit-outs.</p>
            </Link>
            <Link href="/architectural-wrap-retail/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Retail counter wrapping</h3>
              <p className="mt-2 text-sm text-muted">Counters and fixtures for retail interiors.</p>
            </Link>
            <Link href="/architectural-vinyl-film/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Architectural vinyl film overview</h3>
              <p className="mt-2 text-sm text-muted">Commercial hub — sectors, projects and quoting.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Planning an office refurbishment or fit-out?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Send photos of reception and built-in joinery, access windows and your finish reference. We will scope wrapping separately from anything that needs replacement.
            </p>
            <Link href="/contact/" className="btn-primary mt-8 inline-block">
              Request an office survey →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}