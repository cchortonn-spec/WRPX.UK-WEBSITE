import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Student Accommodation Vinyl Wrapping Peterborough | PBSA Kitchen & Furniture Refurbishment | WRPX",
  description:
    "Vinyl wrapping for student accommodation refurbishments across Peterborough and Cambridgeshire — kitchen unit doors, bedroom furniture panels, communal surfaces and reception areas wrapped during void periods. WRPX covers PBSA operators, student landlords and HMO stock across all Peterborough PE postcodes. Anglia Ruskin University Peterborough campus PE1 and surrounding student residential zones. Commercial-grade film, photographic sign-off, white-label for FM contractors. Approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M).",
  alternates: {
    canonical: "https://www.wrpx.co.uk/architectural-wrap-student-accommodation-peterborough/",
  },
};

const serviceSchema = getServiceSchema(
  "Student accommodation vinyl wrapping Peterborough — PBSA kitchen and furniture refurbishment",
  "Architectural vinyl wrapping for student accommodation refurbishments across Peterborough and Cambridgeshire. Kitchen unit doors, communal area furniture, bedroom furniture panels, reception and corridor surfaces wrapped during void periods. Covers student rental HMO accommodation, private PBSA and purpose-built student housing across all Peterborough PE postcodes. Anglia Ruskin University Peterborough campus PE1 and surrounding student residential areas. Commercial-grade film, photographic sign-off, white-label for FM contractors. Approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M)."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Architectural Vinyl Film", item: "https://www.wrpx.co.uk/architectural-vinyl-film/" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Student Accommodation Vinyl Wrapping",
      item: "https://www.wrpx.co.uk/architectural-wrap-student-accommodation/",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Peterborough",
      item: "https://www.wrpx.co.uk/architectural-wrap-student-accommodation-peterborough/",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What student accommodation surfaces do you wrap in Peterborough?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kitchen unit doors and drawer fronts in shared kitchens are the primary application in Peterborough student HMO and PBSA accommodation — communal kitchens accumulate surface wear faster than almost any other interior finish and the void period is the most practical window to address it. Bedroom wardrobe door panels, bedside cabinet fronts, desk unit panels and kitchenette unit doors within individual rooms are all within scope. Communal lounge storage unit fronts, reception desk fascias in managed PBSA buildings and corridor door panels are also regularly wrapped as part of larger Peterborough void programmes. Peterborough student accommodation spans managed PBSA blocks in the city-centre PE1 zone close to the Anglia Ruskin University Peterborough campus to privately converted terraced HMO properties in the student residential streets across the broader PE postcode area — we specify the appropriate commercial-grade film for each substrate and surface condition.",
      },
    },
    {
      "@type": "Question",
      name: "Can you complete Peterborough student accommodation properties during the summer void?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — the summer void is the primary programme window for Peterborough student accommodation vinyl wrap work. WRPX is based in South Yorkshire, approximately 1 hour 40 minutes from Peterborough via the A1(M) — a direct motorway route south from our base into Cambridgeshire. We work through accommodation blocks or HMO portfolios systematically, property by property or room by room, and confirm the schedule with your property management or facilities team before mobilisation. For larger Peterborough programmes — PBSA blocks close to the Anglia Ruskin University campus PE1 or HMO portfolios in the residential streets of the broader PE postcode zone — we run multi-day programmes to maximise productivity within tight void windows. Peterborough can also be incorporated into a broader East Anglian or East Midlands programme alongside Ipswich and Cambridge where programme volume justifies it.",
      },
    },
    {
      "@type": "Question",
      name: "Which Peterborough institution generates student accommodation demand?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Anglia Ruskin University opened its Peterborough campus in the city centre PE1 in 2022 — a rapidly growing campus bringing a new student population to the city and generating adjacent student housing demand across the city-centre PE1 zone and surrounding residential streets. The Peterborough campus is part of Anglia Ruskin&apos;s broader East Anglian and East of England expansion and is growing year on year, sustaining increasing PBSA and HMO demand from both full-time students and those transferring from other Anglia Ruskin campuses. The city&apos;s expansion and regeneration programme means the student accommodation market is growing alongside the broader city-centre development, creating consistent void-period refurbishment opportunities for HMO landlords, PBSA operators and FM contractors across the Peterborough PE postcodes.",
      },
    },
    {
      "@type": "Question",
      name: "How does vinyl wrap hold up in Peterborough student accommodation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We specify commercial-grade architectural vinyl for all student accommodation applications — not standard consumer-grade product. Commercial film applied to communal kitchen unit doors typically delivers 5 to 8 years of service life under normal use. Bedroom furniture panels in individual rooms typically last longer than communal kitchen surfaces, as the contact frequency and cleaning cycle is lower. All edges are sealed to the manufacturer specification. We provide photographic sign-off on completion for every Peterborough programme — before and after images per room or per property as agreed with your property management team.",
      },
    },
    {
      "@type": "Question",
      name: "Can you work under FM contractor or property management instructions in Peterborough?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we operate under FM contractor instructions, property management instructions or directly for PBSA operators and student landlords across Peterborough and the wider PE postcode area. Where you manage the end client relationship, we work on a white-label basis — attending site under your company instructions, providing documentation in your preferred format and not representing WRPX directly to the accommodation team. RAMS documentation is available as standard for all Peterborough commercial programmes. We cover all Peterborough PE postcodes and can extend to wider Cambridgeshire and East Anglian student and HMO accommodation in the same regional mobilisation alongside Ipswich and Cambridge.",
      },
    },
    {
      "@type": "Question",
      name: "Which Peterborough and Cambridgeshire postcodes do you cover for student accommodation wrapping?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Peterborough and surrounding PE postcode areas — PE1 (Peterborough city centre: Anglia Ruskin University Peterborough campus PE1 — the principal anchor for student accommodation demand in Peterborough, opened 2022 and growing; city-centre student accommodation and HMO properties within walking distance of the campus; the Queensgate and city-centre corridor generating proximity student demand), PE2 (Queensgate south and central east: student rental and young professional accommodation in the central-east Peterborough zone; proximity to the city-centre campus generating HMO demand in adjacent residential streets), PE3 (Bretton and north-west: residential rental and student HMO stock in the north-west Peterborough zone; proximity to the city-centre campus via public transport corridor), PE4 (Werrington and north-east: residential and rental provision in the north-east Peterborough zone generating HMO landlord demand from student and young professional tenants). WRPX is based in South Yorkshire, approximately 1 hour 40 minutes from Peterborough via the A1(M).",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function StudentAccomWrapPeterboroughPage() {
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

      {/* Breadcrumb */}
      <section className="border-b border-border bg-card px-4 py-3">
        <div className="container mx-auto max-w-4xl">
          <nav className="text-sm text-muted">
            <Link href="/" className="text-accent hover:underline">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/architectural-vinyl-film/" className="text-accent hover:underline">Architectural Vinyl Film</Link>
            <span className="mx-2">›</span>
            <Link href="/architectural-wrap-student-accommodation/" className="text-accent hover:underline">Student Accommodation Vinyl Wrapping</Link>
            <span className="mx-2">›</span>
            <span className="text-foreground">Peterborough</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Student Accommodation Vinyl Wrapping · Peterborough &amp; Cambridgeshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Student accommodation vinyl wrapping — Peterborough
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Architectural vinyl wrapping for student accommodation refurbishments
            across Peterborough and Cambridgeshire. Kitchen unit doors, bedroom
            furniture panels, communal surfaces and reception areas wrapped
            during void periods. Anglia Ruskin University Peterborough campus
            PE1 and surrounding student residential zones. PBSA operators,
            student landlords and HMO managers covered across all Peterborough
            PE postcodes. Approximately 1 hour 40 minutes from our South
            Yorkshire base via the A1(M).
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a Peterborough PBSA Quote →
            </Link>
            <Link href="/architectural-wrap-student-accommodation/" className="btn-secondary">
              Student Accommodation Wrap Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Peterborough student market */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Peterborough student accommodation vinyl wrap — the market
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Peterborough is building a university sector for the first time —
              Anglia Ruskin University opened its Peterborough campus in the
              city centre PE1 in 2022, bringing a growing student population to
              a city that is simultaneously undergoing a major regeneration and
              expansion programme. The campus occupies a prominent city-centre
              position close to the Queensgate Shopping Centre PE1, generating
              adjacent student housing demand in the surrounding city-centre PE1
              and residential PE2 zones.
            </p>
            <p>
              Anglia Ruskin&apos;s Peterborough campus is growing year on year as
              part of the university&apos;s broader East Anglian and East of
              England expansion — increasing PBSA and HMO demand from both
              full-time students and those transferring from other campuses. The
              city&apos;s growth and regeneration means the student accommodation
              market is developing rapidly, creating consistent void-period
              refurbishment opportunities for HMO landlords, PBSA operators and
              FM contractors across the PE postcodes.
            </p>
            <p>
              WRPX is based in South Yorkshire, approximately 1 hour 40 minutes
              from Peterborough via the A1(M) — a direct motorway route from our
              base into Cambridgeshire. We cover all Peterborough PE postcodes
              and can incorporate Peterborough into a broader East Anglian
              programme alongside Ipswich and Cambridge where programme volume
              justifies it.
            </p>
          </div>
        </div>
      </section>

      {/* Surfaces grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Surfaces we wrap in Peterborough student accommodation
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Shared kitchen units
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Kitchen unit doors and drawer fronts in Peterborough student
                HMO shared kitchens — the surface that accumulates visible wear
                fastest. Wrapped during the summer void to restore a clean,
                uniform finish ahead of the new academic year.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Bedroom wardrobe panels
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Wardrobe door panels and bedside cabinet fronts in Peterborough
                student rooms — wrapped alongside shared kitchen units in the
                same void programme to refresh the full accommodation without
                furniture replacement.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Reception and communal areas
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Reception desk fascias, concierge counter panels and communal
                lounge storage unit fronts in managed Peterborough PBSA buildings —
                wrapped to restore the managed appearance of high-contact
                communal surfaces within each block.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Corridor and communal doors
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Corridor door panels and communal fire door cladding throughout
                Peterborough student accommodation buildings — wrapped to
                maintain a consistent appearance across the property without
                disruption to residents during term.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Kitchenette units — individual rooms
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Kitchenette unit doors and drawer fronts within individual
                Peterborough studio or en-suite rooms — wrapped systematically
                room by room during the summer void, covering full blocks or
                selected floors as agreed with your property management team.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Communal lounge furniture
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Communal lounge storage panels and media wall unit fronts across
                managed Peterborough student accommodation — wrapped to refresh
                shared amenity spaces that accumulate wear from constant use
                across the academic year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Peterborough student accommodation wrap — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="bg-card px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related services and locations</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/architectural-wrap-student-accommodation/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Student Accommodation Wrap — Overview</p>
              <p className="mt-1 text-xs text-muted">Full student accommodation vinyl wrapping service</p>
            </Link>
            <Link href="/architectural-wrap-student-accommodation-ipswich/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Student Accommodation Wrapping Ipswich</p>
              <p className="mt-1 text-xs text-muted">Vinyl wrapping for Ipswich student accommodation</p>
            </Link>
            <Link href="/architectural-wrap-care-homes-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Care Home Wrapping Peterborough</p>
              <p className="mt-1 text-xs text-muted">Architectural vinyl wrapping for Peterborough care homes</p>
            </Link>
            <Link href="/window-film/retail-window-film-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Peterborough and Cambridgeshire</p>
            </Link>
            <Link href="/window-film/gym-window-film-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">Window film for Peterborough gyms and leisure facilities</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Request a Quote</p>
              <p className="mt-1 text-xs text-muted">Get in touch for a Peterborough student accommodation enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Peterborough student accommodation wrap — get a quote
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us your Peterborough accommodation property, the surfaces and
              the void window. We work with HMO landlords, PBSA operators and FM
              contractors across all Peterborough PE postcodes. White-label by
              default. Approximately 1 hour 40 minutes from South Yorkshire via
              the A1(M).
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Request a Peterborough PBSA Quote →
              </Link>
              <Link href="/architectural-wrap-student-accommodation/" className="btn-secondary">
                Student Accommodation Wrap Overview
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
