import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photosByName } from "@/lib/portfolio";
import { getServiceSchema } from "@/lib/schema";
import { ProjectPhotos } from "@/components/ProjectPhotos";

const londonBarPhotos = photosByName(
  "bar-wrap-london-01",
  "bar-wrap-london-03",
  "bar-wrap-london-06",
);

const hollingwoodPhoto = photosByName("hollingwood-pub-washroom-wrap-06")[0];

export const metadata: Metadata = {
  title: "Pub, Bar & Restaurant Vinyl Wrapping | Counters & Washrooms | WRPX",
  description:
    "Vinyl wrapping for pubs, bars and restaurants across Yorkshire and the East Midlands — bar fronts, service counters, booth panels and washroom joinery. Phased out-of-hours installation.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/architectural-wrap-restaurants/",
  },
};

const serviceSchema = getServiceSchema(
  "Pub, bar and restaurant interior vinyl wrapping",
  "Architectural vinyl wrapping for pubs, bars and restaurants: bar fronts, counters, booth panels and washroom vanity joinery across Yorkshire and the East Midlands. Work phased in agreed access windows around service."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Architectural Vinyl Film", item: "https://www.wrpx.co.uk/architectural-vinyl-film/" },
    { "@type": "ListItem", position: 3, name: "Restaurant Interior Vinyl Wrapping", item: "https://www.wrpx.co.uk/architectural-wrap-restaurants/" },
  ],
};

const buyerQuestions = [
  {
    q: "Can you install while we are still trading?",
    a: "Often yes, in phases — overnight, early morning or closed days — but scope matters. A single bar front may fit one quiet window; full-room programmes are split across several. We agree dates with you and flag any area that needs a brief service pause for prep or safety.",
  },
  {
    q: "Washrooms, steam and cleaning chemicals",
    a: "Customer washroom vanity panels and fronts are common wrap targets when substrates are stable. We specify film and edge detail for your cleaning regime. Film is not a substitute for commercial kitchen-spec surfaces in direct food-prep or high-heat zones — those are assessed separately.",
  },
  {
    q: "High-contact bar edges and grabs",
    a: "Bar tops and front edges take constant contact. We advise on durable films and edge finishing; aggressive cleaners and metal scourers shorten life on any finish. Maintenance expectations are part of survey notes.",
  },
  {
    q: "Finish samples for brand rollouts",
    a: "Signed physical samples are the reference for pub group refreshes. Batch variation between film runs is possible — we order to keep sites aligned and discuss changes before install.",
  },
  {
    q: "Wrap versus rebuild for a tired bar",
    a: "Wrapping suits sound carcasses with flat or panelled faces. Rotted timber, loose laminate or failing fixings needs repair or replacement first. We separate wrap-ready areas from strip-out scope at survey.",
  },
];

