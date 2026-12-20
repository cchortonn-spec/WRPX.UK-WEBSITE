import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Gym Window Film Peterborough | Frosted, Solar Control & Manifestation for Gyms | WRPX",
  description:
    "Window film installation for gyms and leisure centres across Peterborough and Cambridgeshire — frosted privacy film for changing rooms, one-way mirror film for studio glass, solar-control for glazed gym floors, Building Regulations-compliant glass manifestation and branded decorative vinyl. Peterborough Arena PE2, Queensgate Shopping Centre PE1, Bretton Centre PE3 and all Peterborough PE postcode gyms and leisure centres. Approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M).",
  alternates: {
    canonical: "https://www.wrpx.co.uk/window-film/gym-window-film-peterborough/",
  },
};

const serviceSchema = getServiceSchema(
  "Gym window film Peterborough — frosted, solar control, manifestation and privacy film for Peterborough gyms and leisure centres",
  "Window film installation for gyms, fitness studios and leisure centres across Peterborough and Cambridgeshire. Frosted privacy film for changing rooms and shower areas, one-way mirror film for studio observation panels, solar-control film for glazed cardio floors and fitness studio windows, Building Regulations-compliant glass manifestation for glass partitions and internal doors, branded decorative vinyl for studio glazing. Peterborough Arena PE2, Queensgate Shopping Centre PE1, Bretton Centre PE3 and all Peterborough PE postcode gym and leisure facilities. Approximately 1 hour 40 minutes from our South Yorkshire base via the A1(M)."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Window Film for Gyms", item: "https://www.wrpx.co.uk/window-film/gym-window-film/" },
    { "@type": "ListItem", position: 4, name: "Peterborough", item: "https://www.wrpx.co.uk/window-film/gym-window-film-peterborough/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What window film services do you offer for Peterborough gyms and fitness studios?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Frosted privacy film for changing rooms, shower cubicle glazing and toilet partitions is the most common Peterborough gym application — full-height frosted for complete privacy, or banded frosted with clear glass above to retain natural light. One-way mirror film on studio observation panels and group exercise room glass walls lets instructors and managers see into studios without disturbing class participants. Solar-control film on south and west-facing glazed cardio floors and fitness studio windows reduces solar heat gain and glare — relevant across Peterborough&apos;s newer gym units at the Queensgate Shopping Centre PE1 zone and around the Peterborough Arena PE2 leisure complex. Building Regulations-compliant glass manifestation is required on full-height glazed panels and internal glass doors throughout the facility. Branded decorative film incorporating the gym&apos;s logo or identity on studio glass and reception glazing is common across the city&apos;s independent and chain operators.",
      },
    },
    {
      "@type": "Question",
      name: "Which Peterborough gyms and leisure centres do you cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover gyms, fitness studios, leisure centres and health clubs across all Peterborough and surrounding PE postcodes. The Peterborough Arena on Queensgate PE2 is the city&apos;s principal multi-sport leisure and events complex — a large-format facility generating changing room privacy film, Building Regulations manifestation and solar-control demand. National chain gym operators including PureGym, Anytime Fitness and other chains active across Peterborough city centre PE1 and retail-park locations generate consistent refurbishment and changing room film demand. Independent boutique fitness studios, personal training spaces and CrossFit boxes across the Peterborough PE postcode area generate consistent smaller installation demand. Leisure operators in the Queensgate Shopping Centre PE1 zone and the Bretton Centre PE3 add further city-centre and out-of-town gym film demand.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can you install window film at a Peterborough gym?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "WRPX is based in South Yorkshire, approximately 1 hour 40 minutes from Peterborough via the A1(M) — a direct motorway route south from our base into Cambridgeshire. Survey visits for Peterborough gyms can typically be arranged within 1 to 2 days of enquiry. A typical Peterborough gym changing room installation covering window glazing across the changing area and individual shower cubicle panels takes 3 to 6 hours depending on the glazing area and layout. Smaller boutique fitness studios or personal training spaces can often be completed in a single morning. We co-ordinate scheduling with your operations team to minimise disruption, including early-morning and weekend slots where required.",
      },
    },
    {
      "@type": "Question",
      name: "Is frosted window film suitable for Peterborough gym changing rooms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Commercial-grade frosted architectural film applied to Peterborough gym changing room windows and shower cubicle glazing provides complete privacy, is cleanable with standard gym cleaning products including disinfectant sprays, and is specified with a humidity-resistant adhesive for wet environments. The installation is visually indistinguishable from sandblasted glass. We seal all edges to prevent moisture ingress at the edge band — the critical factor in longevity in changing room and shower environments. Commercial-grade film in a well-maintained Peterborough gym changing room typically delivers 8 to 12 years of service life.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with Peterborough gym fit-out contractors and facilities managers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we work as a subcontract window film installation partner for Peterborough gym fit-out contractors, leisure facilities management companies, FM contractors and sign companies managing gym refit programmes across Peterborough and Cambridgeshire. White-label by default: we attend under your instructions, follow your site access protocols and provide photographic sign-off on completion of each area. We are approximately 1 hour 40 minutes from Peterborough via the A1(M) — one of the more accessible East Midlands cities from our South Yorkshire base — and can cover Peterborough alongside Ipswich, Cambridge, Norwich and other East Anglian and East Midlands sites in a co-ordinated multi-site programme. RAMS documentation available as standard.",
      },
    },
    {
      "@type": "Question",
      name: "Which Peterborough and Cambridgeshire postcodes do you cover for gym window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Peterborough and surrounding PE postcode areas — PE1 (Peterborough city centre: Queensgate Shopping Centre PE1 — the city&apos;s principal covered retail and leisure destination generating chain gym, fitness studio and leisure film demand; city-centre independent gym and fitness studio operators in the PE1 commercial zone; Peterborough Cathedral quarter leisure operators), PE2 (Queensgate and central east: Peterborough Arena PE2 — the city&apos;s principal multi-sport leisure and events complex generating changing room privacy film, Building Regulations manifestation and solar-control demand from fitness, aquatics and sports hall operators), PE3 (Bretton and north-west: Bretton Centre PE3 — out-of-town retail and leisure park generating chain gym and fitness studio demand from operators serving the north-west Peterborough residential corridor; local authority and community leisure provision in the PE3 zone), PE4 (Werrington and north-east: residential and leisure provision in the north-east Peterborough zone generating local independent gym and fitness studio demand), PE6 (outer west: Thorpe Road and outer west corridor commercial and leisure provision). WRPX is based in South Yorkshire, approximately 1 hour 40 minutes from Peterborough via the A1(M).",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function GymWindowFilmPeterboroughPage() {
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
            <span className="text-foreground">Peterborough</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Gym &amp; Leisure Window Film · Peterborough &amp; Cambridgeshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Gym window film — Peterborough
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Window film installation for gyms, fitness studios and leisure
            centres across Peterborough and Cambridgeshire. Frosted privacy film
            for changing rooms, one-way mirror film for studio glass, solar
            control for glazed gym floors, Building Regulations-compliant glass
            manifestation and branded decorative vinyl. Peterborough Arena PE2,
            Queensgate Shopping Centre PE1, Bretton Centre PE3 and all
            Peterborough PE postcode gym and leisure facilities. Approximately
            1 hour 40 minutes from our South Yorkshire base via the A1(M).
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a Peterborough Gym Quote →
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
            Peterborough gym and leisure window film — the market
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Peterborough is one of the fastest-growing cities in the East of
              England — a commercial hub in Cambridgeshire with a population
              approaching 220,000, a city-centre regeneration programme and a
              gym and leisure market spanning national chain operators, local
              authority leisure centres and an expanding independent fitness
              sector across its residential zones and surrounding PE postcode
              area.
            </p>
            <p>
              Peterborough Arena on Queensgate PE2 is the city&apos;s principal
              multi-sport leisure and events complex — a large-format facility
              generating changing room privacy film, Building Regulations-compliant
              manifestation and solar-control demand from fitness, aquatics and
              sports hall operators. National chain gym operators are active
              across Peterborough city centre PE1 and surrounding retail parks,
              creating consistent refurbishment and changing room film demand.
              The Bretton Centre PE3 adds out-of-town leisure provision to the
              north-west of the city.
            </p>
            <p>
              WRPX is based in South Yorkshire, approximately 1 hour 40 minutes
              from Peterborough via the A1(M) — one of the most direct A1(M)
              routes from our base into the East of England. We can survey
              Peterborough gym sites quickly and cover Peterborough alongside
              Ipswich, Cambridge, Norwich and other East Anglian and East
              Midlands sites in a co-ordinated multi-site programme.
            </p>
          </div>
        </div>
      </section>

      {/* Film types grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Gym window film applications in Peterborough
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted privacy film — changing rooms
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Full-height or banded frosted film for changing room windows,
                shower cubicle glazing and toilet partition glass across
                Peterborough gyms. Humidity-resistant adhesive for wet-environment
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
                yoga studios and boutique fitness class areas across Peterborough.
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
                applicable across Peterborough city-centre and retail-park gym
                units with glazed frontages.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Building Regulations manifestation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Building Regulations-compliant manifestation strips at 850mm
                and 1500mm height for full-height glazed panels and internal
                glass doors throughout Peterborough gym and leisure facilities —
                frosted bands, etched-effect, dot pattern or branded options.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Branded decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Cut logo, motivational text, pattern or frosted film
                incorporating Peterborough gym branding on studio glass,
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
                Specialist film specification for Peterborough leisure centre
                poolside glazing and wet-side changing environments —
                humidity-appropriate adhesive, edge sealing and film grade
                selected for chlorine-adjacent installations at Peterborough
                Arena PE2 and local authority leisure facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Peterborough gym zones */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Peterborough gym and leisure zones we cover
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">Peterborough Arena PE2</strong> —
              The city&apos;s principal multi-sport leisure and events complex
              in the Queensgate PE2 area — generating changing room privacy film,
              Building Regulations-compliant manifestation, poolside glazing
              film and solar-control demand from the facility&apos;s fitness,
              aquatics, sports hall and leisure provision.
            </p>
            <p>
              <strong className="text-foreground">Queensgate Shopping Centre PE1</strong> —
              Peterborough&apos;s principal covered retail and leisure destination
              in the city-centre PE1 zone — generating chain gym and fitness
              studio demand from operators in the retail and leisure complex
              and surrounding city-centre commercial area.
            </p>
            <p>
              <strong className="text-foreground">Bretton Centre PE3</strong> —
              The out-of-town retail and leisure park to the north-west of
              Peterborough — generating chain gym and fitness studio demand
              from national operators serving the Bretton and north-west
              Peterborough residential corridor.
            </p>
            <p>
              <strong className="text-foreground">City-centre independent fitness PE1</strong> —
              The growing independent gym and boutique fitness studio market
              in the Peterborough city-centre PE1 zone — personal training
              studios, CrossFit boxes and specialist fitness operators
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
            Subcontract and white-label gym window film — Peterborough
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              For Peterborough gym fit-out contractors, FM companies, sign
              companies and property management businesses managing window film
              programmes across Cambridgeshire and East Anglian leisure sites,
              WRPX operates as a white-label installation partner. We attend
              under your instructions, follow your site access protocols and
              provide photographic sign-off on completion of each area.
            </p>
            <p>
              RAMS documentation is provided as standard for all Peterborough
              gym programmes. For national gym chain operators managing
              Peterborough sites within a wider East Anglian or East Midlands
              window film programme, our South Yorkshire base means we can cover
              Peterborough alongside Ipswich, Cambridge, Norwich and other
              nearby sites in a co-ordinated multi-city mobilisation — the most
              practical arrangement for regional multi-site programmes. At
              approximately 1 hour 40 minutes via the A1(M), Peterborough is
              one of the most accessible cities from our base.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Peterborough gym window film — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="bg-card px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related Peterborough and regional window film services</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/window-film/gym-window-film/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film — Overview</p>
              <p className="mt-1 text-xs text-muted">Full gym and leisure window film service</p>
            </Link>
            <Link href="/window-film/gym-window-film-ipswich/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Ipswich</p>
              <p className="mt-1 text-xs text-muted">Gym and leisure film across Ipswich and Suffolk</p>
            </Link>
            <Link href="/window-film/retail-window-film-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Peterborough and Cambridgeshire</p>
            </Link>
            <Link href="/subcontract-window-film-installation-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">White-label installation for trade partners across Peterborough</p>
            </Link>
            <Link href="/window-film/glass-manifestation/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Glass Manifestation</p>
              <p className="mt-1 text-xs text-muted">Building Regulations-compliant manifestation for gym partitions and doors</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Request a Quote</p>
              <p className="mt-1 text-xs text-muted">Get in touch for a Peterborough gym enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Peterborough gym window film — get a quote
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us your Peterborough gym location, the glazing areas and what
              you need the film to do — privacy, solar control, manifestation or
              branding. We&apos;ll confirm a specification and price. Subcontract
              and white-label enquiries welcome. Approximately 1 hour 40 minutes
              from South Yorkshire via the A1(M).
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Request a Peterborough Gym Quote →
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
