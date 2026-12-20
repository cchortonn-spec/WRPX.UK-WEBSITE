import type { Metadata } from "next";
import Link from "next/link";
import { getServiceSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Gym Window Film Cambridge | Frosted, Solar Control & Manifestation for Gyms | WRPX",
  description:
    "Window film installation for gyms and leisure centres across Cambridge and Cambridgeshire — frosted privacy film for changing rooms, one-way mirror film for studio glass, solar-control for glazed gym floors, Building Regulations-compliant glass manifestation and branded decorative vinyl. Cambridge Leisure Centre CB1, Kelsey Kerridge Sports Centre CB2, Jesus Green Lido and all Cambridge CB postcode gyms and leisure centres. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/window-film/gym-window-film-cambridge/",
  },
};

const serviceSchema = getServiceSchema(
  "Gym window film Cambridge — frosted, solar control, manifestation and privacy film for Cambridge gyms and leisure centres",
  "Window film installation for gyms, fitness studios and leisure centres across Cambridge and Cambridgeshire. Frosted privacy film for changing rooms and shower areas, one-way mirror film for studio observation panels, solar-control film for glazed cardio floors and fitness studio windows, Building Regulations-compliant glass manifestation for glass partitions and internal doors, branded decorative vinyl for studio glazing. Cambridge Leisure Centre CB1, Kelsey Kerridge Sports Centre CB2, Jesus Green Lido and all Cambridge CB postcode gym and leisure facilities. Approximately 1 hour 45 minutes from our South Yorkshire base via the A1(M) and A14."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Window Film", item: "https://www.wrpx.co.uk/window-film/" },
    { "@type": "ListItem", position: 3, name: "Window Film for Gyms", item: "https://www.wrpx.co.uk/window-film/gym-window-film/" },
    { "@type": "ListItem", position: 4, name: "Cambridge", item: "https://www.wrpx.co.uk/window-film/gym-window-film-cambridge/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What window film services do you offer for Cambridge gyms and fitness studios?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Frosted privacy film for changing rooms, shower cubicle glazing and toilet partitions is the most common Cambridge gym application — full-height frosted for complete privacy, or banded frosted with clear glass above to retain natural light. One-way mirror film on studio observation panels and group exercise room glass walls lets instructors and managers see into studios without disturbing class participants. Solar-control film on south and west-facing glazed cardio floors and fitness studio windows reduces solar heat gain and glare — relevant across Cambridge city-centre gym units and the newer leisure facilities around the Grand Arcade CB2 and Grafton Centre CB1 zones. Building Regulations-compliant glass manifestation is required on full-height glazed panels and internal glass doors throughout the facility. Branded decorative film incorporating the gym&apos;s logo or identity on studio glass and reception glazing is common across Cambridge&apos;s independent and chain operators.",
      },
    },
    {
      "@type": "Question",
      name: "Which Cambridge gyms and leisure centres do you cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover gyms, fitness studios, leisure centres and health clubs across all Cambridge and surrounding CB postcodes. Cambridge Leisure Centre on Clifton Way CB1 is a principal council-managed leisure facility in the city — generating changing room privacy film, Building Regulations-compliant manifestation and solar-control demand from fitness, aquatics and sports hall operators. Kelsey Kerridge Sports Centre on Gonville Place CB2 is a long-established city-centre sports complex generating consistent window film demand from its fitness and court facilities. National chain gym operators including PureGym, Anytime Fitness and other chains active across Cambridge city centre CB1-CB2 and the Grafton Centre CB1 zone generate consistent refurbishment and changing room film demand. Independent boutique fitness studios, personal training spaces and university sports facilities across the Cambridge CB postcode area generate consistent smaller installation demand.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can you install window film at a Cambridge gym?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14 — a direct route from our base into Cambridgeshire. Survey visits for Cambridge gyms can typically be arranged within 1 to 2 days of enquiry. A typical Cambridge gym changing room installation covering window glazing across the changing area and individual shower cubicle panels takes 3 to 6 hours depending on the glazing area and layout. Smaller boutique fitness studios or personal training spaces can often be completed in a single morning. We co-ordinate scheduling with your operations team to minimise disruption, including early-morning and weekend slots where required.",
      },
    },
    {
      "@type": "Question",
      name: "Is frosted window film suitable for Cambridge gym changing rooms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Commercial-grade frosted architectural film applied to Cambridge gym changing room windows and shower cubicle glazing provides complete privacy, is cleanable with standard gym cleaning products including disinfectant sprays, and is specified with a humidity-resistant adhesive for wet environments. The installation is visually indistinguishable from sandblasted glass. We seal all edges to prevent moisture ingress at the edge band — the critical factor in longevity in changing room and shower environments. Commercial-grade film in a well-maintained Cambridge gym changing room typically delivers 8 to 12 years of service life.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with Cambridge gym fit-out contractors and facilities managers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we work as a subcontract window film installation partner for Cambridge gym fit-out contractors, leisure facilities management companies, FM contractors and sign companies managing gym refit programmes across Cambridge and Cambridgeshire. White-label by default: we attend under your instructions, follow your site access protocols and provide photographic sign-off on completion of each area. We are approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14 — an accessible East of England city from our South Yorkshire base — and can cover Cambridge alongside Peterborough, Ipswich, Norwich and other East Anglian sites in a co-ordinated multi-site programme. RAMS documentation available as standard.",
      },
    },
    {
      "@type": "Question",
      name: "Which Cambridge and Cambridgeshire postcodes do you cover for gym window film?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We cover all Cambridge and surrounding CB postcode areas — CB1 (Cambridge east and station quarter: Cambridge Leisure Centre CB1 on Clifton Way — the city&apos;s principal council-run leisure centre generating changing room privacy film, Building Regulations manifestation and solar-control demand; Cambridge railway station quarter CB1 — a rapidly developing commercial and leisure zone with new gym and fitness studio operators; Grafton Centre CB1 and surrounding retail and leisure zone generating chain gym demand), CB2 (Cambridge city centre: Kelsey Kerridge Sports Centre CB2 on Gonville Place — a long-established city-centre sports complex; Grand Arcade CB2 — the city&apos;s principal covered retail and leisure destination generating chain gym and fitness demand; city-centre independent fitness studios in the CB2 commercial zone), CB3 (Newnham and west: residential and university-adjacent leisure provision in the west Cambridge zone generating local independent gym demand), CB4 (Chesterton and north: Cambridge Science Park CB4 and surrounding north Cambridge commercial zone generating corporate wellness and gym fit-out demand; residential leisure provision in the Chesterton CB4 zone), CB25 (outer east: rural Cambridgeshire and outer east corridor generating community leisure demand). WRPX is based in South Yorkshire, approximately 1 hour 45 minutes from Cambridge via the A1(M) and A14.",
      },
    },
  ],
};

