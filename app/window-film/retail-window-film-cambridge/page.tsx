import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Retail Window Film Cambridge | Frosted, Solar Control & Manifestation for Shops | WRPX",
  description:
    "Retail window film across Cambridge and Cambridgeshire — frosted privacy film for fitting rooms and staff areas, solar-control glazing film for glazed shop fronts, branded decorative vinyl and Building Regulations-compliant glass manifestation. Grand Arcade CB2, Lion Yard CB2, Grafton Centre CB1, Beehive Centre CB1 and all Cambridge CB postcode retail sites. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/window-film/retail-window-film-cambridge/",
  },
};

const serviceSchema = getServiceSchema(
  "Retail window film Cambridge — frosted, solar control and glass manifestation for shops",
  "Window film installation for retail premises across Cambridge and Cambridgeshire. Frosted privacy film for fitting rooms, changing areas and staff glazing, solar-control film for glazed shop fronts and retail units, branded decorative film and Building Regulations-compliant glass manifestation. Grand Arcade CB2, Lion Yard CB2, Grafton Centre CB1, Beehive Centre CB1 and all Cambridge CB postcode retail sites. Installation available during or outside trading hours. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Retail Window Film", item: "https://www.wrpx.co.uk/window-film/retail-window-film/" },
    { "@type": "ListItem", position: 4, name: "Cambridge", item: "https://www.wrpx.co.uk/window-film/retail-window-film-cambridge/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do you install frosted window film for Cambridge retail units?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — frosted and privacy window film is a consistent retail application across Cambridge and the broader CB postcode area. Typical uses include fitting room and changing area glazing in clothing retailers at the Grand Arcade CB2 — Cambridge&apos;s principal covered shopping centre — full-height frosted for complete privacy, or lower-panel frosted with clear glass above to retain natural light and display visibility. Staff area partitions and back-office glazing within Cambridge city-centre and retail-park units, and glazed shopfront sections where a frosted band improves the display arrangement or provides staff privacy without structural alteration. Lion Yard CB2, Grafton Centre CB1 and Beehive Centre CB1 generate consistent shopfitting and window film demand from national and independent retail tenants across Cambridge.",
      },
    },
    {
      "@type": "Question",
      name: "Can you install solar control window film at Cambridge retail premises?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Cambridge retail units with south and west-facing glazed elevations — particularly larger-format nationally tenanted units at the Beehive Centre retail park CB1 on the outer Cambridge ring road and glazed shopping centre units at the Grand Arcade CB2 — can receive substantial direct solar exposure during retail trading hours. Solar-control film reduces solar heat gain by 40 to 79%, cutting cooling costs and protecting merchandise and mannequin displays from UV fading. WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14 — a direct route from our base into Cambridgeshire. We can mobilise to the Grand Arcade CB2, Lion Yard CB2, Grafton Centre CB1, Beehive Centre CB1 and all Cambridge CB postcode retail sites, and can cover Cambridge alongside Peterborough, Ipswich and other East Anglian sites in a co-ordinated regional programme.",
      },
    },
    {
      "@type": "Question",
      name: "What glass manifestation do Cambridge retailers need?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Building Regulations-compliant glass manifestation is required on all full-height glazed shop fronts, internal glass partitions and glass doors within Cambridge retail premises. The requirement is for manifestation at two height bands — 850mm and 1500mm from floor level — to make glazed panels visible to all users. Retailers at the Grand Arcade CB2 and other Cambridge shopping centres typically specify etched-effect or frosted band manifestation that integrates with their shop fit-out. We supply and install manifestation using cut vinyl, frosted film bands or printed patterns. For branded Cambridge retail environments we can produce manifestation that incorporates logo, pattern or colour elements while remaining compliant with the practical purpose. Glazed shopfronts on the High Street, King&apos;s Parade and Cambridge city-centre shopping streets also generate consistent manifestation demand from independent and national retailers alike.",
      },
    },
    {
      "@type": "Question",
      name: "Can you install window film on Cambridge shop windows out of hours?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — out-of-hours installation is a standard option for Cambridge retail window film. For Grand Arcade CB2 tenants and other Cambridge city-centre retailers with strict trading-hours access restrictions, we schedule installation during the centre&apos;s opening preparation period, after-hours or during pre-agreed access windows in liaison with the centre management team. For Cambridge high-street retail units with public-facing shopfront glazing, early-morning slots before trading hours begin are common. We co-ordinate directly with your store manager, facilities contact or shopping centre management team to agree an access window that avoids trading disruption. WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge — we can arrive for an early start without an overnight stay for most Cambridge retail programmes.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with Cambridge retail fit-out contractors and FM companies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we work as a subcontract window film installation partner for Cambridge retail fit-out contractors, shopfitters, FM companies and sign companies managing retail window film programmes across Cambridge and Cambridgeshire. White-label by default: we attend under your instructions, follow the shopping centre or retail park&apos;s site access protocols and provide photographic sign-off on completion of each unit or installation area. For national retail operators managing Cambridge alongside a broader East Anglian or East Midlands retail programme — covering Peterborough, Ipswich, Norwich and other regional sites — our South Yorkshire base means we can co-ordinate a multi-city programme efficiently. RAMS documentation available as standard.",
      },
    },
    {
      "@type": "Question",
      name: "Which Cambridge and Cambridgeshire postcodes do you cover for retail window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Cambridge and surrounding CB postcode areas — CB1 (Cambridge east and station quarter: Grafton Centre CB1 — a major city-centre retail and leisure complex generating consistent national and independent retail tenant film demand; Cambridge station quarter CB1 — a rapidly developing retail and commercial zone with new retail units and food and beverage operators; Beehive Centre CB1 on Newmarket Road — a large out-of-town retail park generating chain retail and leisure film demand), CB2 (Cambridge city centre: Grand Arcade CB2 — Cambridge&apos;s principal covered shopping centre on St Andrew&apos;s Street, generating national retailer fitting room, solar control and manifestation demand; Lion Yard CB2 — the established city-centre shopping mall generating consistent retail film demand from national and independent tenants; King&apos;s Parade and city-centre shopping streets CB2 generating independent and boutique retail film demand), CB3 (Newnham and west: residential and neighbourhood retail provision in the west Cambridge zone), CB4 (Chesterton and north: Cambridge Science Park CB4 and surrounding north Cambridge commercial zone generating corporate and campus retail demand), CB25 (outer east: rural Cambridgeshire market town and village retail provision). WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14.",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function RetailWindowFilmCambridgePage() {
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
            <Link href="/window-film/retail-window-film/" className="text-accent hover:underline">Retail Window Film</Link>
            <span className="mx-2">›</span>
            <span className="text-foreground">Cambridge</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Retail Window Film · Cambridge &amp; Cambridgeshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Retail window film — Cambridge
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Window film installation for retail premises across Cambridge and
            Cambridgeshire. Frosted privacy film for fitting rooms, changing
            areas and staff glazing, solar-control film for glazed shop fronts,
            branded decorative vinyl and Building Regulations-compliant glass
            manifestation. Grand Arcade CB2, Lion Yard CB2, Grafton Centre CB1,
            Beehive Centre CB1 and all Cambridge CB postcode retail sites.
            Approximately 1 hour 45 minutes from our South Yorkshire base via
            the A1(M) and A14.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a Cambridge Retail Quote →
            </Link>
            <Link href="/window-film/retail-window-film/" className="btn-secondary">
              Retail Window Film Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Market section */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge retail window film — the market
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Cambridge is a distinctive and high-spending retail city — a
              compact city centre with the Grand Arcade CB2 and Lion Yard CB2
              as the principal indoor retail destinations, complemented by
              independent and boutique retail along King&apos;s Parade, Trinity
              Street and the city-centre shopping streets, the Grafton Centre
              CB1 as a secondary covered retail complex on the eastern fringe,
              and the Beehive Centre CB1 on Newmarket Road as an out-of-town
              retail park serving the surrounding residential areas.
            </p>
            <p>
              National clothing retailers, food and beverage operators and
              independent boutiques across Cambridge&apos;s covered centres and
              city-centre streets generate consistent retail window film demand —
              particularly fitting room frosted film, solar-control film on
              glazed frontages and Building Regulations-compliant glass
              manifestation on shopfront and internal glazing. The city&apos;s
              compact, pedestrian-focused retail core means out-of-hours
              access and low-disruption installation are especially important.
            </p>
            <p>
              WRPX is based in South Yorkshire, approximately 1 hour 45 minutes
              from Cambridge via the A1(M) and A14 — a well-established route
              from our base into Cambridgeshire. We can cover Cambridge
              alongside Peterborough, Ipswich, Norwich and other East Anglian
              retail sites in a co-ordinated multi-city programme.
            </p>
          </div>
        </div>
      </section>

      {/* Film types grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Retail window film applications in Cambridge
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted film — fitting rooms
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Full-height or banded frosted film for clothing retailer fitting
                rooms across Cambridge&apos;s covered centres and city-centre stores.
                Complete privacy or lower-panel frosted with clear glass above
                to maintain display visibility.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Solar control film — shop fronts
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Reduces solar heat gain on south and west-facing glazed
                Cambridge retail units — protecting merchandise displays from UV
                fading and reducing internal temperatures across glazed
                frontages without blocking natural light or display visibility.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Building Regulations manifestation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Building Regulations-compliant manifestation on full-height
                glazed shopfronts, glass partitions and internal glass doors
                across Cambridge retail premises — frosted band, etched-effect,
                dot pattern or branded options.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Branded decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Cut logo, pattern or frosted film incorporating Cambridge
                retailer branding on shopfront glazing and internal glass panels —
                combining manifestation compliance and brand identity in a
                single installation.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Staff area privacy film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Frosted or one-way privacy film on staff area glazing, back-of-house
                partitions and internal office windows across Cambridge retail
                units — installed outside trading hours to avoid disruption.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Promotional and campaign vinyl
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Temporary promotional window graphics and campaign vinyl for
                Cambridge retail units — sale graphics, seasonal campaigns and
                event graphics applied and removed to schedule without damaging
                the underlying glazing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cambridge retail zones */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge retail destinations we cover
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">Grand Arcade CB2</strong> —
              Cambridge&apos;s principal covered shopping centre on St Andrew&apos;s
              Street CB2 — generating national retailer fitting room frosted
              film, solar-control film on glazed atrium areas and Building
              Regulations-compliant manifestation demand from its mix of
              fashion, food and leisure tenants.
            </p>
            <p>
              <strong className="text-foreground">Lion Yard CB2</strong> —
              The established city-centre shopping mall in the CB2 core —
              generating consistent retail film demand from national and
              independent tenants across its retail and food court areas.
            </p>
            <p>
              <strong className="text-foreground">Grafton Centre CB1</strong> —
              A major covered retail and leisure complex on the eastern fringe
              of the city centre CB1 — generating fitting room, solar control
              and manifestation demand from national clothing, homewares
              and food retailers across its two floors.
            </p>
            <p>
              <strong className="text-foreground">Beehive Centre CB1</strong> —
              The out-of-town retail park on Newmarket Road CB1 — generating
              chain retail, leisure and homeware window film demand from
              larger-format nationally tenanted units with glazed frontages.
            </p>
            <p>
              <strong className="text-foreground">Cambridge city-centre streets</strong> —
              King&apos;s Parade, Trinity Street, Market Street and the
              surrounding pedestrianised shopping streets in CB1-CB2 —
              generating independent, boutique and national retail film demand
              from Cambridge&apos;s distinctive high-street retail environment.
            </p>
          </div>
        </div>
      </section>

      {/* B2B / subcontract */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Subcontract and white-label retail window film — Cambridge
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              For Cambridge retail fit-out contractors, shopfitters, FM
              companies and sign companies managing retail window film
              programmes across Cambridge and Cambridgeshire, WRPX operates
              as a white-label installation partner. We attend under your
              instructions, follow shopping centre and retail park site access
              protocols and provide photographic sign-off on completion of
              each unit or installation area.
            </p>
            <p>
              For national retail operators running Cambridge within a wider
              East Anglian or East Midlands programme — covering Peterborough,
              Ipswich, Norwich and other regional sites — our South Yorkshire
              base makes multi-city co-ordination practical and efficient.
              RAMS documentation provided as standard. Out-of-hours and
              overnight installation available to minimise trading disruption
              across Cambridge city-centre retail units.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge retail window film — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="bg-card px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related Cambridge and regional window film services</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/window-film/retail-window-film/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film — Overview</p>
              <p className="mt-1 text-xs text-muted">Full retail window film service overview</p>
            </Link>
            <Link href="/window-film/retail-window-film-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Peterborough and Cambridgeshire</p>
            </Link>
            <Link href="/window-film/gym-window-film-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Cambridge</p>
              <p className="mt-1 text-xs text-muted">Gym and leisure window film across Cambridge</p>
            </Link>
            <Link href="/subcontract-window-film-installation-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Cambridge</p>
              <p className="mt-1 text-xs text-muted">White-label installation for Cambridge trade partners</p>
            </Link>
            <Link href="/window-film/glass-manifestation/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Glass Manifestation</p>
              <p className="mt-1 text-xs text-muted">Building Regulations-compliant manifestation for retail glazing</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Request a Quote</p>
              <p className="mt-1 text-xs text-muted">Get in touch for a Cambridge retail enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Cambridge retail window film — get a quote
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us your Cambridge retail site, the glazing areas and what you
              need the film to do — frosting, solar control, manifestation or
              branding. We&apos;ll confirm a specification and price. Subcontract
              and white-label enquiries welcome. Approximately 1 hour 45 minutes
              from South Yorkshire via the A1(M) and A14.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Request a Cambridge Retail Quote →
              </Link>
              <Link href="/window-film/retail-window-film/" className="btn-secondary">
                Retail Window Film Overview
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
