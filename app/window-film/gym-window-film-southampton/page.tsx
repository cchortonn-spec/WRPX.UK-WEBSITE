import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Gym Window Film Southampton | Frosted, Solar Control & Manifestation for Gyms | WRPX",
  description:
    "Window film installation for gyms and leisure centres across Southampton and Hampshire — frosted privacy film for changing rooms, one-way mirror film for studio glass, solar-control for glazed gym floors, Building Regulations-compliant glass manifestation and branded decorative vinyl. Southampton Sports Complex SO17, Bitterne Leisure Centre SO18, Village Hotel Leisure SO17 and all Southampton SO postcode gyms and leisure centres. Approximately 3 hours from our South Yorkshire base via the M1 and M3.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/window-film/gym-window-film-southampton/",
  },
};

const serviceSchema = getServiceSchema(
  "Gym window film Southampton — frosted, solar control, manifestation and privacy film for Southampton gyms and leisure centres",
  "Window film installation for gyms, fitness studios and leisure centres across Southampton and Hampshire. Frosted privacy film for changing rooms and shower areas, one-way mirror film for studio observation panels, solar-control film for glazed cardio floors and fitness studio windows, Building Regulations-compliant glass manifestation for glass partitions and internal doors, branded decorative vinyl for studio glazing. Southampton Sports Complex SO17, Bitterne Leisure Centre SO18, Village Hotel Leisure SO17 and all Southampton SO postcode gym and leisure facilities. Approximately 3 hours from our South Yorkshire base via the M1 and M3."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Window Film for Gyms", item: "https://www.wrpx.co.uk/window-film/gym-window-film/" },
    { "@type": "ListItem", position: 4, name: "Southampton", item: "https://www.wrpx.co.uk/window-film/gym-window-film-southampton/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What window film services do you offer for Southampton gyms and fitness studios?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Frosted privacy film for changing rooms, shower cubicle glazing and toilet partitions is the most common Southampton gym application — full-height frosted for complete privacy, or banded frosted with clear glass above to retain natural light. One-way mirror film on studio observation panels and group exercise room glass walls lets instructors and managers see into studios without disturbing class participants. Solar-control film on south and west-facing glazed cardio floors and fitness studio windows reduces solar heat gain and glare — relevant across Southampton&apos;s waterfront-facing gym units and glazed leisure facilities. Building Regulations-compliant glass manifestation is required on full-height glazed panels and internal glass doors throughout the facility. Branded decorative film incorporating the gym&apos;s logo or identity on studio glass and reception glazing is common across the city&apos;s independent and chain operators.",
      },
    },
    {
      "@type": "Question",
      name: "Which Southampton gyms and leisure centres do you cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover gyms, fitness studios, leisure centres and health clubs across all Southampton and surrounding SO postcodes. Southampton Sports Complex SO17 on Stanley Road is one of the city&apos;s established multi-sport facilities, generating gym and sports hall film demand from university facilities teams and community operators. Bitterne Leisure Centre SO18 and Lordshill Leisure Centre SO16 are significant council-run leisure facilities generating changing room privacy film and Building Regulations manifestation demand. Village Hotel Leisure Club SO17 adds hotel gym and leisure club film demand from the university corridor. National chain gym operators including PureGym and others active across Southampton city centre SO14/SO15 and surrounding retail parks generate consistent refurbishment and changing room film demand. The University of Southampton Highfield campus SO17 and Southampton Solent University SO14 add university leisure and sports hall film demand.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can you install window film at a Southampton gym?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "WRPX is based in South Yorkshire, approximately 3 hours from Southampton via the M1 south and M3 south — a direct motorway route into Hampshire. For Southampton gym programmes, we plan multi-day visits to maximise installation productivity relative to travel time. Survey visits for Southampton gyms can typically be arranged within a few days of enquiry, with installation programmes confirmed once scope is agreed. A typical Southampton gym changing room installation covering window glazing across the changing area and individual shower cubicle panels takes 3 to 6 hours depending on the glazing area and layout. We co-ordinate scheduling with your operations team, including early-morning and weekend slots where required.",
      },
    },
    {
      "@type": "Question",
      name: "Is frosted window film suitable for Southampton gym changing rooms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Commercial-grade frosted architectural film applied to Southampton gym changing room windows and shower cubicle glazing provides complete privacy, is cleanable with standard gym cleaning products including disinfectant sprays, and is specified with a humidity-resistant adhesive for wet environments. The installation is visually indistinguishable from sandblasted glass. We seal all edges to prevent moisture ingress at the edge band — the critical factor in longevity in changing room and shower environments. Commercial-grade film in a well-maintained Southampton gym changing room typically delivers 8 to 12 years of service life.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with Southampton gym fit-out contractors and facilities managers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we work as a subcontract window film installation partner for Southampton gym fit-out contractors, leisure facilities management companies, FM contractors and sign companies managing gym refit programmes across Southampton and Hampshire. White-label by default: we attend under your instructions, follow your site access protocols and provide photographic sign-off on completion of each area. RAMS documentation available as standard. Southampton can be combined with Exeter, Bristol and other South England sites in a co-ordinated multi-site programme, spreading the travel cost from our South Yorkshire base across multiple projects.",
      },
    },
    {
      "@type": "Question",
      name: "Which Southampton and Hampshire postcodes do you cover for gym window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Southampton and surrounding SO postcode areas — SO14 (Southampton city centre and Ocean Village: national chain gym and boutique fitness operators in the city-centre SO14 zone; Southampton Solent University SO14 leisure and sports provision; waterfront and Ocean Village SO14 leisure operators), SO15 (Shirley and Redbridge: WestQuay SO15 leisure and commercial zone gym operators; Shirley SO15 district independent fitness studios), SO16 (Rownhams and Nursling: Lordshill Leisure Centre SO16 — council-run leisure facility generating changing room privacy film and Building Regulations manifestation demand; local independent gym provision), SO17 (Portswood and Highfield: Southampton Sports Complex SO17 — established multi-sport facility; Village Hotel Leisure Club SO17; University of Southampton sports and gym facilities SO17 on the Highfield campus), SO18 (Bitterne and Hedge End: Bitterne Leisure Centre SO18 — council-run leisure facility; local authority and community gym provision across the east Southampton SO18 zone). WRPX is based in South Yorkshire, approximately 3 hours from Southampton via the M1 and M3.",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function GymWindowFilmSouthamptonPage() {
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
            <Link href="/window-film/gym-window-film/" className="text-accent hover:underline">Window Film for Gyms</Link>
            <span className="mx-2">›</span>
            <span className="text-foreground">Southampton</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Gym &amp; Leisure Window Film · Southampton &amp; Hampshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Gym window film — Southampton
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Window film installation for gyms, fitness studios and leisure
            centres across Southampton and Hampshire. Frosted privacy film for
            changing rooms, one-way mirror film for studio glass, solar control
            for glazed gym floors, Building Regulations-compliant glass
            manifestation and branded decorative vinyl. Southampton Sports
            Complex SO17, Bitterne Leisure Centre SO18, Village Hotel Leisure
            SO17 and all Southampton SO postcode gym and leisure facilities.
            Approximately 3 hours from our South Yorkshire base via the M1
            and M3.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a Southampton Gym Quote →
            </Link>
            <Link href="/window-film/gym-window-film/" className="btn-secondary">
              Gym Window Film Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Market section */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Southampton gym and leisure window film — the market
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Southampton is a major South England port city with a population
              of around 260,000 — a significant commercial, educational and
              leisure hub in Hampshire. The city has a substantial gym and
              leisure market spanning major council-run facilities, university
              sports provision, national chain operators and an expanding
              independent fitness sector across its city-centre and surrounding
              SO postcode zones.
            </p>
            <p>
              Southampton Sports Complex SO17 on Stanley Road and the
              University of Southampton sports facilities on the Highfield
              campus SO17 generate significant university and community gym
              film demand. Bitterne Leisure Centre SO18 and Lordshill Leisure
              Centre SO16 add council-run leisure provision to the east and
              north of the city. Village Hotel Leisure Club SO17 adds
              hotel-integrated gym and health club demand from the university
              corridor. National chain gym operators are active across
              Southampton city centre SO14/SO15 and surrounding retail parks,
              creating consistent refurbishment and changing room film demand.
            </p>
            <p>
              WRPX is based in South Yorkshire, approximately 3 hours from
              Southampton via the M1 south and M3 south — a direct motorway
              route into Hampshire. We programme Southampton visits alongside
              Exeter, Bristol and other South England sites in co-ordinated
              multi-city programmes to make the journey commercially practical.
            </p>
          </div>
        </div>
      </section>

      {/* Film types grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Gym window film applications in Southampton
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted privacy film — changing rooms
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Full-height or banded frosted film for changing room windows,
                shower cubicle glazing and toilet partition glass across
                Southampton gyms. Humidity-resistant adhesive for wet-environment
                durability, cleanable with standard gym disinfectant products.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                One-way mirror film — studio glass
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Reflective privacy film for studio observation panels and group
                exercise room glass walls — mirrored on the bright studio side,
                view-through from the darker corridor. Used in spin rooms,
                yoga studios and boutique fitness class areas across Southampton.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Solar control film — gym floors
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Reduces solar heat gain by 40 to 79% on south and west-facing
                glazed cardio floors and fitness studio windows. Cuts UV fading
                of flooring and equipment without blocking natural light —
                applicable across Southampton waterfront-facing and retail-park
                gym units with glazed frontages.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Building Regulations manifestation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Building Regulations-compliant manifestation strips at 850mm
                and 1500mm height for full-height glazed panels and internal
                glass doors throughout Southampton gym and leisure facilities —
                frosted bands, etched-effect, dot pattern or branded options.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Branded decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Cut logo, motivational text, pattern or frosted film
                incorporating Southampton gym branding on studio glass,
                reception glazing and partition panels — combining identity
                and privacy in a single installation across the city&apos;s
                independent and chain operators.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Poolside and wet-area film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Specialist film specification for Southampton leisure centre
                poolside glazing and wet-side changing environments —
                humidity-appropriate adhesive, edge sealing and film grade
                selected for chlorine-adjacent installations at Southampton&apos;s
                leisure centre pool facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Southampton gym zones */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Southampton gym and leisure zones we cover
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">Southampton Sports Complex SO17</strong> —
              The city&apos;s established multi-sport complex on Stanley Road in
              the SO17 Portswood zone — generating gym, sports hall and
              fitness film demand from community and university-adjacent
              operators in the east Southampton corridor.
            </p>
            <p>
              <strong className="text-foreground">Bitterne Leisure Centre SO18</strong> —
              The council-run leisure facility in the Bitterne SO18 east
              Southampton zone — generating changing room privacy film,
              Building Regulations-compliant manifestation and pool-adjacent
              glazing film demand from sports hall, gym and aquatic provision.
            </p>
            <p>
              <strong className="text-foreground">Lordshill Leisure Centre SO16</strong> —
              The council-run leisure facility in the Lordshill SO16 north
              Southampton zone — generating gym and sports hall film demand
              from local authority leisure provision serving the north
              Southampton residential corridor.
            </p>
            <p>
              <strong className="text-foreground">University of Southampton Highfield SO17</strong> —
              The university&apos;s sports and leisure facilities on the Highfield
              campus SO17 — generating university facilities film demand from
              gym, sports hall, studio and pool glazing across the campus zone.
            </p>
            <p>
              <strong className="text-foreground">City-centre independent fitness SO14/SO15</strong> —
              The growing independent gym and boutique fitness studio market
              in the Southampton city-centre SO14 and SO15 zones — personal
              training studios, CrossFit boxes and specialist fitness operators
              generating changing room film, studio glass and Building
              Regulations manifestation demand.
            </p>
          </div>
        </div>
      </section>

      {/* B2B / subcontract section */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Subcontract and white-label gym window film — Southampton
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              For Southampton gym fit-out contractors, FM companies, sign
              companies and property management businesses managing window film
              programmes across Hampshire and South England leisure sites,
              WRPX operates as a white-label installation partner. We attend
              under your instructions, follow your site access protocols and
              provide photographic sign-off on completion of each area.
            </p>
            <p>
              RAMS documentation is provided as standard for all Southampton
              gym programmes. For national gym chain operators managing
              Southampton sites within a wider South England window film
              programme, our South Yorkshire base means we can combine
              Southampton with Exeter, Bristol and other nearby South England
              sites in a co-ordinated multi-city mobilisation — the most
              practical arrangement for regional multi-site programmes. At
              approximately 3 hours via the M1 and M3, Southampton is reachable
              within a standard long-day programme from our base.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Southampton gym window film — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="bg-card px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related Southampton and regional window film services</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/window-film/gym-window-film/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film — Overview</p>
              <p className="mt-1 text-xs text-muted">Full gym and leisure window film service</p>
            </Link>
            <Link href="/window-film/gym-window-film-exeter/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Exeter</p>
              <p className="mt-1 text-xs text-muted">Gym and leisure film across Exeter and Devon</p>
            </Link>
            <Link href="/window-film/retail-window-film-southampton/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Southampton</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Southampton and Hampshire</p>
            </Link>
            <Link href="/subcontract-window-film-installation-southampton/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Southampton</p>
              <p className="mt-1 text-xs text-muted">White-label installation for trade partners across Southampton</p>
            </Link>
            <Link href="/window-film/glass-manifestation/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Glass Manifestation</p>
              <p className="mt-1 text-xs text-muted">Building Regulations-compliant manifestation for gym partitions</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Request a Quote</p>
              <p className="mt-1 text-xs text-muted">Get in touch for a Southampton gym enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Southampton gym window film — get a quote
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us your Southampton gym location, the glazing areas and what
              you need the film to do — privacy, solar control, manifestation
              or branding. We&apos;ll confirm a specification and price. Subcontract
              and white-label enquiries welcome. Approximately 3 hours from
              South Yorkshire via the M1 and M3.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Request a Southampton Gym Quote →
              </Link>
              <Link href="/window-film/gym-window-film/" className="btn-secondary">
                Gym Window Film Overview
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
