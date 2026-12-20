import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { getServiceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Care Home Vinyl Wrapping Cambridge | Bedroom Furniture & Interior Surfaces | WRPX",
  description:
    "Architectural vinyl wrapping for care homes and nursing homes across Cambridge and Cambridgeshire — bedroom wardrobe door panels, bedside cabinet surfaces, corridor doors, nurses' station counters, communal lounge panels and dining room furniture wrapped without replacement. Resident-sensitive scheduling, no construction noise, no wet trades, rooms usable the same day. CQC-regulated care homes across all Cambridge CB postcodes. Cambridge Biomedical Campus CB2, Newnham CB3, Cherry Hinton CB1 and all Cambridge postcode zones covered. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/architectural-wrap-care-homes-cambridge/",
  },
};

const serviceSchema = getServiceSchema(
  "Care home vinyl wrapping Cambridge — bedroom furniture, communal areas and interior surfaces",
  "Architectural vinyl wrapping for care homes and nursing homes across Cambridge and Cambridgeshire. Bedroom wardrobe door panels, bedside cabinet surfaces, corridor doors, nurses' station counter fascias, dining room furniture panels and communal lounge surfaces wrapped in commercial-grade film. Resident-sensitive scheduling, no construction noise, no wet trades, rooms usable the same day. CQC-regulated care homes across all Cambridge CB postcodes including Cambridge Biomedical Campus CB2, Newnham CB3, Cherry Hinton CB1, Milton CB4 and the wider Cambridgeshire CB postcode area. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Architectural Vinyl Film", item: "https://www.wrpx.co.uk/architectural-vinyl-film/" },
    { "@type": "ListItem", position: 3, name: "Vinyl Wrapping for Care Homes", item: "https://www.wrpx.co.uk/architectural-wrap-care-homes/" },
    { "@type": "ListItem", position: 4, name: "Cambridge", item: "https://www.wrpx.co.uk/architectural-wrap-care-homes-cambridge/" },
  ],
};

