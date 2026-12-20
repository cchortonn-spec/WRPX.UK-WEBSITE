import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Subcontract Window Film Installation Southampton | White-Label Film Installer Hampshire | WRPX",
  description:
    "Subcontract window film installation for sign companies, print companies, shopfitters and fit-out contractors across Southampton and Hampshire. WRPX installs frosted film, privacy film, solar-control film, glass manifestation and decorative window film on a white-label basis. WestQuay SO15, Above Bar Street SO14, Ocean Village SO14 and all Southampton SO postcode commercial sites. Building Regulations-compliant manifestation. Approximately 3 hours from our South Yorkshire base via the M1 and M3.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/subcontract-window-film-installation-southampton/",
  },
};

const serviceSchema = getServiceSchema(
  "Subcontract window film installation Southampton — white-label frosted film, manifestation and solar-control film for sign and print companies",
  "Subcontract window film installation for sign companies, print companies, shopfitters, fit-out contractors and facilities companies across Southampton and Hampshire. Frosted film, privacy film, solar-control film, glass manifestation, etched-effect film and decorative window film installed on a white-label basis. WestQuay Shopping Centre SO15, Above Bar Street SO14, Ocean Village SO14, West Quay Retail Park SO15 and all Southampton SO postcode commercial sites. Building Regulations-compliant manifestation. Approximately 3 hours from our South Yorkshire base via the M1 and M3. RAMS documentation, photographic sign-off, trade-ready communication."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Subcontract Window Film Installation", item: "https://www.wrpx.co.uk/subcontract-window-film-installation/" },
    { "@type": "ListItem", position: 4, name: "Southampton", item: "https://www.wrpx.co.uk/subcontract-window-film-installation-southampton/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What window film types can you install on a subcontract basis in Southampton?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We install frosted privacy film, one-way mirror film, solar-control film, etched-effect film, decorative window film, glass manifestation strips (frosted, dot pattern, etched-effect or branded), and cut vinyl window decals across all Southampton and Hampshire SO postcode commercial sites. If you are a sign company, print house or shopfitter supplying the film or vinyl product, we install it. If you need us to specify and supply the product as well as install, we can do that too. Either way, the end Southampton client sees professional installation completed to specification. Common applications include office and retail fit-outs across the WestQuay SO15 and Above Bar Street SO14 zones, as well as privacy film for Southampton office partitions and glazed meeting rooms throughout the city-centre SO14 and SO15 commercial zones and the Ocean Village SO14 mixed-use development.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work white-label for Southampton sign and print companies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we work white-label for sign companies, print companies, shopfitters and fit-out contractors across Southampton and Hampshire as standard. We arrive at the Southampton job in unmarked or unbranded workwear where required, communicate only with your site contact, and provide all documentation under your company identity if that is your preference. Your end Southampton client does not need to know WRPX is involved. Southampton is approximately 3 hours from our South Yorkshire base via the M1 south and M3 south — a direct motorway route into Hampshire that makes planned and multi-day commercial programmes practical for Southampton and the wider SO postcode commercial area.",
      },
    },
    {
      "@type": "Question",
      name: "Can you install Building Regulations-compliant glass manifestation in Southampton?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — glass manifestation is one of the most common subcontract window film applications we carry out on commercial fit-out projects. Shopfitters and fit-out contractors delivering Southampton commercial projects — retail fit-outs across WestQuay SO15 and the Bargate Quarter SO14, office refurbishments across the Southampton city-centre commercial zone, and hospitality fit-outs across the Ocean Village SO14 and Above Bar corridor — regularly need full-height glazed partitions, glass doors or glazed shopfronts manifested to the correct standard. Building Regulations require manifestation at 850mm and 1500mm height zones on full-height glazed panels. We install frosted vinyl strips, etched-effect manifestation, dot-pattern bands and branded manifestation to the correct specification for each Southampton commercial environment.",
      },
    },
    {
      "@type": "Question",
      name: "Which Southampton commercial sites do you cover for subcontract window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Southampton and Hampshire SO postcode commercial sites. WestQuay Shopping Centre SO15 is Southampton&apos;s principal covered retail destination, generating national retailer shopfitting and window film demand from fit-out contractors managing refurbishment and new tenant fit-outs. West Quay Retail Park SO15 adds further out-of-town retail and commercial glazing film demand. Above Bar Street SO14 and the Bargate Quarter SO14 add city-centre high-street retail and office film demand. Ocean Village SO14 — the city&apos;s waterfront mixed-use development — adds office, leisure and hospitality window film demand from FM contractors and commercial fit-out companies. The University of Southampton Highfield SO17 and Southampton Solent University SO14 campuses generate educational and office film demand. Southampton Science Park SO16 adds business park and office window film demand from commercial facilities teams.",
      },
    },
    {
      "@type": "Question",
      name: "How far is Southampton from your base and how do you manage longer programmes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Southampton is approximately 3 hours from our South Yorkshire base via the M1 south and M3 south — a direct motorway route into Hampshire. For planned Southampton subcontract programmes, we typically schedule multi-day visits to maximise installation productivity relative to travel time. For Southampton sign and print businesses with ongoing installation needs — retail centre fit-outs at WestQuay SO15, office programmes across the city-centre SO14/SO15 zone, or hospitality programmes at Ocean Village SO14 — a standing arrangement with WRPX removes the overhead of sourcing installers per job. Southampton can also be combined with Exeter EX, Bristol BS and other South England sites in a co-ordinated multi-city programme, spreading travel cost across multiple projects.",
      },
    },
    {
      "@type": "Question",
      name: "Which Southampton and Hampshire postcodes do you cover for subcontract window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Southampton and surrounding SO postcode areas — SO14 (Southampton city centre: Above Bar Street SO14 — the city&apos;s principal high street retail corridor generating consistent shopfitting and window film demand; Bargate Quarter SO14 — covered city-centre retail and commercial zone; Ocean Village SO14 — waterfront mixed-use development generating office, leisure and hospitality film demand; Southampton Solent University SO14 generating educational and office film demand), SO15 (Shirley and West Quay: WestQuay Shopping Centre SO15 — the city&apos;s principal covered retail destination; West Quay Retail Park SO15 — out-of-town retail and commercial glazing demand; Shirley SO15 district commercial zone), SO16 (Rownhams and Nursling: Southampton Science Park SO16 — business park and office film demand; Lordshill Leisure Centre SO16 leisure demand; residential commercial zone SO16), SO17 (Portswood and Highfield: University of Southampton Highfield campus SO17 — educational and office window film demand; Southampton Sports Complex SO17 leisure sector film demand; Portswood SO17 district commercial zone), SO18 (Bitterne and Hedge End: Bitterne Leisure Centre SO18 leisure film demand; east Southampton commercial zone SO18). WRPX is based in South Yorkshire, approximately 3 hours from Southampton via the M1 and M3.",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function SubcontractWindowFilmSouthamptonPage() {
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
            <Link href="/window-film/" className="text-accent hover:underline">Window Film</Link>
            <span className="mx-2">›</span>
            <Link href="/subcontract-window-film-installation/" className="text-accent hover:underline">Subcontract Window Film Installation</Link>
            <span className="mx-2">›</span>
            <span className="text-foreground">Southampton</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Subcontract Window Film · Southampton &amp; Hampshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Subcontract window film installation — Southampton
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            White-label window film installation for sign companies, print
            companies, shopfitters and fit-out contractors across Southampton
            and Hampshire. Frosted film, privacy film, solar-control film,
            glass manifestation and decorative window film — installed on a
            subcontract basis across all Southampton SO postcode commercial
            sites. WestQuay SO15, Above Bar Street SO14 and Ocean Village SO14
            covered. Approximately 3 hours from our South Yorkshire base via
            the M1 and M3.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Start a Southampton Subcontract Enquiry →
            </Link>
            <Link href="/subcontract-window-film-installation/" className="btn-secondary">
              Subcontract Window Film Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Window film subcontract in Southampton — why WRPX
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Southampton is one of the South of England&apos;s most significant
              commercial cities — a port city with a substantial retail,
              office, leisure, educational and hospitality sector generating
              consistent window film and glazing film installation demand.
              WestQuay Shopping Centre SO15 — one of the South&apos;s most visited
              shopping destinations — generates national retailer shopfitting
              and window film demand from fit-out contractors managing
              refurbishment and new tenant fit-outs.
            </p>
            <p>
              Ocean Village SO14 adds significant hospitality and office-sector
              window film demand from FM contractors and commercial fit-out
              companies. The University of Southampton and Southampton Solent
              University add educational and office installation demand across
              the SO17 and SO14 campus zones. Sign companies and shopfitters
              serving the South Hampshire market frequently need a reliable
              subcontract window film installer for Southampton projects where
              their own teams cannot cover the specific film type or programme
              timing.
            </p>
            <p>
              WRPX is approximately 3 hours from Southampton via the M1 and
              M3 south — a direct motorway route from our South Yorkshire base
              into Hampshire. We work white-label as standard. Your Southampton
              client sees professional installation completed to specification.
              We provide RAMS documentation, photographic sign-off and
              trade-ready communication throughout. Southampton can be combined
              with Exeter, Bristol and other South England sites in a
              co-ordinated multi-city programme.
            </p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Window film types we install for Southampton trade partners
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted &amp; privacy film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Full-height frosted film, banded privacy film and one-way mirror
                film across Southampton and Hampshire SO postcode commercial
                sites — office glazing, meeting rooms, fitting rooms and
                hospitality glass covered on a subcontract basis.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Glass manifestation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Building Regulations-compliant manifestation strips on full-height
                glazed partitions, glass shopfronts and internal glass doors
                across Southampton fit-out projects — frosted, etched-effect,
                dot-pattern or branded to the correct 850mm and 1500mm
                specification.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Solar-control film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Solar-control film on south and west-facing commercial glazed
                frontages across Southampton city centre SO14/SO15, West Quay
                Retail Park SO15 and Ocean Village SO14 — reducing solar heat
                gain and glare on nationally tenanted units with exposed glazed
                elevations.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Retail window graphics
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Frosted and decorative window vinyl, cut-vinyl decals and
                promotional window film for Southampton retail tenants and
                shopfitters — installed on a subcontract basis for your campaign
                or fit-out programme at WestQuay SO15, Above Bar Street SO14
                or the Bargate Quarter SO14.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Etched-effect &amp; decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Etched-effect film, textured frosted film and decorative window
                vinyl across Southampton office, leisure and commercial
                refurbishments — a cost-effective alternative to sandblasted
                or etched glass across all Hampshire SO postcode commercial
                environments.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Office &amp; hospitality glazing
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Frosted meeting-room glazing, Building Regulations-compliant
                manifestation and solar-control film across Southampton
                city-centre offices and Ocean Village SO14 — installed under
                FM contractor or facilities management instructions on a
                white-label basis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Southampton subcontract window film — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="bg-card px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related services and locations</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/subcontract-window-film-installation/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film — Overview</p>
              <p className="mt-1 text-xs text-muted">Full subcontract window film installation service</p>
            </Link>
            <Link href="/subcontract-window-film-installation-exeter/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Exeter</p>
              <p className="mt-1 text-xs text-muted">White-label window film installation for Exeter trade partners</p>
            </Link>
            <Link href="/window-film/retail-window-film-southampton/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Southampton</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Southampton and Hampshire</p>
            </Link>
            <Link href="/window-film/gym-window-film-southampton/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Southampton</p>
              <p className="mt-1 text-xs text-muted">Window film for Southampton gyms and leisure facilities</p>
            </Link>
            <Link href="/architectural-wrap-student-accommodation-southampton/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Student Accommodation Wrap Southampton</p>
              <p className="mt-1 text-xs text-muted">Vinyl wrapping for Southampton PBSA refurbishments</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Start a Subcontract Enquiry</p>
              <p className="mt-1 text-xs text-muted">Get in touch for a Southampton subcontract window film enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Southampton subcontract window film — get in touch
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us the Southampton project, the film type and the programme
              window. We provide RAMS, photographic sign-off and white-label
              communication as standard. Approximately 3 hours from South
              Yorkshire via the M1 and M3.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Start a Southampton Subcontract Enquiry →
              </Link>
              <Link href="/subcontract-window-film-installation/" className="btn-secondary">
                Subcontract Window Film Overview
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
