import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Subcontract Window Film Installation Cambridge | White-Label Film Installer Cambridgeshire | WRPX",
  description:
    "Subcontract window film installation for sign companies, print companies, shopfitters and fit-out contractors across Cambridge and Cambridgeshire. WRPX installs frosted film, privacy film, solar-control film, glass manifestation and decorative window film on a white-label basis. Grand Arcade CB2, Lion Yard CB2, Grafton Centre CB1, Cambridge Science Park CB4 and all Cambridge CB postcode commercial sites. Building Regulations-compliant manifestation. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/subcontract-window-film-installation-cambridge/",
  },
};

const serviceSchema = getServiceSchema(
  "Subcontract window film installation Cambridge — white-label frosted film, manifestation and solar-control film for sign and print companies",
  "Subcontract window film installation for sign companies, print companies, shopfitters, fit-out contractors and facilities companies across Cambridge and Cambridgeshire. Frosted film, privacy film, solar-control film, glass manifestation, etched-effect film and decorative window film installed on a white-label basis. Grand Arcade CB2, Lion Yard CB2, Grafton Centre CB1, Beehive Centre CB1, Cambridge Science Park CB4 and all Cambridge CB postcode commercial sites. Building Regulations-compliant manifestation. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14. RAMS documentation, photographic sign-off, trade-ready communication."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Subcontract Window Film Installation", item: "https://www.wrpx.co.uk/subcontract-window-film-installation/" },
    { "@type": "ListItem", position: 4, name: "Cambridge", item: "https://www.wrpx.co.uk/subcontract-window-film-installation-cambridge/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What window film types can you install on a subcontract basis in Cambridge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We install frosted privacy film, one-way mirror film, solar-control film, etched-effect film, decorative window film, glass manifestation strips (frosted, dot pattern, etched-effect or branded), and cut vinyl window decals across all Cambridge and Cambridgeshire CB postcode commercial sites. If you are a sign company, print house or shopfitter supplying the film or vinyl product, we install it. If you need us to specify and supply the product as well as install, we can do that too. Either way, the end Cambridge client sees professional installation completed to specification. Common applications include retail fit-outs across the Grand Arcade CB2 and Grafton Centre CB1, office and research campus fit-outs at Cambridge Science Park CB4 and Cambridge Research Park CB25, and privacy film for glazed meeting rooms and office partitions across the city-centre CB1-CB2 commercial zones.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work white-label for Cambridge sign and print companies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we work white-label for sign companies, print companies, shopfitters and fit-out contractors across Cambridge and Cambridgeshire as standard. We arrive at the Cambridge job in unmarked or unbranded workwear where required, communicate only with your site contact, and provide all documentation under your company identity if that is your preference. Your end Cambridge client does not need to know WRPX is involved. Cambridge is approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14 — a well-established route south-east that makes planned and reactive mobilisation straightforward for Cambridge and the wider Cambridgeshire CB postcode commercial area.",
      },
    },
    {
      "@type": "Question",
      name: "Can you install Building Regulations-compliant glass manifestation in Cambridge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — glass manifestation is one of the most common subcontract window film applications we carry out on commercial fit-out projects. Shopfitters and fit-out contractors delivering Cambridge commercial projects — retail fit-outs across the Grand Arcade CB2 and Lion Yard CB2, office and technology campus refurbishments at Cambridge Science Park CB4 and Cambridge Research Park CB25, university and college projects across the central Cambridge zones — regularly need full-height glazed partitions, glass doors or glazed shopfronts manifested to the correct standard. Building Regulations require manifestation at 850mm and 1500mm height zones on full-height glazed panels. We install frosted vinyl strips, etched-effect manifestation, dot-pattern bands and branded manifestation to the correct specification for each Cambridge commercial environment.",
      },
    },
    {
      "@type": "Question",
      name: "Which Cambridge commercial sites do you cover for subcontract window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Cambridge and Cambridgeshire CB postcode commercial sites. The Grand Arcade CB2 is Cambridge&apos;s principal covered retail destination, generating national retailer shopfitting and window film demand across its fashion, food and leisure tenants. Lion Yard CB2 adds further city-centre retail film demand. Grafton Centre CB1 — a major covered retail and leisure complex on the city&apos;s eastern fringe — generates consistent fit-out and window film demand from its national tenants. Beehive Centre CB1 on Newmarket Road generates chain retail and leisure film demand from large-format units. Cambridge Science Park CB4 is one of Europe&apos;s largest science and technology parks — generating office fit-out, meeting room privacy film and glass manifestation demand from its research and technology sector tenants. Cambridge Research Park CB25 and the broader Cambridgeshire out-of-town commercial and business park market add further B2B window film installation demand.",
      },
    },
    {
      "@type": "Question",
      name: "How far is Cambridge from your base and how quickly can you respond?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cambridge is approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14 — a direct route south-east from our base into Cambridgeshire. For planned Cambridge subcontract programmes, we can typically mobilise within 24 to 48 hours of booking confirmation. For Cambridge sign and print businesses with regular installation needs — retail centre fit-outs at the Grand Arcade or Grafton Centre, office programmes at the Science Park, university and institutional projects across the city — a standing arrangement with WRPX removes the overhead of sourcing installers per job. Cambridge can also be combined with Peterborough PE, Ipswich IP and other East Anglian sites in a co-ordinated multi-city programme.",
      },
    },
    {
      "@type": "Question",
      name: "Which Cambridge and Cambridgeshire postcodes do you cover for subcontract window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Cambridge and surrounding CB postcode areas — CB1 (Cambridge east and station quarter: Grafton Centre CB1 — a major covered retail complex generating consistent shopfitting and window film demand from national tenants; Cambridge station quarter CB1 — a rapidly developing commercial and leisure zone with new office, hotel and retail operators; Beehive Centre CB1 on Newmarket Road — a large out-of-town retail park), CB2 (Cambridge city centre: Grand Arcade CB2 — Cambridge&apos;s principal covered shopping centre generating national retailer fit-out and film demand; Lion Yard CB2 — the established city-centre mall; city-centre office, hotel and commercial premises along King&apos;s Parade and surrounding CB2 streets), CB3 (Newnham and west: residential and university-adjacent commercial provision in the west Cambridge zone), CB4 (Chesterton and north: Cambridge Science Park CB4 — one of Europe&apos;s largest science and technology parks generating substantial B2B office and campus window film installation demand from its research, biotech and technology sector tenants; north Cambridge commercial provision), CB25 (outer east: Cambridge Research Park CB25 on the outer east corridor and market town and rural commercial provision across outer Cambridgeshire). WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14.",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function SubcontractWindowFilmCambridgePage() {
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
            <span className="text-foreground">Cambridge</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Subcontract Window Film Installation · Cambridge &amp; Cambridgeshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Subcontract window film installation — Cambridge
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            White-label window film installation for sign companies, print
            companies, shopfitters and fit-out contractors across Cambridge and
            Cambridgeshire. We install frosted film, privacy film, solar-control
            film, glass manifestation and decorative window film on a subcontract
            basis — RAMS documentation, photographic sign-off and trade-ready
            communication as standard. Grand Arcade CB2, Grafton Centre CB1,
            Cambridge Science Park CB4 and all Cambridge CB postcode commercial
            sites. Approximately 1 hour 45 minutes from our South Yorkshire
            base via the A1(M) and A14.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Trade Enquiry — Cambridge →
            </Link>
            <Link href="/subcontract-window-film-installation/" className="btn-secondary">
              Subcontract Window Film Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Market section */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge subcontract window film — the opportunity
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Cambridge is a commercially dense and high-value market for
              subcontract window film installation — a city with a strong
              independent retail and hospitality sector, a globally significant
              technology and science park cluster, a major university sector, and
              a compact city centre generating consistent retail and commercial
              fit-out demand from national operators at the Grand Arcade CB2,
              Grafton Centre CB1 and Lion Yard CB2.
            </p>
            <p>
              Cambridge Science Park CB4 is one of Europe&apos;s largest science and
              technology parks — a major source of office fit-out, meeting room
              privacy film, solar-control film and glass manifestation demand
              from its research, biotech, pharmaceutical and technology sector
              tenants. Cambridge Research Park CB25 and the growing Cambridge
              Biomedical Campus add further institutional and commercial window
              film installation demand.
            </p>
            <p>
              WRPX is based in South Yorkshire, approximately 1 hour 45 minutes
              from Cambridge via the A1(M) and A14. For sign companies, print
              businesses and shopfitters based in East Anglia, the East Midlands
              or London with Cambridge commercial projects, we provide a
              dependable white-label installation service with RAMS documentation,
              photographic sign-off and clear communication throughout.
            </p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Subcontract window film services in Cambridge
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted and privacy film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Frosted, translucent and one-way privacy film installed on retail
                fitting rooms, office glass partitions, meeting room glazing and
                glazed shopfronts across Cambridge commercial sites — installed
                to your specification or ours.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Glass manifestation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Building Regulations-compliant manifestation on full-height glazed
                panels, glass doors and glazed shopfronts — frosted band, etched
                effect, dot pattern or branded options. Standard requirement on
                Cambridge retail, office and institutional fit-out projects.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Solar-control film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Solar-control film on glazed Cambridge commercial premises —
                reducing solar heat gain and UV exposure for retail merchandise,
                office environments and technology equipment in Cambridge Science
                Park and city-centre commercial buildings.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Etched-effect and decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Etched-effect and decorative architectural film on office
                glazing, branded meeting room glass and decorative panels across
                Cambridge commercial and institutional environments — including
                the university and college sector.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Window graphics and cut vinyl
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Cut vinyl window decals, promotional graphics and decorative
                window vinyl installed on Cambridge retail and commercial
                premises — permanent, semi-permanent and temporary campaign
                graphics installed to schedule.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Multi-site and programme work
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Cambridge as part of a broader East Anglian or East Midlands
                window film programme — covering Cambridge alongside Peterborough,
                Ipswich, Norwich and other regional sites in a co-ordinated
                multi-city mobilisation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cambridge commercial zones */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge commercial zones we cover
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">Grand Arcade and Lion Yard CB2</strong> —
              Cambridge&apos;s principal covered retail destinations in the CB2
              city-centre core — generating national retailer shopfitting and
              window film demand from fashion, food, lifestyle and leisure
              tenants. Strict out-of-hours access protocols apply; we
              co-ordinate with centre management as standard.
            </p>
            <p>
              <strong className="text-foreground">Grafton Centre and Beehive Centre CB1</strong> —
              The Grafton Centre CB1 city fringe retail complex and Beehive
              Centre CB1 out-of-town retail park — generating consistent
              national retailer fit-out and window film installation demand
              from their anchor tenants and surrounding commercial zone.
            </p>
            <p>
              <strong className="text-foreground">Cambridge Science Park CB4</strong> —
              One of Europe&apos;s largest science and technology parks — a major
              B2B window film installation destination generating office
              fit-out, meeting room privacy film, solar-control and
              manifestation demand from research, biotech and technology
              sector tenants across its CB4 campus.
            </p>
            <p>
              <strong className="text-foreground">Cambridge city centre offices CB1-CB2</strong> —
              Office, hotel and institutional premises in the Cambridge city
              centre — generating office refurbishment, meeting room glazing
              and solar-control film demand from professional services, finance,
              legal and hospitality sector occupiers.
            </p>
            <p>
              <strong className="text-foreground">Cambridge Biomedical Campus and research corridor</strong> —
              The Cambridge Biomedical Campus and surrounding research and
              healthcare corridor — generating institutional, office and
              clinical window film demand from hospital, pharmaceutical and
              research sector operators in the CB2 and south Cambridge zone.
            </p>
          </div>
        </div>
      </section>

      {/* Trade partner section */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            What Cambridge trade partners get from WRPX
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Sign companies, print businesses and shopfitters managing Cambridge
              projects get a reliable, communication-led installation partner —
              not just a fitter. We attend on time, follow your site access and
              working instructions, produce before-and-after photographs as
              standard, and communicate clearly on any on-site variation. If
              something changes on the Cambridge site, we tell you immediately
              rather than making decisions that affect your client relationship.
            </p>
            <p>
              RAMS documentation is provided as standard for all Cambridge
              commercial programmes — covering our window film installation
              methodology, PPE requirements, adhesive and film data, working-at-height
              controls where relevant, and any specific site requirement. For
              Cambridge Science Park, university, hospital and other high-access-
              control sites, we follow site induction, ID and health and safety
              requirements as directed. White-label by default: your company
              name on documentation if required.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge subcontract window film — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="bg-card px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related Cambridge and regional services</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/subcontract-window-film-installation/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film — Overview</p>
              <p className="mt-1 text-xs text-muted">Full subcontract window film installation service</p>
            </Link>
            <Link href="/subcontract-window-film-installation-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">White-label installation for Peterborough trade partners</p>
            </Link>
            <Link href="/window-film/retail-window-film-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Cambridge</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Cambridge and Cambridgeshire</p>
            </Link>
            <Link href="/window-film/gym-window-film-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Cambridge</p>
              <p className="mt-1 text-xs text-muted">Gym and leisure window film across Cambridge</p>
            </Link>
            <Link href="/window-film/glass-manifestation/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Glass Manifestation</p>
              <p className="mt-1 text-xs text-muted">Building Regulations-compliant manifestation service</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Trade Enquiry</p>
              <p className="mt-1 text-xs text-muted">Contact us for a Cambridge subcontract window film enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Cambridge window film installation — trade enquiry
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us your Cambridge site, the film type and the access window.
              We&apos;ll confirm availability and mobilisation. White-label by
              default, RAMS documentation as standard, photographic sign-off
              on completion. Approximately 1 hour 45 minutes from South
              Yorkshire via the A1(M) and A14.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Trade Enquiry — Cambridge →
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
