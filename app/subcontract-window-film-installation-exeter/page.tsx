import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Subcontract Window Film Installation Exeter | White-Label Film Installer Devon | WRPX",
  description:
    "Subcontract window film installation for sign companies, print companies, shopfitters and fit-out contractors across Exeter and Devon. WRPX installs frosted film, privacy film, solar-control film, glass manifestation and decorative window film on a white-label basis. Princesshay EX1, Guildhall Shopping Centre EX4, Marsh Barton EX2 and all Exeter EX postcode commercial sites. Building Regulations-compliant manifestation. Approximately 3 hours 30 minutes from our South Yorkshire base via the M1 and M5.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/subcontract-window-film-installation-exeter/",
  },
};

const serviceSchema = getServiceSchema(
  "Subcontract window film installation Exeter — white-label frosted film, manifestation and solar-control film for sign and print companies",
  "Subcontract window film installation for sign companies, print companies, shopfitters, fit-out contractors and facilities companies across Exeter and Devon. Frosted film, privacy film, solar-control film, glass manifestation, etched-effect film and decorative window film installed on a white-label basis. Princesshay EX1, Guildhall Shopping Centre EX4, Marsh Barton trading estate EX2, St Sidwell's Point EX4 and all Exeter EX postcode commercial sites. Building Regulations-compliant manifestation. Approximately 3 hours 30 minutes from our South Yorkshire base via the M1 and M5. RAMS documentation, photographic sign-off, trade-ready communication."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Subcontract Window Film Installation", item: "https://www.wrpx.co.uk/subcontract-window-film-installation/" },
    { "@type": "ListItem", position: 4, name: "Exeter", item: "https://www.wrpx.co.uk/subcontract-window-film-installation-exeter/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What window film types can you install on a subcontract basis in Exeter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We install frosted privacy film, one-way mirror film, solar-control film, etched-effect film, decorative window film, glass manifestation strips (frosted, dot pattern, etched-effect or branded), and cut vinyl window decals across all Exeter and Devon EX postcode commercial sites. If you are a sign company, print house or shopfitter supplying the film or vinyl product, we install it. If you need us to specify and supply the product as well as install, we can do that too. Either way, the end Exeter client sees professional installation completed to specification. Common applications include office and retail fit-outs across the Princesshay EX1 and Guildhall Shopping Centre EX4 zones, as well as privacy film for Exeter office partitions and glazed meeting rooms throughout the city-centre EX1 and EX4 commercial zones and the Marsh Barton EX2 trading estate.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work white-label for Exeter sign and print companies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we work white-label for sign companies, print companies, shopfitters and fit-out contractors across Exeter and Devon as standard. We arrive at the Exeter job in unmarked or unbranded workwear where required, communicate only with your site contact, and provide all documentation under your company identity if that is your preference. Your end Exeter client does not need to know WRPX is involved. Exeter is approximately 3 hours 30 minutes from our South Yorkshire base via the M1 and M5 south to junction 29 — a direct motorway route that makes planned and multi-day commercial programmes practical for Exeter and the wider Devon EX postcode commercial area.",
      },
    },
    {
      "@type": "Question",
      name: "Can you install Building Regulations-compliant glass manifestation in Exeter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — glass manifestation is one of the most common subcontract window film applications we carry out on commercial fit-out projects. Shopfitters and fit-out contractors delivering Exeter commercial projects — retail fit-outs across Princesshay EX1 and the Guildhall Shopping Centre EX4, office refurbishments across the Exeter city-centre commercial zone, and leisure fit-outs at St Sidwell&apos;s Point EX4 — regularly need full-height glazed partitions, glass doors or glazed shopfronts manifested to the correct standard. Building Regulations require manifestation at 850mm and 1500mm height zones on full-height glazed panels. We install frosted vinyl strips, etched-effect manifestation, dot-pattern bands and branded manifestation to the correct specification for each Exeter commercial environment.",
      },
    },
    {
      "@type": "Question",
      name: "Which Exeter commercial sites do you cover for subcontract window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Exeter and Devon EX postcode commercial sites. Princesshay Shopping Centre EX1 is Exeter&apos;s principal open-air and covered retail destination in the city-centre EX1 zone, generating national retailer shopfitting and window film demand. The Guildhall Shopping Centre EX4 adds further city-centre covered retail and commercial glazing film demand. Exeter High Street EX4 and the independent retail quarter around Gandy Street EX4 generate boutique retail and commercial window film demand from fit-out contractors and store refreshers. Marsh Barton trading estate EX2 and Sowton Retail Park EX2 add substantial commercial and retail park window film demand from business park and out-of-town retail operators. St Sidwell&apos;s Point EX4 and Exeter Arena EX2 add leisure-sector window film demand from FM contractors and leisure management companies. The University of Exeter campus EX4 and surrounding office and commercial zones generate consistent office and institutional window film demand.",
      },
    },
    {
      "@type": "Question",
      name: "How far is Exeter from your base and how do you manage longer programmes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Exeter is approximately 3 hours 30 minutes from our South Yorkshire base via the M1 south and M5 south to junction 29 — a direct motorway route into the heart of Devon. For planned Exeter subcontract programmes, we typically schedule multi-day visits to maximise installation productivity relative to travel time. For Exeter sign and print businesses with ongoing installation needs — retail centre fit-outs at Princesshay EX1 or Guildhall EX4, office programmes across the city-centre EX1/EX4 zone, or leisure facility programmes at St Sidwell&apos;s Point EX4 — a standing arrangement with WRPX removes the overhead of sourcing installers per job. Exeter can also be combined with Bristol BS, Southampton SO and other South West and South England sites in a co-ordinated multi-city programme, spreading travel cost across multiple projects.",
      },
    },
    {
      "@type": "Question",
      name: "Which Exeter and Devon postcodes do you cover for subcontract window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Exeter and surrounding EX postcode areas — EX1 (Exeter city centre: Princesshay Shopping Centre EX1 — the city&apos;s principal open-air and covered retail destination generating consistent retail fit-out and national multiple-tenant window film demand; High Street EX4 corridor commercial premises; Sidwell Street EX4 commercial zone), EX2 (Marsh Barton and Sowton: Marsh Barton trading estate EX2 — Exeter&apos;s principal commercial and industrial zone generating office and commercial window film demand; Sowton Retail Park EX2 generating out-of-town retail film demand; Exeter Arena EX2 leisure sector film demand), EX4 (University and Cathedral quarter: Guildhall Shopping Centre EX4 — the principal covered city-centre retail destination; St Sidwell&apos;s Point EX4 leisure complex; University of Exeter Streatham campus EX4; independent and boutique commercial zone EX4), EX5 and beyond (outer east and wider Devon: community and commercial provision across the wider Devon EX postcode area). WRPX is based in South Yorkshire, approximately 3 hours 30 minutes from Exeter via the M1 and M5.",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function SubcontractWindowFilmExeterPage() {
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
            <span className="text-foreground">Exeter</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Subcontract Window Film · Exeter &amp; Devon
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Subcontract window film installation — Exeter
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            White-label window film installation for sign companies, print
            companies, shopfitters and fit-out contractors across Exeter and
            Devon. Frosted film, privacy film, solar-control film, glass
            manifestation and decorative window film — installed on a
            subcontract basis across all Exeter EX postcode commercial sites.
            Princesshay EX1, Guildhall Shopping Centre EX4, Marsh Barton EX2
            and St Sidwell&apos;s Point EX4 covered. Approximately 3 hours 30
            minutes from our South Yorkshire base via the M1 and M5.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Start an Exeter Subcontract Enquiry →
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
            Window film subcontract in Exeter — why WRPX
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Exeter is the principal commercial and retail hub of Devon and
              the wider South West — a city with a substantial retail,
              leisure, office, educational and hospitality sector generating
              consistent window film and glazing film installation demand.
              Princesshay Shopping Centre EX1 and the Guildhall Shopping
              Centre EX4 generate national retailer shopfitting and window
              film demand from fit-out contractors managing refurbishment and
              new tenant fit-outs across the city&apos;s retail destinations.
            </p>
            <p>
              St Sidwell&apos;s Point EX4 adds significant leisure-sector window
              film demand from FM contractors and leisure management companies.
              Marsh Barton trading estate EX2 adds commercial and office
              installation demand from the city&apos;s principal industrial and
              business park zone. The University of Exeter campus EX4
              generates educational and office window film demand. Sign
              companies and shopfitters serving the South West market
              frequently need a reliable subcontract window film installer
              for Exeter projects where their own teams cannot cover the
              specific film type or programme timing.
            </p>
            <p>
              WRPX is approximately 3 hours 30 minutes from Exeter via the
              M1 and M5 south to junction 29 — a direct motorway route from
              our South Yorkshire base into Devon. We work white-label as
              standard. Your Exeter client sees professional installation
              completed to specification. We provide RAMS documentation,
              photographic sign-off and trade-ready communication throughout.
              Exeter can be combined with Bristol, Southampton and other South
              West and South England sites in a co-ordinated multi-city programme.
            </p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Window film types we install for Exeter trade partners
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted &amp; privacy film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Full-height frosted film, banded privacy film and one-way mirror
                film across Exeter and Devon EX postcode commercial sites —
                office glazing, meeting rooms, fitting rooms and hospitality
                glass covered on a subcontract basis.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Glass manifestation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Building Regulations-compliant manifestation strips on full-height
                glazed partitions, glass shopfronts and internal glass doors
                across Exeter fit-out projects — frosted, etched-effect,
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
                frontages across Exeter city centre EX1/EX4, Marsh Barton EX2
                and Sowton EX2 — Exeter&apos;s higher sun hours make solar-control
                film particularly cost-effective on exposed retail and
                commercial glazing in Devon.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Retail window graphics
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Frosted and decorative window vinyl, cut-vinyl decals and
                promotional window film for Exeter retail tenants and
                shopfitters — installed on a subcontract basis for your
                campaign or fit-out programme at Princesshay EX1,
                Guildhall EX4 or Marsh Barton EX2.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Etched-effect &amp; decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Etched-effect film, textured frosted film and decorative window
                vinyl across Exeter office, leisure and commercial refurbishments
                — a cost-effective alternative to sandblasted or etched glass
                across all Devon EX postcode commercial environments.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Office &amp; leisure glazing
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Frosted meeting-room glazing, Building Regulations-compliant
                manifestation and solar-control film across Exeter city-centre
                offices and St Sidwell&apos;s Point EX4 — installed under FM
                contractor or facilities management instructions on a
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
            Exeter subcontract window film — common questions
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
            <Link href="/subcontract-window-film-installation-bristol/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Bristol</p>
              <p className="mt-1 text-xs text-muted">White-label window film installation for Bristol trade partners</p>
            </Link>
            <Link href="/window-film/retail-window-film-exeter/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Exeter</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Exeter and Devon</p>
            </Link>
            <Link href="/window-film/gym-window-film-exeter/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Exeter</p>
              <p className="mt-1 text-xs text-muted">Window film for Exeter gyms and leisure facilities</p>
            </Link>
            <Link href="/architectural-wrap-student-accommodation-exeter/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Student Accommodation Wrap Exeter</p>
              <p className="mt-1 text-xs text-muted">Vinyl wrapping for Exeter PBSA refurbishments</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Start a Subcontract Enquiry</p>
              <p className="mt-1 text-xs text-muted">Get in touch for an Exeter subcontract window film enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Exeter subcontract window film — get in touch
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us the Exeter project, the film type and the programme
              window. We provide RAMS, photographic sign-off and white-label
              communication as standard. Approximately 3 hours 30 minutes from
              South Yorkshire via the M1 and M5.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Start an Exeter Subcontract Enquiry →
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
