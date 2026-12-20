import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Subcontract Window Film Installation Peterborough | White-Label Film Installer Cambridgeshire | WRPX",
  description:
    "Subcontract window film installation for sign companies, print companies, shopfitters and fit-out contractors across Peterborough and Cambridgeshire. WRPX installs frosted film, privacy film, solar-control film, glass manifestation and decorative window film on a white-label basis. Queensgate Shopping Centre PE1, Bretton Centre PE3, Serpentine Green PE7 and all Peterborough PE postcode commercial sites. Building Regulations-compliant manifestation. Approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M).",
  alternates: {
    canonical: "https://www.wrpx.co.uk/subcontract-window-film-installation-peterborough/",
  },
};

const serviceSchema = getServiceSchema(
  "Subcontract window film installation Peterborough — white-label frosted film, manifestation and solar-control film for sign and print companies",
  "Subcontract window film installation for sign companies, print companies, shopfitters, fit-out contractors and facilities companies across Peterborough and Cambridgeshire. Frosted film, privacy film, solar-control film, glass manifestation, etched-effect film and decorative window film installed on a white-label basis. Queensgate Shopping Centre PE1, Bretton Centre PE3, Rivergate PE1, Serpentine Green Shopping Centre PE7, Peterborough Arena PE2 and all Peterborough PE postcode commercial sites. Building Regulations-compliant manifestation. Approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M). RAMS documentation, photographic sign-off, trade-ready communication."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Subcontract Window Film Installation", item: "https://www.wrpx.co.uk/subcontract-window-film-installation/" },
    { "@type": "ListItem", position: 4, name: "Peterborough", item: "https://www.wrpx.co.uk/subcontract-window-film-installation-peterborough/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What window film types can you install on a subcontract basis in Peterborough?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We install frosted privacy film, one-way mirror film, solar-control film, etched-effect film, decorative window film, glass manifestation strips (frosted, dot pattern, etched-effect or branded), and cut vinyl window decals across all Peterborough and Cambridgeshire PE postcode commercial sites. If you are a sign company, print house or shopfitter supplying the film or vinyl product, we install it. If you need us to specify and supply the product as well as install, we can do that too. Either way, the end Peterborough client sees professional installation completed to specification. Common applications include office and retail fit-outs across the Queensgate Shopping Centre PE1, Bretton Centre PE3 and Anglia Ruskin University Peterborough PE1 zones, as well as privacy film for Peterborough office partitions and glazed meeting rooms throughout the city-centre PE1 and commercial PE2 zones.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work white-label for Peterborough sign and print companies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we work white-label for sign companies, print companies, shopfitters and fit-out contractors across Peterborough and Cambridgeshire as standard. We arrive at the Peterborough job in unmarked or unbranded workwear where required, communicate only with your site contact, and provide all documentation under your company identity if that is your preference. Your end Peterborough client does not need to know WRPX is involved. Peterborough is approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M) — a direct motorway route south that makes planned and reactive mobilisation straightforward for Peterborough and the wider Cambridgeshire PE postcode commercial area.",
      },
    },
    {
      "@type": "Question",
      name: "Can you install Building Regulations-compliant glass manifestation in Peterborough?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — glass manifestation is one of the most common subcontract window film applications we carry out on commercial fit-out projects. Shopfitters and fit-out contractors delivering Peterborough commercial projects — retail fit-outs across the Queensgate Shopping Centre PE1 and Rivergate Shopping Centre PE1, office refurbishments across the Peterborough city-centre commercial zone and leisure fit-outs at Peterborough Arena PE2 — regularly need full-height glazed partitions, glass doors or glazed shopfronts manifested to the correct standard. Building Regulations require manifestation at 850mm and 1500mm height zones on full-height glazed panels. We install frosted vinyl strips, etched-effect manifestation, dot-pattern bands and branded manifestation to the correct specification for each Peterborough commercial environment.",
      },
    },
    {
      "@type": "Question",
      name: "Which Peterborough commercial sites do you cover for subcontract window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Peterborough and Cambridgeshire PE postcode commercial sites. The Queensgate Shopping Centre PE1 is Peterborough&apos;s principal covered retail destination, generating national retailer shopfitting and window film demand. Rivergate Shopping Centre PE1 adds further city-centre retail and leisure glazing film demand. Bretton Centre PE3 — the out-of-town retail and commercial park to the north-west — adds further retail and commercial window film demand from nationally tenanted units. Serpentine Green Shopping Centre PE7 on the southern Peterborough corridor generates solar-control and manifestation demand from large-format retail units. Peterborough Arena PE2 adds leisure-sector window film demand from FM contractors and leisure management companies. The Anglia Ruskin University Peterborough campus PE1 and surrounding city-centre office and commercial zones generate consistent office and institutional window film demand.",
      },
    },
    {
      "@type": "Question",
      name: "How far is Peterborough from your base and how quickly can you respond?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Peterborough is approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M) — a direct motorway route south that is one of the most straightforward drives from South Yorkshire into the East of England. For planned Peterborough subcontract programmes, we can typically mobilise within 24 to 48 hours of booking confirmation. For Peterborough sign and print businesses with regular installation needs — retail centre fit-outs at the Queensgate or Bretton Centre, office programmes across the city-centre PE1 zone, or leisure facility programmes at Peterborough Arena PE2 — a standing arrangement with WRPX removes the overhead of sourcing installers per job. Peterborough can also be combined with Ipswich IP, Cambridge CB and other East Anglian sites in a co-ordinated multi-city programme.",
      },
    },
    {
      "@type": "Question",
      name: "Which Peterborough and Cambridgeshire postcodes do you cover for subcontract window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Peterborough and surrounding PE postcode areas — PE1 (Peterborough city centre: Queensgate Shopping Centre PE1 — the city&apos;s principal covered retail destination generating consistent retail fit-out and window film demand from national multiple tenants; Rivergate Shopping Centre PE1 — adjacent city-centre retail and leisure glazing provision; Anglia Ruskin University Peterborough campus PE1 generating educational and office window film demand; city-centre office and hotel zones along the Queensgate PE1 ring), PE2 (Queensgate south and central east: commercial and leisure operators east of the city centre including Peterborough Arena PE2 — the city&apos;s principal multi-sport leisure and events complex), PE3 (Bretton and north-west: Bretton Centre PE3 — out-of-town retail and commercial park to the north-west generating solar-control and manifestation demand from nationally tenanted units), PE4 (Werrington and north-east: residential and commercial provision in the north-east Peterborough zone), PE7 (Hampton and south: Serpentine Green Shopping Centre PE7 — a large-format out-of-town retail park generating solar-control, branded film and Building Regulations manifestation demand from nationally tenanted units on the southern Peterborough corridor). WRPX is based in South Yorkshire, approximately 1 hour 40 minutes from Peterborough via the A1(M).",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function SubcontractWindowFilmPeterboroughPage() {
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
            <span className="text-foreground">Peterborough</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Subcontract Window Film · Peterborough &amp; Cambridgeshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Subcontract window film installation — Peterborough
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            White-label window film installation for sign companies, print
            companies, shopfitters and fit-out contractors across Peterborough
            and Cambridgeshire. Frosted film, privacy film, solar-control film,
            glass manifestation and decorative window film — installed on a
            subcontract basis across all Peterborough PE postcode commercial
            sites. Queensgate Shopping Centre PE1, Bretton Centre PE3 and
            Serpentine Green PE7 covered. Approximately 1 hour 40 minutes from
            our South Yorkshire base via the A1(M).
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Start a Peterborough Subcontract Enquiry →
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
            Window film subcontract in Peterborough — why WRPX
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Peterborough is one of the fastest-growing cities in the East of
              England — a commercial and retail hub in Cambridgeshire with a
              substantial retail, leisure, office and educational sector
              generating consistent window film and glazing film installation
              demand. The Queensgate Shopping Centre PE1 and Rivergate PE1
              generate national retailer shopfitting and window film demand from
              fit-out contractors managing refurbishment and new tenant fit-outs
              across the city&apos;s retail destinations.
            </p>
            <p>
              Peterborough Arena PE2 adds significant leisure-sector window film
              demand from FM contractors and leisure management companies.
              Serpentine Green Shopping Centre PE7 to the south generates
              solar-control and manifestation demand from large-format retail
              units. The Anglia Ruskin University Peterborough campus PE1 adds
              educational and office installation demand. Sign companies and
              shopfitters serving the East Midlands and East Anglian market
              frequently need a reliable subcontract window film installer for
              Peterborough projects where their own teams cannot cover the
              specific film type or programme timing.
            </p>
            <p>
              WRPX is approximately 1 hour 40 minutes from Peterborough via the
              A1(M) — a direct motorway route from our South Yorkshire base into
              Cambridgeshire. We work white-label as standard. Your Peterborough
              client sees professional installation completed to specification.
              We provide RAMS documentation, photographic sign-off and
              trade-ready communication throughout. Peterborough can also be
              combined with Ipswich, Cambridge and other East Anglian sites in a
              co-ordinated multi-city programme.
            </p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Window film types we install for Peterborough trade partners
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted &amp; privacy film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Full-height frosted film, banded privacy film and one-way mirror
                film across Peterborough and Cambridgeshire PE postcode
                commercial sites — office glazing, meeting rooms, fitting rooms
                and hospitality glass covered on a subcontract basis.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Glass manifestation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Building Regulations-compliant manifestation strips on full-height
                glazed partitions, glass shopfronts and internal glass doors
                across Peterborough fit-out projects — frosted, etched-effect,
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
                frontages across Peterborough city centre PE1, Bretton Centre
                PE3 and Serpentine Green PE7 — reducing solar heat gain and
                glare on nationally tenanted units with exposed glazed
                elevations.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Retail window graphics
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Frosted and decorative window vinyl, cut-vinyl decals and
                promotional window film for Peterborough retail tenants and
                shopfitters — installed on a subcontract basis for your campaign
                or fit-out programme at the Queensgate PE1, Bretton Centre PE3
                or Serpentine Green PE7.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Etched-effect &amp; decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Etched-effect film, textured frosted film and decorative window
                vinyl across Peterborough office, leisure and commercial
                refurbishments — a cost-effective alternative to sandblasted or
                etched glass across all Cambridgeshire PE postcode commercial
                environments.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Office &amp; leisure glazing
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Frosted meeting-room glazing, Building Regulations-compliant
                manifestation and solar-control film across Peterborough
                city-centre offices and Peterborough Arena PE2 — installed under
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
            Peterborough subcontract window film — common questions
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
            <Link href="/subcontract-window-film-installation-ipswich/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Ipswich</p>
              <p className="mt-1 text-xs text-muted">White-label window film installation for Ipswich trade partners</p>
            </Link>
            <Link href="/window-film/retail-window-film-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Peterborough and Cambridgeshire</p>
            </Link>
            <Link href="/window-film/gym-window-film-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">Window film for Peterborough gyms and leisure facilities</p>
            </Link>
            <Link href="/window-film/retail-window-film-ipswich/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Ipswich</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Ipswich and Suffolk</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Start a Subcontract Enquiry</p>
              <p className="mt-1 text-xs text-muted">Get in touch for a Peterborough subcontract window film enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Peterborough subcontract window film — get in touch
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us the Peterborough project, the film type and the programme
              window. We provide RAMS, photographic sign-off and white-label
              communication as standard. Approximately 1 hour 40 minutes from
              South Yorkshire via the A1(M).
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Start a Peterborough Subcontract Enquiry →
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