const faqItems = [
  {
    q: "Which surfaces in Cambridge care homes can be vinyl wrapped?",
    a: "Bedroom wardrobe door panels, bedside cabinet surfaces, chest of drawer fronts, corridor door panels, nurses' station counter fascias, dining room table edge banding and chair back panels, communal lounge storage unit fronts and media wall panels, reception desk fascias and entrance cladding panels are all within scope. Any flat or near-flat substrate in sound structural condition can typically be wrapped. We assess at survey and advise on any surface that needs preparation or is unsuitable for film application. Cambridge care homes range from purpose-built residential care facilities in the outer CB postcodes — Cherry Hinton CB1, Newnham CB3, Milton CB4 and Trumpington CB2 — to specialist nursing and dementia care facilities associated with the Cambridge Biomedical Campus cluster, and we specify the appropriate commercial-grade architectural film for each surface condition and substrate type.",
  },
  {
    q: "Can wrapping be done in occupied rooms in Cambridge care homes?",
    a: "Yes, with a small window of access per room. Wrapping a full bedroom suite typically takes 2 to 3 hours. We co-ordinate with care staff to access each room when the resident is in a communal area, at a meal or has agreed to brief supervised access. Adhesive is water-based and odour-free. Tools are hand squeegees and a low-temperature heat gun — no louder than normal conversation. Rooms are fully usable immediately after we leave. No wet paint, no drying time, no displaced residents overnight.",
  },
  {
    q: "Do you work with CQC-regulated care homes in Cambridge?",
    a: "Yes — we work with CQC-regulated care homes, nursing homes and residential care facilities across Cambridge and the wider Cambridgeshire CB postcode area. The Care Quality Commission is the independent regulator for health and social care in England, responsible for registering, inspecting and rating care homes across all English local authority areas including the City of Cambridge and surrounding Cambridgeshire County Council districts. Our scheduling approach co-ordinates access times with care management, uses only odour-free adhesives, keeps noise to a minimum and clears up completely on the day. We can provide RAMS documentation for any Cambridge care home contract as standard. Photographic sign-off is provided on completion for each surface area or bedroom.",
  },
  {
    q: "How long does care home vinyl wrapping last in Cambridge care homes?",
    a: "Commercial-grade architectural vinyl applied to care home bedroom furniture typically delivers 7 to 10 years before showing wear on normal-use surfaces. Communal areas — nurses' stations, dining room furniture and lounge panels — have higher contact frequency and are typically assessed at 5 to 8 years. We specify film grades matched to the surface type and contact level at survey. All edges are sealed to the manufacturer's specification, which is the most important factor in longevity on care home surfaces where regular cleaning with commercial disinfection products is standard practice.",
  },
  {
    q: "Is vinyl wrapping cheaper than replacement for Cambridge care homes?",
    a: "Yes — significantly cheaper in almost every case. Wrapping a full bedroom suite — wardrobe, bedside cabinet, chest of drawers — typically costs a fraction of what new furniture replacement would cost, with no disposal fees, no delivery disruption and no room downtime beyond the 2 to 3 hours of installation. For a Cambridge care home looking to refresh 20, 30 or 40 bedrooms, the cost saving versus furniture replacement can run into tens of thousands of pounds. Corridor doors, communal lounge panels and dining room furniture follow the same cost ratio. WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14 — a direct route from Sheffield into Cambridgeshire.",
  },
  {
    q: "Which Cambridge and Cambridgeshire postcodes do you cover for care home wrapping?",
    a: "We cover all Cambridge and surrounding CB postcode areas — CB1 (Cambridge east including Cherry Hinton: Cherry Hinton CB1 — a substantial east Cambridge residential suburb with community and private care home provision; Cambridge station quarter CB1 and surrounding residential zones; Romsey CB1 student and residential zone with care provision), CB2 (Cambridge city centre and Cambridge Biomedical Campus: Cambridge Biomedical Campus CB2 — the city's principal NHS clinical and research campus generating a natural cluster of nursing homes, residential care and assisted-living provision in the surrounding CB2 and south Cambridge zones; Hills Road CB2 and south Cambridge care corridor), CB3 (Newnham and west: Newnham CB3 — a prosperous west Cambridge residential zone with significant private care home and assisted-living provision adjacent to the Cam; Grange Road and surrounding west Cambridge residential areas), CB4 (Milton and north: Milton CB4 — a substantial north Cambridge village and residential zone with community and private care home provision; Chesterton CB4 inner north Cambridge with care provision), CB5 (Fen Ditton and east: outer east Cambridge residential and rural care provision), CB22 (south Cambridge: Great Shelford, Stapleford and south Cambridgeshire villages with community and rural care home provision), CB25 (outer east: rural and market town care provision across outer Cambridgeshire). WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14.",
  },
];

