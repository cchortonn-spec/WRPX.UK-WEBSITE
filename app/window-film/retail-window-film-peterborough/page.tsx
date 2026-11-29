import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Retail Window Film Peterborough | Frosted, Solar Control & Manifestation for Shops | WRPX",
  description:
    "Retail window film across Peterborough and Cambridgeshire — frosted privacy film for fitting rooms and staff areas, solar-control glazing film for glazed shop fronts, branded decorative vinyl and Building Regulations-compliant glass manifestation. Queensgate Shopping Centre PE1, Bretton Centre PE3, Rivergate PE1, Serpentine Green PE7 and all Peterborough PE postcode retail sites. Approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M).",
  alternates: {
    canonical: "https://www.wrpx.co.uk/window-film/retail-window-film-peterborough/",
  },
};

const serviceSchema = getServiceSchema(
  "Retail window film Peterborough — frosted, solar control and glass manifestation for shops",
  "Window film installation for retail premises across Peterborough and Cambridgeshire. Frosted privacy film for fitting rooms, changing areas and staff glazing, solar-control film for glazed shop fronts and retail units, branded decorative film and Building Regulations-compliant glass manifestation. Queensgate Shopping Centre PE1, Bretton Centre PE3, Rivergate Shopping Centre PE1, Serpentine Green Shopping Centre PE7 and all Peterborough PE postcode retail sites. Installation available during or outside trading hours. Approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M)."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Retail Window Film", item: "https://www.wrpx.co.uk/window-film/retail-window-film/" },
    { "@type": "ListItem", position: 4, name: "Peterborough", item: "https://www.wrpx.co.uk/window-film/retail-window-film-peterborough/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do you install frosted window film for Peterborough retail units?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — frosted and privacy window film is a consistent retail application across Peterborough and the broader PE postcode area. Typical uses include fitting room and changing area glazing in clothing retailers at the Queensgate Shopping Centre PE1 — full-height frosted for complete privacy, or lower-panel frosted with clear glass above to retain natural light. Staff area partitions and back-office glazing within Peterborough city-centre and retail-park units, and glazed shopfront sections where a frosted band improves the display arrangement or provides staff privacy without structural alteration. The Queensgate Shopping Centre is Peterborough&apos;s principal covered retail destination, generating consistent shopfitting and window film demand from national and independent retail tenants.",
      },
    },
    {
      "@type": "Question",
      name: "Can you install solar control window film at Peterborough retail premises?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Peterborough retail units with south and west-facing glazed elevations — particularly the larger-format nationally tenanted units at Bretton Centre PE3 and Serpentine Green Shopping Centre PE7 on the southern edge of the city — can receive substantial direct solar exposure during retail trading hours. Solar-control film reduces solar heat gain by 40 to 79%, cutting cooling costs and protecting merchandise and mannequin displays from UV fading. WRPX is based in South Yorkshire, approximately 1 hour 40 minutes from Peterborough via the A1(M) — a direct motorway route south from our base. We can mobilise to the Queensgate Shopping Centre PE1, Bretton Centre PE3, Serpentine Green PE7 and all Peterborough PE postcode retail sites, and can cover Peterborough alongside Ipswich, Cambridge and other East Anglian sites in a co-ordinated regional programme.",
      },
    },
    {
      "@type": "Question",
      name: "What is glass manifestation and do Peterborough shops need it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Glass manifestation — frosted, etched-effect or branded vinyl strips applied at the correct heights to full-height glazed panels and glass doors — is required under Building Regulations (Part K in England) for new and substantially refurbished commercial glazed installations across Peterborough retail units. Retailers at the Queensgate Shopping Centre PE1, Rivergate Shopping Centre PE1 and the broader Peterborough city-centre commercial zone regularly need manifestation on internal glass doors, glazed partition walls and full-height shop-front glazed panels. Building Regulations require manifestation at 850mm and 1500mm height zones on full-height glazed surfaces. We install standard frosted bands, etched-effect bands, dot-pattern manifestation and branded options that combine Building Regulations requirements with the retailer&apos;s visual identity.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with Peterborough retail fit-out contractors and print companies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we operate as a subcontract and white-label window film installation partner for Peterborough and Cambridgeshire retail fit-out contractors, shopfitters, print companies and sign companies managing window film programmes across retail sites. We attend under your instructions, follow site access protocols — including any Queensgate Shopping Centre or Bretton Centre management requirements — and provide photographic sign-off on completion of each unit. RAMS documentation is available as standard for all Peterborough retail programmes. WRPX is based in South Yorkshire, approximately 1 hour 40 minutes from Peterborough via the A1(M) — for planned Peterborough retail fit-out schedules we incorporate travel into scheduling and can combine Peterborough with Ipswich, Cambridge and other East Anglian sites in a single regional programme.",
      },
    },
    {
      "@type": "Question",
      name: "Can you install window film outside trading hours at Peterborough shops?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — out-of-hours and early-morning installation is available for Peterborough retail units where trading disruption is not acceptable. The Queensgate Shopping Centre PE1 and Rivergate Shopping Centre PE1 operate within centre management frameworks that can require installation before opening, within agreed access windows or after closing. We co-ordinate timing directly with your facilities team or centre management to confirm the access window, arrive equipped and complete each unit within the agreed time. For Bretton Centre PE3, Serpentine Green PE7 and other Peterborough retail locations outside the managed shopping centres, out-of-hours slots can typically be arranged for most nationally tenanted units.",
      },
    },
    {
      "@type": "Question",
      name: "Which Peterborough and Cambridgeshire postcodes do you cover for retail window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Peterborough and surrounding PE postcode retail areas — PE1 (Peterborough city centre: Queensgate Shopping Centre PE1 — the city&apos;s principal covered retail destination with national multiple tenants generating fitting room frosted film, glass manifestation and solar-control demand; Rivergate Shopping Centre PE1 — further city-centre retail provision in the Bridge Street and Queensgate zone; city-centre high street retailers along Bridge Street and Long Causeway PE1), PE2 (Queensgate south and central east: commercial and retail operators east of the city centre), PE3 (Bretton and north-west: Bretton Centre PE3 — out-of-town retail and commercial park to the north-west of the city generating solar-control and manifestation demand from nationally tenanted units), PE4 (Werrington and north-east: residential and local retail provision in the north-east Peterborough zone), PE7 (Hampton and south: Serpentine Green Shopping Centre PE7 — a significant out-of-town retail park on the southern Peterborough corridor generating solar-control, branded film and Building Regulations manifestation demand from nationally tenanted units). WRPX is based in South Yorkshire, approximately 1 hour 40 minutes from Peterborough via the A1(M).",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function RetailWindowFilmPeterboroughPage() {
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
            <span className="text-foreground">Peterborough</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Retail Window Film · Peterborough &amp; Cambridgeshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Retail window film — Peterborough
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Window film installation for retail premises across Peterborough and
            Cambridgeshire. Frosted privacy film for fitting rooms and staff
            areas, solar-control film for glazed shop fronts, branded decorative
            vinyl and Building Regulations-compliant glass manifestation.
            Queensgate Shopping Centre PE1, Bretton Centre PE3, Serpentine Green
            PE7 and all Peterborough PE postcode retail sites covered.
            Approximately 1 hour 40 minutes from our South Yorkshire base via
            the A1(M).
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a Peterborough Retail Quote →
            </Link>
            <Link href="/window-film/retail-window-film/" className="btn-secondary">
              Retail Window Film Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Peterborough retail market */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Peterborough retail window film — the market
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Peterborough is one of the fastest-growing cities in the East of
              England — a commercial and retail hub in Cambridgeshire with a
              retail market spanning a major covered city-centre shopping
              destination at the Queensgate Shopping Centre PE1, riverside retail
              provision at Rivergate PE1, an out-of-town retail park at Bretton
              Centre PE3 and further large-format retail at Serpentine Green
              Shopping Centre PE7 to the south of the city.
            </p>
            <p>
              The Queensgate Shopping Centre is Peterborough&apos;s principal
              covered shopping destination, housing national multiple retailers
              and generating consistent shopfitting and window film demand for
              fitting rooms, glass manifestation on internal doors and
              partitions, and solar-control treatments for glazed frontages.
              Serpentine Green PE7 provides large-format out-of-town retail in
              an open-site layout with glazed elevations — a consistent source
              of solar-control and manifestation demand from nationally tenanted
              units facing direct sun on the southern Peterborough corridor.
            </p>
            <p>
              In England, glass manifestation on full-height glazed panels and
              glass doors in commercial premises is governed by Building
              Regulations Part K. We install Building Regulations-compliant
              manifestation at the correct 850mm and 1500mm height zones on all
              Peterborough retail fit-out and refurbishment projects.
            </p>
            <p>
              WRPX is based in South Yorkshire, approximately 1 hour 40 minutes
              from Peterborough via the A1(M) — a direct motorway route from
              our South Yorkshire base into Cambridgeshire. We can mobilise
              quickly to the Queensgate, Bretton Centre, Serpentine Green and
              all PE postcode retail sites, and can cover Peterborough alongside
              Ipswich, Cambridge and other East Anglian sites in a co-ordinated
              multi-site programme.
            </p>
          </div>
        </div>
      </section>

      {/* Film types grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Retail window film applications in Peterborough
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted film — fitting rooms
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Full-height or banded frosted film for changing room and fitting
                room glazing across Queensgate PE1 fashion retailers. Complete
                privacy maintained while retaining natural light in the fitting
                area.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Solar control film — shop fronts
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Reduces solar heat gain by 40 to 79% on south and west-facing
                glazed retail frontages. Cuts UV fading of merchandise and
                mannequin displays — particularly relevant across Serpentine
                Green PE7 and Bretton Centre PE3 large-format units facing
                direct sun.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Glass manifestation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Building Regulations-compliant manifestation at the correct
                850mm and 1500mm heights on internal glass doors and full-height
                glazed panels. Frosted bands, etched-effect, dot pattern or
                branded options for all Peterborough PE postcode retail units.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Branded decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Cut logo, frosted pattern or decorative vinyl on Peterborough
                retail glazing — shopfront branding, reception glass and
                partition panels across the Queensgate PE1, Bretton Centre PE3,
                Serpentine Green PE7 and the wider Cambridgeshire PE postcode
                retail estate.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Staff area privacy film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Frosted film for back-office glazing, staff room windows and
                internal partitions within Peterborough retail units — providing
                staff privacy without structural alterations across all PE
                postcode retail environments from city centre to out-of-town
                retail parks.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Promotional and temporary vinyl
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Short-term promotional window vinyl for Peterborough retail
                campaigns, seasonal graphics and sale-period programmes —
                installed and removed cleanly without glazing damage on behalf
                of your print or sign company across all Peterborough PE
                postcode retail destinations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Retail environments */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Peterborough retail environments we cover
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">Queensgate Shopping Centre PE1</strong> —
              Peterborough&apos;s principal covered shopping destination on the
              Queensgate corridor, housing national multiple retailers and
              generating consistent shopfitting and window film demand for
              fitting room frosted film, glass manifestation and glazed
              shopfront treatments. Centre management access and contractor
              protocols are followed for all Queensgate installations.
            </p>
            <p>
              <strong className="text-foreground">Rivergate Shopping Centre PE1</strong> —
              The riverside retail and leisure destination in the Queensgate
              zone linking the Bridge Street and Queensgate corridor — national
              and independent retail tenants generating fitting room, glazed
              partition and shopfront window film demand from shopfitters and
              facilities managers in the wider PE1 commercial zone.
            </p>
            <p>
              <strong className="text-foreground">Bretton Centre PE3</strong> —
              The out-of-town retail and commercial park to the north-west of
              Peterborough — nationally tenanted units and commercial operators
              generating solar-control and window film demand from facilities
              contractors and national retailer shopfitting programmes.
            </p>
            <p>
              <strong className="text-foreground">Serpentine Green Shopping Centre PE7</strong> —
              A large-format out-of-town retail and commercial park on the
              southern Peterborough corridor in the Hampton PE7 zone. Nationally
              tenanted units with glazed frontages facing direct sun generating
              solar-control, branded film and Building Regulations manifestation
              demand. The park&apos;s open-site layout means south and west
              elevations receive consistent direct solar exposure across the
              retail day.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Peterborough retail window film — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related Peterborough and regional services</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/window-film/retail-window-film/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film — Overview</p>
              <p className="mt-1 text-xs text-muted">Full retail window film service</p>
            </Link>
            <Link href="/window-film/retail-window-film-ipswich/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Ipswich</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Ipswich and Suffolk</p>
            </Link>
            <Link href="/subcontract-window-film-installation-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">White-label installation for trade partners across Peterborough</p>
            </Link>
            <Link href="/window-film/gym-window-film-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">Window film for Peterborough gyms and leisure facilities</p>
            </Link>
            <Link href="/architectural-wrap-care-homes-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Care Home Wrapping Peterborough</p>
              <p className="mt-1 text-xs text-muted">Architectural vinyl wrapping for Peterborough care homes</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Request a Quote</p>
              <p className="mt-1 text-xs text-muted">Get in touch for a Peterborough retail enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-card px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Peterborough retail window film — get a quote
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us the Peterborough retail site, the glazing areas and what
              you need the film to do — privacy, solar control, manifestation or
              branding. We work white-label for shopfitters and print companies,
              and direct for retailers and facilities managers. Approximately
              1 hour 40 minutes from South Yorkshire via the A1(M).
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Request a Peterborough Retail Quote →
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