const faqItems = faqSchema.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

export default function GymWindowFilmCambridgePage() {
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
            <span className="text-foreground">Cambridge</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            Gym &amp; Leisure Window Film · Cambridge &amp; Cambridgeshire
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Gym window film — Cambridge
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Window film installation for gyms, fitness studios and leisure
            centres across Cambridge and Cambridgeshire. Frosted privacy film
            for changing rooms, one-way mirror film for studio glass, solar
            control for glazed gym floors, Building Regulations-compliant glass
            manifestation and branded decorative vinyl. Cambridge Leisure Centre
            CB1, Kelsey Kerridge Sports Centre CB2 and all Cambridge CB postcode
            gym and leisure facilities. Approximately 1 hour 45 minutes from our
            South Yorkshire base via the A1(M) and A14.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a Cambridge Gym Quote →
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
            Cambridge gym and leisure window film — the market
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Cambridge is one of the UK&apos;s most distinctive cities — a
              globally recognised university city of around 130,000 residents,
              swelled by a university population of over 24,000 students at the
              University of Cambridge alone and a further 12,000 at Anglia Ruskin
              University Cambridge CB1. The city combines a dense concentration of
              independent gym operators, boutique fitness studios and university
              sports facilities with an expanding commercial sector and a retail
              and leisure core centred on the Grand Arcade CB2 and Grafton Centre
              CB1.
            </p>
            <p>
              Cambridge Leisure Centre on Clifton Way CB1 is the city&apos;s
              principal council-managed leisure facility — a large-format
              sports and fitness complex generating changing room privacy film,
              Building Regulations-compliant manifestation and solar-control
              demand. Kelsey Kerridge Sports Centre on Gonville Place CB2 is a
              long-established city-centre multi-sport facility adjacent to the
              Kelsey Kerridge car park and Parker&apos;s Piece — generating
              consistent gym and changing room window film demand. The city
              also has a strong independent fitness sector: boutique studios,
              CrossFit boxes and personal training facilities spread across
              the CB1 to CB4 postcode zones.
            </p>
            <p>
              WRPX is based in South Yorkshire, approximately 1 hour 45 minutes
              from Cambridge via the A1(M) and A14 — a well-established route
              from our base into Cambridgeshire. We can survey Cambridge gym
              sites efficiently and cover Cambridge alongside Peterborough,
              Ipswich, Norwich and other East Anglian sites in a co-ordinated
              multi-site programme.
            </p>
          </div>
        </div>
      </section>

      {/* Film types grid */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            Gym window film applications in Cambridge
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Frosted privacy film — changing rooms
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Full-height or banded frosted film for changing room windows,
                shower cubicle glazing and toilet partition glass across
                Cambridge gyms. Humidity-resistant adhesive for wet-environment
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
                yoga studios and boutique fitness class areas across Cambridge.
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
                applicable across Cambridge city-centre and commercial-zone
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
                glass doors throughout Cambridge gym and leisure facilities —
                frosted bands, etched-effect, dot pattern or branded options.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">
                Branded decorative film
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Cut logo, motivational text, pattern or frosted film
                incorporating Cambridge gym branding on studio glass,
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
                Specialist film specification for Cambridge leisure centre
                poolside glazing and wet-side changing environments —
                humidity-appropriate adhesive, edge sealing and film grade
                selected for chlorine-adjacent installations at Cambridge
                Leisure Centre CB1 and community pool facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cambridge gym zones */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge gym and leisure zones we cover
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">Cambridge Leisure Centre CB1</strong> —
              The city&apos;s principal council-managed leisure facility on
              Clifton Way CB1 — generating changing room privacy film,
              Building Regulations-compliant manifestation, poolside glazing
              film and solar-control demand from the facility&apos;s fitness,
              aquatics, sports hall and leisure provision in the east Cambridge
              station quarter zone.
            </p>
            <p>
              <strong className="text-foreground">Kelsey Kerridge Sports Centre CB2</strong> —
              A long-established city-centre multi-sport facility on Gonville
              Place CB2, adjacent to Parker&apos;s Piece — generating consistent
              gym and changing room window film demand from its fitness suites
              and court facilities in the heart of the city.
            </p>
            <p>
              <strong className="text-foreground">Grand Arcade and city centre CB2</strong> —
              Cambridge&apos;s principal covered retail and leisure destination
              generating chain gym and fitness studio demand from operators in
              the CB2 commercial zone and surrounding city-centre streets.
            </p>
            <p>
              <strong className="text-foreground">Grafton Centre and station quarter CB1</strong> —
              The Grafton Centre CB1 and Cambridge station quarter — a rapidly
              developing commercial and leisure zone with new gym and fitness
              studio operators generating changing room film and Building
              Regulations manifestation demand.
            </p>
            <p>
              <strong className="text-foreground">Cambridge Science Park CB4</strong> —
              The Science Park and surrounding north Cambridge commercial
              zone — generating corporate wellness facility, on-site gym
              and fitness studio demand from the technology and research
              sector employers across the CB4 zone.
            </p>
          </div>
        </div>
      </section>

      {/* B2B / subcontract section */}
      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Subcontract and white-label gym window film — Cambridge
          </h2>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              For Cambridge gym fit-out contractors, FM companies, sign
              companies and property management businesses managing window film
              programmes across Cambridgeshire and East Anglian leisure sites,
              WRPX operates as a white-label installation partner. We attend
              under your instructions, follow your site access protocols and
              provide photographic sign-off on completion of each area.
            </p>
            <p>
              RAMS documentation is provided as standard for all Cambridge
              gym programmes. For national gym chain operators managing
              Cambridge sites within a wider East Anglian or East Midlands
              window film programme, our South Yorkshire base means we can cover
              Cambridge alongside Peterborough, Ipswich, Norwich and other
              nearby sites in a co-ordinated multi-city mobilisation — the most
              practical arrangement for regional multi-site programmes. At
              approximately 1 hour 45 minutes via the A1(M) and A14, Cambridge
              is an accessible destination from our base.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Cambridge gym window film — common questions
          </h2>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related links */}
      <section className="bg-card px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 text-lg font-semibold text-foreground">Related Cambridge and regional window film services</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/window-film/gym-window-film/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film — Overview</p>
              <p className="mt-1 text-xs text-muted">Full gym and leisure window film service</p>
            </Link>
            <Link href="/window-film/gym-window-film-peterborough/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Gym Window Film Peterborough</p>
              <p className="mt-1 text-xs text-muted">Gym and leisure film across Peterborough and Cambridgeshire</p>
            </Link>
            <Link href="/window-film/retail-window-film-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Retail Window Film Cambridge</p>
              <p className="mt-1 text-xs text-muted">Retail window film across Cambridge and Cambridgeshire</p>
            </Link>
            <Link href="/subcontract-window-film-installation-cambridge/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Subcontract Window Film Cambridge</p>
              <p className="mt-1 text-xs text-muted">White-label installation for trade partners across Cambridge</p>
            </Link>
            <Link href="/window-film/glass-manifestation/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Glass Manifestation</p>
              <p className="mt-1 text-xs text-muted">Building Regulations-compliant manifestation for gym partitions and doors</p>
            </Link>
            <Link href="/contact/" className="card-float p-4 hover:border-accent/40 transition-colors">
              <p className="font-medium text-foreground text-sm">Request a Quote</p>
              <p className="mt-1 text-xs text-muted">Get in touch for a Cambridge gym enquiry</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Cambridge gym window film — get a quote
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Tell us your Cambridge gym location, the glazing areas and what
              you need the film to do — privacy, solar control, manifestation or
              branding. We&apos;ll confirm a specification and price. Subcontract
              and white-label enquiries welcome. Approximately 1 hour 45 minutes
              from South Yorkshire via the A1(M) and A14.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact/" className="btn-primary">
                Request a Cambridge Gym Quote →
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
