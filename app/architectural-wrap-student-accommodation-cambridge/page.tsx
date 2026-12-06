import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Student Accommodation Vinyl Wrapping Cambridge | PBSA Kitchen & Furniture Refurbishment | WRPX",
  description:
    "Vinyl wrapping for student accommodation refurbishments across Cambridge and Cambridgeshire — kitchen unit doors, bedroom furniture panels, communal surfaces and reception areas wrapped during void periods. WRPX covers PBSA operators, student landlords and HMO stock across all Cambridge CB postcodes. University of Cambridge colleges, Anglia Ruskin University Cambridge CB1, Newnham and Hills Road student zones. Commercial-grade film, photographic sign-off, white-label for FM contractors. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/architectural-wrap-student-accommodation-cambridge/",
  },
};

const serviceSchema = getServiceSchema(
  "Student accommodation vinyl wrapping Cambridge — PBSA kitchen and furniture refurbishment",
  "Architectural vinyl wrapping for student accommodation refurbishments across Cambridge and Cambridgeshire. Kitchen unit doors, communal area furniture, bedroom furniture panels, reception and corridor surfaces wrapped during void periods. Covers student rental HMO accommodation, private PBSA and purpose-built student housing across all Cambridge CB postcodes. University of Cambridge colleges, Anglia Ruskin University Cambridge CB1, Newnham CB3, Hills Road CB2 and surrounding student residential zones. Commercial-grade film, photographic sign-off, white-label for FM contractors. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14."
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
      name: "Cambridge",
      item: "https://www.wrpx.co.uk/architectural-wrap-student-accommodation-cambridge/",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What student accommodation surfaces do you wrap in Cambridge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kitchen unit doors and drawer fronts in shared kitchens are the primary application in Cambridge student HMO and PBSA accommodation — communal kitchens accumulate surface wear faster than almost any other interior finish and the void period is the most practical window to address it. Bedroom wardrobe door panels, bedside cabinet fronts, desk unit panels and kitchenette unit doors within individual rooms are all within scope. Communal lounge storage unit fronts, reception desk fascias in managed PBSA buildings and corridor door panels are also regularly wrapped as part of larger Cambridge void programmes. Cambridge student accommodation spans managed PBSA blocks in the city-centre CB1-CB2 zone close to Anglia Ruskin University Cambridge to University of Cambridge college accommodation across the central city, and privately converted terraced HMO properties in the student residential streets of Newnham CB3, Hills Road CB2 and Mill Road CB1 — we specify the appropriate commercial-grade film for each substrate and surface condition.",
      },
    },
    {
      "@type": "Question",
      name: "Can you complete Cambridge student accommodation properties during the summer void?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — the summer void is the primary programme window for Cambridge student accommodation vinyl wrap work. WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14 — a direct route from our base into Cambridgeshire. We work through accommodation blocks or HMO portfolios systematically, property by property or room by room, and confirm the schedule with your property management or facilities team before mobilisation. For larger Cambridge programmes — PBSA blocks close to Anglia Ruskin University CB1 or HMO portfolios in the residential streets of Newnham CB3, Hills Road CB2 and Mill Road CB1 — we run multi-day programmes to maximise productivity within tight void windows. Cambridge can also be incorporated into a broader East Anglian or East Midlands programme alongside Peterborough and Ipswich where programme volume justifies it.",
      },
    },
    {
      "@type": "Question",
      name: "Which Cambridge institutions generate student accommodation demand?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cambridge has one of the largest and most distinctive student populations in the UK. The University of Cambridge has over 24,000 students spread across 31 colleges — a unique accommodation pattern with college-owned residential accommodation across the central city, generating substantial void-period refurbishment demand for college facilities teams and their appointed FM contractors. Anglia Ruskin University Cambridge is based in the East Road CB1 zone and has approximately 12,000 students at its Cambridge campus — generating significant PBSA and HMO demand in the surrounding CB1 and adjacent CB postcodes. The two universities together sustain one of the most active student accommodation markets in the UK, with strong demand for void-period refurbishment across both managed PBSA and the broader Cambridge HMO market.",
      },
    },
    {
      "@type": "Question",
      name: "How does vinyl wrap hold up in Cambridge student accommodation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We specify commercial-grade architectural vinyl for all student accommodation applications — not standard consumer-grade product. Commercial film applied to communal kitchen unit doors typically delivers 5 to 8 years of service life under normal use. Bedroom furniture panels in individual rooms typically last longer than communal kitchen surfaces, as the contact frequency and cleaning cycle is lower. All edges are sealed to the manufacturer specification. We provide photographic sign-off on completion for every Cambridge programme — before and after images per room or per property as agreed with your property management team.",
      },
    },
    {
      "@type": "Question",
      name: "Can you work under FM contractor or property management instructions in Cambridge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we operate under FM contractor instructions, property management instructions or directly for PBSA operators and student landlords across Cambridge and the wider CB postcode area. Where you manage the end client relationship, we work on a white-label basis — attending site under your company instructions, providing documentation in your preferred format and not representing WRPX directly to the accommodation team. RAMS documentation is available as standard for all Cambridge commercial programmes. We cover all Cambridge CB postcodes and can extend to wider Cambridgeshire student and HMO accommodation in the same regional mobilisation alongside Peterborough and Ipswich.",
      },
    },
    {
      "@type": "Question",
      name: "Which Cambridge and Cambridgeshire postcodes do you cover for student accommodation wrapping?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Cambridge and surrounding CB postcode areas — CB1 (Cambridge east and station quarter: Anglia Ruskin University Cambridge East Road campus CB1 — the principal Anglia Ruskin campus generating adjacent student HMO and PBSA demand in the Mill Road CB1 corridor and surrounding streets; Cambridge station quarter CB1 — a rapidly developing zone with new purpose-built student and young professional accommodation; Grafton Centre CB1 and surrounding residential streets with HMO and student rental stock), CB2 (Cambridge city centre and Hills Road: Hills Road CB2 — a principal student residential street with significant HMO stock adjacent to the city centre and sixth-form college zone; University of Cambridge college accommodation across the central city-centre CB2 zone), CB3 (Newnham and west: Newnham CB3 — a principal student residential area west of the Cam with significant HMO stock adjacent to University of Cambridge faculties; Grange Road CB3 and surrounding residential streets), CB4 (Chesterton and north: north Cambridge student and young professional rental zone adjacent to the Science Park and university sports grounds). WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14.",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function StudentAccomWrapCambridgePage() {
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
            <span className="text-foreground">Cambridge</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Student Accommodation Vinyl Wrapping · Cambridge &amp; Cambridgeshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Student accommodation vinyl wrapping — Cambridge
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Architectural vinyl wrapping for student accommodation refurbishments
            across Cambridge and Cambridgeshire. Kitchen unit doors, bedroom
            furniture panels, communal surfaces and reception areas wrapped
            during void periods. University of Cambridge college accommodation,
            Anglia Ruskin University Cambridge CB1 and Cambridge&apos;s extensive
            HMO market covered across all CB postcodes. PBSA operators, student
            landlords and FM contractors welcome. Approximately 1 hour 45
            minutes from our South Yorkshire base via the A1(M) and A14.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a Cambridge PBSA Quote →
            </Link>
            <Link href="/architectural-wrap-student-accommodation/" className="btn-secondary">
              Student Accommodation Wrap Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Cambridge student market */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge student accommodation vinyl wrap — the market
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Cambridge has one of the most distinctive and largest student
              populations in the UK — over 24,000 students at the University of
              Cambridge spread across 31 residential colleges, and approximately
              12,000 students at Anglia Ruskin University Cambridge on East Road
              CB1. The two institutions together sustain a large and active
              student accommodation market across the central city and
              surrounding residential CB postcodes.
            </p>
            <p>
              University of Cambridge college accommodation spans the central
              city zone — a mix of historic and modern residential buildings
              across CB1-CB3 postcodes, managed by individual college facilities
              teams or their appointed FM contractors. Anglia Ruskin University
              Cambridge generates substantial PBSA and HMO demand in the
              surrounding CB1 zone, particularly in the Mill Road corridor
              and station quarter. The city&apos;s broader HMO market is concentrated
              in Newnham CB3, Hills Road CB2 and Mill Road CB1 — principal
              student residential streets with significant private rental stock.
            </p>
            <p>
              WRPX is based in South Yorkshire, approximately 1 hour 45 minutes
              from Cambridge via the A1(M) and A14. We cover all Cambridge CB
              postcodes and can incorporate Cambridge into a broader East Anglian
              programme alongside Peterborough and Ipswich where programme volume
              justifies it.
            </p>
          </div>
        </div>
      </section>

      {/* Surfaces grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Surfaces we wrap in Cambridge student accommodation
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Shared kitchen units
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Kitchen unit doors and drawer fronts in Cambridge student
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
                Wardrobe door panels and bedside cabinet fronts in Cambridge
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
                lounge storage unit fronts in managed Cambridge PBSA buildings —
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
                Cambridge student accommodation buildings — wrapped to maintain
                a consistent appearance across the property without disruption
                to residents during term.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Kitchenette units — individual rooms
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Kitchenette unit doors and drawer fronts within individual
                Cambridge studio or en-suite rooms — wrapped systematically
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
                managed Cambridge student accommodation — wrapped to refresh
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
            Cambridge student accommodation wrap — common questions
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
            <Link href="/architectural-wrap-student-accommodation-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Student Accommodation Wrapping Peterborough</p>
              <p className="mt-1 text-xs text-muted">Vinyl wrapping for Peterborough student accommodation</p>
            </Link>
            <Link href="/architectural-wrap-care-homes-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Care Home Wrapping Cambridge</p>
              <p className="mt-1 text-xs text-muted">Architectural vinyl wrapping for Cambridge care homes</p>
            </Link>
            <Link href="/window-film/retail-window-film-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Cambridge</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Cambridge and Cambridgeshire</p>
            </Link>
            <Link href="/window-film/gym-window-film-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Cambridge</p>
              <p className="mt-1 text-xs text-muted">Window film for Cambridge gyms and leisure facilities</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Request a Quote</p>
              <p className="mt-1 text-xs text-muted">Get in touch for a Cambridge student accommodation enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Cambridge student accommodation wrap — get a quote
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us your Cambridge accommodation property, the surfaces and
              the void window. We work with HMO landlords, PBSA operators, FM
              contractors and college facilities teams across all Cambridge CB
              postcodes. White-label by default. Approximately 1 hour 45
              minutes from South Yorkshire via the A1(M) and A14.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Request a Cambridge PBSA Quote →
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