export default function CareHomeWrapCambridgePage() {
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

      {/* Breadcrumb */}
      <section className="border-b border-border bg-card px-4 py-3">
        <div className="container mx-auto max-w-4xl">
          <nav className="text-sm text-muted">
            <Link href="/" className="text-accent hover:underline">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/architectural-vinyl-film/" className="text-accent hover:underline">Architectural Vinyl Film</Link>
            <span className="mx-2">›</span>
            <Link href="/architectural-wrap-care-homes/" className="text-accent hover:underline">Vinyl Wrapping for Care Homes</Link>
            <span className="mx-2">›</span>
            <span className="text-foreground">Cambridge</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Care Home Vinyl Wrapping · Cambridge &amp; Cambridgeshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Care home vinyl wrapping — Cambridge
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Architectural vinyl wrapping for care homes and nursing homes across
            Cambridge and Cambridgeshire. Bedroom wardrobe door panels, bedside
            cabinets, nurses&apos; station counters, corridor doors, communal lounge
            panels and dining room furniture — wrapped without replacement. No
            construction noise, no wet trades, rooms usable the same day.
            CQC-regulated care homes across all Cambridge CB postcodes covered.
            Approximately 1 hour 45 minutes from our South Yorkshire base via
            the A1(M) and A14.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a Cambridge Care Home Quote →
            </Link>
            <Link href="/architectural-wrap-care-homes/" className="btn-secondary">
              Care Home Wrapping Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Cambridge care home market */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge care home vinyl wrapping — the market
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Cambridge has a significant and growing care home sector — a
              city with an ageing residential population, a major NHS clinical
              and research presence through the Cambridge Biomedical Campus CB2
              and Addenbrooke&apos;s Hospital, and an expanding ring of residential
              suburbs and satellite villages across the Cambridgeshire CB
              postcodes that sustain a broad community and private care home
              market.
            </p>
            <p>
              The Cambridge Biomedical Campus on Hills Road CB2 — home to
              Addenbrooke&apos;s Hospital, the Royal Papworth Hospital and the
              Cambridge University Hospitals NHS Foundation Trust — generates
              a natural cluster of nursing homes, residential care and
              assisted-living provision in the surrounding south Cambridge
              and CB2 zone. Prosperous residential suburbs including Newnham
              CB3, Cherry Hinton CB1, Trumpington CB2 and Milton CB4 sustain
              a strong private residential care market. Cambridgeshire County
              Council&apos;s wider social care commissioning adds community care
              home demand across the outer CB postcodes.
            </p>
            <p>
              WRPX is based in South Yorkshire, approximately 1 hour 45 minutes
              from Cambridge via the A1(M) and A14. We cover all Cambridge CB
              postcodes and can incorporate Cambridge into a broader East Anglian
              programme alongside Peterborough and Ipswich.
            </p>
          </div>
        </div>
      </section>

      {/* Surfaces grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Surfaces we wrap in Cambridge care homes
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Bedroom furniture
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Wardrobe door panels, bedside cabinet surfaces and chest of
                drawer fronts in Cambridge care home bedrooms — wrapped in
                commercial-grade film to restore the finish without furniture
                removal or replacement.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Corridor doors
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Corridor door panels throughout Cambridge care home buildings —
                wrapped to maintain a consistent, well-maintained appearance
                across the facility without disruption to residents or the
                care routine.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Nurses&apos; station counters
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Nurses&apos; station counter fascias and reception desk panels
                in Cambridge care homes and nursing homes — wrapped to restore
                high-contact working surfaces that accumulate wear from
                constant use by care staff.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Dining room furniture
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Dining room table edge banding, chair back panels and storage
                unit fronts in Cambridge care home dining areas — wrapped to
                refresh communal surfaces that accumulate visible wear from
                daily use and regular cleaning cycles.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Communal lounge panels
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Communal lounge storage unit fronts, media wall panels and
                seating area surround panels in Cambridge care home lounges —
                wrapped to restore shared amenity spaces that sustain
                constant resident use across the day.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Reception and entrance areas
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Reception desk fascias, entrance cladding panels and
                communal area fit-out surfaces in Cambridge care home
                entrance zones — wrapped to maintain a welcoming, well-maintained
                first impression for residents, families and visitors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge care home vinyl wrapping — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="bg-card px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related services and locations</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/architectural-wrap-care-homes/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Care Home Wrapping — Overview</p>
              <p className="mt-1 text-xs text-muted">Full care home vinyl wrapping service</p>
            </Link>
            <Link href="/architectural-wrap-care-homes-ipswich/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Care Home Wrapping Ipswich</p>
              <p className="mt-1 text-xs text-muted">Architectural vinyl wrapping for Ipswich care homes</p>
            </Link>
            <Link href="/architectural-wrap-student-accommodation-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Student Accommodation Wrapping Cambridge</p>
              <p className="mt-1 text-xs text-muted">Vinyl wrapping for Cambridge student accommodation</p>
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
              <p className="mt-1 text-xs text-muted">Get in touch for a Cambridge care home enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Cambridge care home vinyl wrapping — get a quote
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us your Cambridge care home, the surfaces and the access
              window. We work with care home operators, FM contractors and
              property managers across all Cambridge CB postcodes. Resident-sensitive
              scheduling, no wet trades, rooms usable the same day. Approximately
              1 hour 45 minutes from South Yorkshire via the A1(M) and A14.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Request a Cambridge Care Home Quote →
              </Link>
              <Link href="/architectural-wrap-care-homes/" className="btn-secondary">
                Care Home Wrapping Overview
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