const faqItems = [
  {
    q: "What pub and restaurant surfaces can be vinyl wrapped?",
    a: "Bar fronts and tops (where suitable), service counter fascias, back-bar panels, booth dividers, banquette panel faces, host desks and flat feature walls. Washroom vanity tops and panel faces — see our Hollingwood pub washroom project with Box Construction.",
  },
  {
    q: "Will the film cope with kitchen pass-through areas?",
    a: "Front-of-house pass-through fascias can be wrapped with cleaning-compatible film. Areas with sustained heat, steam or grease need location-specific assessment — film does not replace kitchen-grade surfaces on food-prep zones.",
  },
  {
    q: "How long does hospitality vinyl wrapping last?",
    a: "Bar and counter fronts often last several years with appropriate care; busy edges may need attention sooner. We specify film by location at survey.",
  },
  {
    q: "Can you match a brand colour or fit-out spec?",
    a: "We work from physical samples across commercial ranges and advise against RAL references. Sign-off on a retained sample before install is standard on brand-sensitive work.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function ArchitecturalWrapRestaurantsPage() {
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

      <section className="border-b border-border bg-card px-4 py-3">
        <div className="container mx-auto max-w-4xl">
          <nav className="text-sm text-muted">
            <Link href="/" className="text-accent hover:underline">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/architectural-vinyl-film/" className="text-accent hover:underline">Architectural Vinyl Film</Link>
            <span className="mx-2">›</span>
            <span className="text-foreground">Pub, bar &amp; restaurant wrapping</span>
          </nav>
        </div>
      </section>

      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Pub, bar &amp; restaurant wrapping — counters, bar fronts &amp; washrooms
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Pubs, bars and restaurants wear surfaces hard — bar fronts, service counters and customer washrooms show damage long before structure fails. Architectural film refreshes those fixed elements in access windows you agree, without assuming you can close for a full refit.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a hospitality survey →
            </Link>
            <Link href="/projects/hollingwood-pub-washroom-wrap/" className="btn-secondary">
              Pub washroom project
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            What we wrap in pubs, bars and restaurants
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Bar fronts and bar tops</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                The visual centre of the room. Panelled fronts and suitable bar tops can be re-skinned in woodgrain, solid colour or stone-effect film when the substrate is sound.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Service counters and pass-throughs</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Guest-facing counter fascias and pass-through panels take constant contact. Wrapping updates the finish in phased quiet periods.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Pub and restaurant washrooms</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Vanity tops, apron fronts and WC panel faces during refurbishments — marble-effect and woodgrain films on prepared panels, fitted around sinks and services.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Booth and banquette panels</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Fixed seating surrounds and dividers with flat faces — consistent finish across the dining room without rebuilding banquette carcasses.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Host and reception desks</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                First impression desks in restaurant-led sites — fascias wrapped to match the updated interior scheme.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Feature wall panels</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Flat cladding in dining areas — concrete, woodgrain or brand colour — where panels are stable and suitable for film.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-4xl">
          <ProjectPhotos
            title="Bar counters in London"
            intro={
              <>
                A horseshoe bar and a long straight bar, wrapped in a pale stone effect, moulded edges included.{" "}
                <Link href="/projects/london-bar-counter-wrap/" className="text-accent hover:underline">
                  See the bar counter wrap
                </Link>
                .
              </>
            }
            photos={londonBarPhotos}
          />
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Project proof: Hollingwood pub washrooms (Box Construction)
          </h2>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                During a pub refurbishment near Chesterfield, we wrapped washroom vanity tops and panel faces for{" "}
                <strong className="text-foreground">Box Construction</strong> — marble-effect film on vanities and oak-effect panels on WC cubicle faces. This is a{" "}
                <strong className="text-foreground">pub washroom</strong> job, not hotel bedroom work.
              </p>
              <p>
                <Link href="/projects/hollingwood-pub-washroom-wrap/" className="text-accent hover:underline">
                  Hollingwood pub washroom case study
                </Link>
                {" · "}
                <Link href="/projects/london-bar-counter-wrap/" className="text-accent hover:underline">
                  London bar counter wrap
                </Link>
              </p>
            </div>
            <figure className="card-float overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src={hollingwoodPhoto.src}
                  alt={hollingwoodPhoto.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <figcaption className="border-t border-border px-4 py-3 text-sm text-muted">
                {hollingwoodPhoto.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Phased access around service — not a promise of zero closure
          </h2>
          <div className="space-y-6 text-muted leading-relaxed">
            <p>
              Hospitality sites lose revenue when dining rooms are offline. We plan wrapping in windows you approve — close of trade to opening, closed days, or area-by-area phasing — and tell you upfront if part of the scope needs the room clear for prep.
            </p>
            <p>
              <strong className="text-foreground">Single-area nights.</strong> One bar front or counter bank is often achievable in a single agreed window when access is straightforward.
            </p>
            <p>
              <strong className="text-foreground">Multi-site groups.</strong> Agreed film specification, retained sample and photo handover per site. Capacity and travel scoped honestly for your rollout dates.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Questions hospitality operators ask
          </h2>
          <div className="space-y-4">
            {buyerQuestions.map(({ q, a }) => (
              <details key={q} className="card-float group overflow-hidden">
                <summary className="cursor-pointer list-none px-6 py-4 font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  {q}
                </summary>
                <div className="border-t border-border px-6 py-4 text-muted">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Restaurant vinyl wrapping — common questions
          </h2>
          <div className="space-y-4">
            {faqItems.map(({ q, a }) => (
              <details key={q} className="card-float group overflow-hidden">
                <summary className="cursor-pointer list-none px-6 py-4 font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  {q}
                </summary>
                <div className="border-t border-border px-6 py-4 text-muted">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Restaurant wrapping by city
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <Link href="/architectural-wrap-restaurants-sheffield/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Sheffield</h3>
              <p className="mt-2 text-sm text-muted">Restaurant and bar wrapping across Sheffield, Kelham Island and Ecclesall Road.</p>
            </Link>
            <Link href="/architectural-wrap-restaurants-leeds/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Leeds</h3>
              <p className="mt-2 text-sm text-muted">Restaurant and bar wrapping across Leeds, Granary Wharf and Headingley.</p>
            </Link>
            <Link href="/architectural-wrap-restaurants-nottingham/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Nottingham</h3>
              <p className="mt-2 text-sm text-muted">Restaurant and bar wrapping across Nottingham, the Lace Market and Hockley.</p>
            </Link>
            <Link href="/architectural-wrap-restaurants-manchester/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Manchester</h3>
              <p className="mt-2 text-sm text-muted">Restaurant and bar wrapping across Manchester, Northern Quarter, Ancoats and Didsbury.</p>
            </Link>
            <Link href="/architectural-wrap-restaurants-leicester/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Leicester</h3>
              <p className="mt-2 text-sm text-muted">Restaurant and bar wrapping across Leicester, Braunstone Gate, Narborough Road and Oadby.</p>
            </Link>
            <Link href="/architectural-wrap-restaurants-coventry/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Coventry</h3>
              <p className="mt-2 text-sm text-muted">Restaurant and bar wrapping across Coventry, Belgrade Quarter, Warwick Road and Earlsdon.</p>
            </Link>
            <Link href="/architectural-wrap-restaurants-birmingham/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Birmingham</h3>
              <p className="mt-2 text-sm text-muted">Restaurant and bar wrapping across Birmingham, Jewellery Quarter, Digbeth, Brindleyplace and Broad Street.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Related services
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/architectural-wrap-hotels/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Hotel interior vinyl wrapping</h3>
              <p className="mt-2 text-sm text-muted">Reception desks and guest-room furniture for hotel refurbishments.</p>
            </Link>
            <Link href="/window-film/restaurant-window-film/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Restaurant window film</h3>
              <p className="mt-2 text-sm text-muted">Frosted privacy and decorative film for restaurant glazing.</p>
            </Link>
            <Link href="/hospitality-graphics-installation/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Hospitality graphics installation</h3>
              <p className="mt-2 text-sm text-muted">Subcontract vinyl graphics for hospitality fit-out contractors.</p>
            </Link>
            <Link href="/architectural-vinyl-film/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Architectural vinyl film overview</h3>
              <p className="mt-2 text-sm text-muted">Commercial architectural wrapping across sectors.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Planning a pub or restaurant refresh?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Share photos of bar, counter and washroom surfaces plus your service hours — we will advise on phasing, samples and price.
            </p>
            <Link href="/contact/" className="btn-primary mt-8 inline-block">
              Request a hospitality survey →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}