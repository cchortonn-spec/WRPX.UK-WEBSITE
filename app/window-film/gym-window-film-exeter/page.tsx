import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Gym Window Film Exeter | Frosted, Solar Control & Manifestation for Gyms | WRPX",
  description:
    "Window film installation for gyms and leisure centres across Exeter and Devon — frosted privacy film for changing rooms, one-way mirror film for studio glass, solar-control for glazed gym floors, Building Regulations-compliant glass manifestation and branded decorative vinyl. St Sidwell&apos;s Point EX4, Exeter Arena EX2, University of Exeter Sports Park EX4 and all Exeter EX postcode gyms and leisure centres. Approximately 3 hours 30 minutes from our South Yorkshire base via the M1 and M5.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/window-film/gym-window-film-exeter/",
  },
};

const serviceSchema = getServiceSchema(
  "Gym window film Exeter — frosted, solar control, manifestation and privacy film for Exeter gyms and leisure centres",
  "Window film installation for gyms, fitness studios and leisure centres across Exeter and Devon. Frosted privacy film for changing rooms and shower areas, one-way mirror film for studio observation panels, solar-control film for glazed cardio floors and fitness studio windows, Building Regulations-compliant glass manifestation for glass partitions and internal doors, branded decorative vinyl for studio glazing. St Sidwell's Point EX4, Exeter Arena EX2, University of Exeter Sports Park EX4 and all Exeter EX postcode gym and leisure facilities. Approximately 3 hours 30 minutes from our South Yorkshire base via the M1 and M5."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Window Film for Gyms", item: "https://www.wrpx.co.uk/window-film/gym-window-film/" },
    { "@type": "ListItem", position: 4, name: "Exeter", item: "https://www.wrpx.co.uk/window-film/gym-window-film-exeter/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What window film services do you offer for Exeter gyms and fitness studios?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Frosted privacy film for changing rooms, shower cubicle glazing and toilet partitions is the most common Exeter gym application — full-height frosted for complete privacy, or banded frosted with clear glass above to retain natural light. One-way mirror film on studio observation panels and group exercise room glass walls lets instructors and managers see into studios without disturbing class participants. Solar-control film on south and west-facing glazed cardio floors and fitness studio windows reduces solar heat gain and glare — particularly relevant in Exeter given the city&apos;s south-westerly position and higher annual sun hours compared with many UK cities. Building Regulations-compliant glass manifestation is required on full-height glazed panels and internal glass doors throughout the facility. Branded decorative film incorporating the gym&apos;s logo or identity on studio glass and reception glazing is common across the city&apos;s independent and chain operators.",
      },
    },
    {
      "@type": "Question",
      name: "Which Exeter gyms and leisure centres do you cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover gyms, fitness studios, leisure centres and health clubs across all Exeter and surrounding EX postcodes. St Sidwell&apos;s Point EX4 — Exeter&apos;s major new leisure complex opened in 2021 with a 25-metre pool, dry side gym, fitness studios and group exercise rooms — is the city&apos;s principal council-run leisure facility generating changing room privacy film, Building Regulations manifestation and studio glass film demand. Exeter Arena EX2 is the city&apos;s established sports complex, covering athletics, fitness and multi-sport provision. The University of Exeter Sports Park on the Streatham campus EX4 generates consistent gym and sports hall film demand from university facilities teams. National chain gym operators active across Exeter city centre EX1/EX4 and surrounding retail parks generate consistent refurbishment and changing room film demand across the EX postcode area.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can you install window film at an Exeter gym?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "WRPX is based in South Yorkshire, approximately 3 hours 30 minutes from Exeter via the M1 south and M5 south to junction 29 — a direct motorway route into Devon. For Exeter gym programmes, we typically plan multi-day visits to maximise productivity and minimise travel cost per installation. Survey visits for Exeter gyms can be arranged within a few days of enquiry, with installation programmes confirmed once the scope is agreed. A typical Exeter gym changing room installation covering window glazing across the changing area and individual shower cubicle panels takes 3 to 6 hours depending on the glazing area and layout. We co-ordinate scheduling with your operations team to minimise disruption, including early-morning and weekend slots where required.",
      },
    },
    {
      "@type": "Question",
      name: "Is frosted window film suitable for Exeter gym changing rooms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Commercial-grade frosted architectural film applied to Exeter gym changing room windows and shower cubicle glazing provides complete privacy, is cleanable with standard gym cleaning products including disinfectant sprays, and is specified with a humidity-resistant adhesive for wet environments. The installation is visually indistinguishable from sandblasted glass. We seal all edges to prevent moisture ingress at the edge band — the critical factor in longevity in changing room and shower environments. Commercial-grade film in a well-maintained Exeter gym changing room typically delivers 8 to 12 years of service life.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with Exeter gym fit-out contractors and facilities managers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we work as a subcontract window film installation partner for Exeter gym fit-out contractors, leisure facilities management companies, FM contractors and sign companies managing gym refit programmes across Exeter and Devon. White-label by default: we attend under your instructions, follow your site access protocols and provide photographic sign-off on completion of each area. RAMS documentation available as standard. Exeter can be combined with Bristol, Southampton and other South West and South England sites in a co-ordinated multi-site programme, making the journey from our South Yorkshire base commercially practical for larger regional programmes.",
      },
    },
    {
      "@type": "Question",
      name: "Which Exeter and Devon postcodes do you cover for gym window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Exeter and surrounding EX postcode areas — EX1 (Exeter city centre and Sidwell Street corridor: national chain gym and boutique fitness studio operators in the city-centre EX1 zone; Princesshay EX1 leisure operators), EX2 (Marsh Barton and Sowton: Exeter Arena EX2 — the city&apos;s established multi-sport complex; commercial and retail park gym operators in the Marsh Barton trading estate EX2 and Sowton EX2 commercial zones), EX4 (University and Cathedral quarter: St Sidwell&apos;s Point EX4 — the city&apos;s principal new leisure complex with pools, dry side gym and fitness studios; University of Exeter Sports Park EX4; city-centre independent gym and boutique fitness operators), EX5 (outer east: local authority and community leisure provision in the outer EX5 zone), EX6 to EX8 (wider Devon: Newton Abbot TQ, Exmouth EX8 and surrounding Devon leisure provision within day reach of an Exeter programme). WRPX is based in South Yorkshire, approximately 3 hours 30 minutes from Exeter via the M1 and M5.",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function GymWindowFilmExeterPage() {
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
            <span className="text-foreground">Exeter</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Gym &amp; Leisure Window Film · Exeter &amp; Devon
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Gym window film — Exeter
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Window film installation for gyms, fitness studios and leisure
            centres across Exeter and Devon. Frosted privacy film for changing
            rooms, one-way mirror film for studio glass, solar control for
            glazed gym floors, Building Regulations-compliant glass manifestation
            and branded decorative vinyl. St Sidwell&apos;s Point EX4, Exeter
            Arena EX2, University of Exeter Sports Park EX4 and all Exeter EX
            postcode gym and leisure facilities. Approximately 3 hours 30
            minutes from our South Yorkshire base via the M1 and M5.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request an Exeter Gym Quote →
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
            Exeter gym and leisure window film — the market
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Exeter is the principal city of Devon and the South West&apos;s
              regional commercial hub — a university city with a population
              approaching 140,000 and a significant gym and leisure market
              spanning major council-run facilities, national chain operators,
              university sports provision and an expanding independent fitness
              sector across its city-centre and surrounding EX postcode zones.
            </p>
            <p>
              St Sidwell&apos;s Point EX4 — Exeter&apos;s major new leisure complex
              opened in 2021 — is the city&apos;s flagship council-run facility,
              combining a 25-metre competition pool, learner pool, dry side
              gym, fitness studios and group exercise rooms in a single
              purpose-built building at the heart of the EX4 city zone.
              Exeter Arena EX2 is the city&apos;s established multi-sport complex,
              with the University of Exeter Sports Park on the Streatham campus
              EX4 providing major university-scale sports and gym facilities.
              National chain gym operators are active across the city centre
              and surrounding retail parks, generating consistent refurbishment
              and changing room film demand.
            </p>
            <p>
              Exeter&apos;s south-westerly position means higher annual sun hours
              than many UK cities — making solar-control film on south and
              west-facing glazed gym frontages and cardio floors particularly
              cost-effective for Exeter leisure operators. WRPX is based in
              South Yorkshire, approximately 3 hours 30 minutes from Exeter
              via the M1 and M5 south to junction 29. We programme Exeter
              visits alongside Bristol, Southampton and other South West and
              South England sites in co-ordinated multi-city programmes.
            </p>
          </div>
        </div>
      </section>

      {/* Film types grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Gym window film applications in Exeter
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted privacy film — changing rooms
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Full-height or banded frosted film for changing room windows,
                shower cubicle glazing and toilet partition glass across
                Exeter gyms. Humidity-resistant adhesive for wet-environment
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
                yoga studios and boutique fitness class areas across Exeter.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Solar control film — gym floors
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Reduces solar heat gain by 40 to 79% on south and west-facing
                glazed cardio floors and fitness studio windows. Exeter&apos;s
                higher sun hours make solar control particularly cost-effective
                for glazed gym frontages and fitness floor glazing across
                the city&apos;s EX postcode gym facilities.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Building Regulations manifestation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Building Regulations-compliant manifestation strips at 850mm
                and 1500mm height for full-height glazed panels and internal
                glass doors throughout Exeter gym and leisure facilities —
                frosted bands, etched-effect, dot pattern or branded options.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Branded decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Cut logo, motivational text, pattern or frosted film
                incorporating Exeter gym branding on studio glass, reception
                glazing and partition panels — combining identity and privacy
                in a single installation across the city&apos;s independent
                and chain operators.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Poolside and wet-area film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Specialist film specification for Exeter leisure centre
                poolside glazing and wet-side changing environments —
                humidity-appropriate adhesive, edge sealing and film grade
                selected for chlorine-adjacent installations at St Sidwell&apos;s
                Point EX4 and other Exeter aquatic and leisure facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Exeter gym zones */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Exeter gym and leisure zones we cover
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">St Sidwell&apos;s Point EX4</strong> —
              Exeter&apos;s principal new leisure complex in the EX4 city zone —
              generating changing room privacy film, Building Regulations-compliant
              manifestation, poolside glazing film and solar-control demand from
              the facility&apos;s fitness, aquatics and group exercise provision.
            </p>
            <p>
              <strong className="text-foreground">Exeter Arena EX2</strong> —
              The established multi-sport complex to the south-west of the city
              centre — generating gym and fitness film demand from athletics,
              fitness suite and multi-sport operators in the EX2 Marsh Barton
              commercial zone.
            </p>
            <p>
              <strong className="text-foreground">University of Exeter Sports Park EX4</strong> —
              The University of Exeter&apos;s principal sports and fitness facilities
              on the Streatham campus — generating university facilities film
              demand from gym, sports hall, studio and pool glazing across
              the campus EX4 zone.
            </p>
            <p>
              <strong className="text-foreground">City-centre independent fitness EX1/EX4</strong> —
              The growing independent gym and boutique fitness studio market
              in the Exeter city-centre EX1 and EX4 zones — personal training
              studios, CrossFit boxes, yoga studios and specialist fitness
              operators generating changing room film, studio glass and
              Building Regulations manifestation demand.
            </p>
          </div>
        </div>
      </section>

      {/* B2B / subcontract section */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Subcontract and white-label gym window film — Exeter
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              For Exeter gym fit-out contractors, FM companies, sign companies
              and property management businesses managing window film programmes
              across Devon and South West leisure sites, WRPX operates as a
              white-label installation partner. We attend under your instructions,
              follow your site access protocols and provide photographic sign-off
              on completion of each area.
            </p>
            <p>
              RAMS documentation is provided as standard for all Exeter gym
              programmes. For national gym chain operators managing Exeter sites
              within a wider South West or South England window film programme,
              our South Yorkshire base means we can combine Exeter with Bristol,
              Southampton and other nearby South West sites in a co-ordinated
              multi-city mobilisation — the most practical arrangement for
              regional multi-site programmes. Exeter is accessible via the M1
              and M5 in approximately 3 hours 30 minutes from our base.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Exeter gym window film — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="bg-card px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related Exeter and regional window film services</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/window-film/gym-window-film/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film — Overview</p>
              <p className="mt-1 text-xs text-muted">Full gym and leisure window film service</p>
            </Link>
            <Link href="/window-film/gym-window-film-bristol/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Bristol</p>
              <p className="mt-1 text-xs text-muted">Gym and leisure film across Bristol and the South West</p>
            </Link>
            <Link href="/window-film/retail-window-film-exeter/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Exeter</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Exeter and Devon</p>
            </Link>
            <Link href="/subcontract-window-film-installation-exeter/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Exeter</p>
              <p className="mt-1 text-xs text-muted">White-label installation for trade partners across Exeter</p>
            </Link>
            <Link href="/window-film/glass-manifestation/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Glass Manifestation</p>
              <p className="mt-1 text-xs text-muted">Building Regulations-compliant manifestation for gym partitions</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Request a Quote</p>
              <p className="mt-1 text-xs text-muted">Get in touch for an Exeter gym enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Exeter gym window film — get a quote
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us your Exeter gym location, the glazing areas and what you
              need the film to do — privacy, solar control, manifestation or
              branding. We&apos;ll confirm a specification and price. Subcontract
              and white-label enquiries welcome. Approximately 3 hours 30
              minutes from South Yorkshire via the M1 and M5.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Request an Exeter Gym Quote →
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
