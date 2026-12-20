import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photosByName } from "@/lib/portfolio";
import { getServiceSchema } from "@/lib/schema";

const [grandHotelBefore, grandHotelAfter] = photosByName(
  "grand-hotel-lift-wrap-leicester-08",
  "grand-hotel-lift-wrap-leicester-01",
);

export const metadata: Metadata = {
  title: "Hotel Interior Vinyl Wrapping | Furniture, Reception & Panels | WRPX",
  description:
    "Hotel interior vinyl wrapping across Yorkshire and the East Midlands — reception desks, bedroom furniture panels, guest kitchenettes and communal joinery. Phased access and agreed film samples.",
  alternates: {
    canonical: "https://www.wrpx.co.uk/architectural-wrap-hotels/",
  },
};

const serviceSchema = getServiceSchema(
  "Hotel interior vinyl wrapping — furniture, reception and fit-out surfaces",
  "Architectural vinyl wrapping for hotel interiors: reception desks, bedroom furniture panels, guest kitchenettes, corridor joinery and communal areas across Yorkshire and the East Midlands. Phased installation in agreed access windows with sample sign-off."
);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wrpx.co.uk/" },
    { "@type": "ListItem", position: 2, name: "Architectural Vinyl Film", item: "https://www.wrpx.co.uk/architectural-vinyl-film/" },
    { "@type": "ListItem", position: 3, name: "Hotel Interior Vinyl Wrapping", item: "https://www.wrpx.co.uk/architectural-wrap-hotels/" },
  ],
};

const buyerQuestions = [
  {
    q: "Access and phasing — do you need a full void?",
    a: "Not always. Floor-by-floor or wing-by-wing work is common on live hotels. A full void is faster for large scopes, but we agree the access plan with operations before mobilising — including housekeeping routes, guest noise and any overnight rules.",
  },
  {
    q: "Cleaning and high-contact edges on reception furniture",
    a: "Reception desks and corridor joinery see constant contact. We specify film grade and edge finishing for the cleaning regime you use, and flag areas where edges may need earlier maintenance. Harsh solvents and abrasive pads shorten film life on any finish.",
  },
  {
    q: "Fire documentation for specified film",
    a: "Where a project names a particular architectural film, we use manufacturer documentation for that product — class ratings and test references belong to the film specification, not a generic claim for every door or panel. Fire-rated doors and life-safety elements need their own compliance route; wrapping is assessed item by item at survey.",
  },
  {
    q: "Sample matching across rooms or properties",
    a: "Physical samples signed off before install are the reference. Woodgrain direction, gloss level and batch can vary between production runs — we order material to keep programmes consistent and discuss any batch change before it goes on wall.",
  },
  {
    q: "Wrap versus replace for tired joinery",
    a: "Wrapping suits sound, flat or near-flat carcasses where you want a new visual without strip-out. Swollen MDF, delaminating edges or structural damage usually needs repair or replacement first. We tell you which at survey so budgets stay honest.",
  },
];

const faqItems = [
  {
    q: "What hotel surfaces can be vinyl wrapped?",
    a: "Reception desk fascias and panel faces, guest-room wardrobe and bedside panels, in-room kitchenette doors and end panels, lift interiors and lift lobby cladding, built-in joinery and flat wall panels. Heavily textured mouldings and damaged substrates are poor candidates — we confirm suitability at survey.",
  },
  {
    q: "Can you work around guests or do you need full void access?",
    a: "Both approaches are used. Room-by-room phasing limits occupancy impact; voids help on larger scopes. The schedule is agreed with your operations team before we start.",
  },
  {
    q: "How long does hotel vinyl wrapping last?",
    a: "Interior film on hotel joinery often lasts many years with appropriate cleaning, though reception edges and corridor contact points may show wear sooner. We specify film by application at survey.",
  },
  {
    q: "Can you work as a subcontractor for our fit-out team?",
    a: "Yes — white-label by default. We attend under your contractor’s instructions, use your paperwork where required, and supply photographic sign-off in your format.",
  },
  {
    q: "Do you cover hotel programmes outside South Yorkshire?",
    a: "We regularly work across South Yorkshire, the East Midlands, West Yorkshire and the M1/A1(M) corridor. Wider multi-property programmes are quoted on scope and travel — contact us with locations and dates.",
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

export default function ArchitecturalWrapHotelsPage() {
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
            <span className="text-foreground">Hotel interior vinyl wrapping</span>
          </nav>
        </div>
      </section>

      <section className="border-b border-border bg-card py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Hotel interior vinyl wrapping — reception, furniture and fitted joinery
          </h1>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Hotel refurbishments often need refreshed joinery without weeks of strip-out. We wrap reception desks, bedroom furniture panels, guest kitchenettes and communal joinery in commercial architectural film — phased around occupancy and agreed finish samples.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a commercial survey →
            </Link>
            <Link href="/architectural-vinyl-film/" className="btn-secondary">
              Architectural film overview
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-semibold text-foreground md:text-3xl">
            What we wrap in hotel and hospitality interiors
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Reception desks and concierge joinery</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Desk fascias, panel returns and built-in concierge units are the guest&apos;s first view. Stone-effect, brushed metal or solid colour film updates the desk without manufacturing a new carcass when the structure is sound.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Bedroom furniture panels</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Wardrobe doors, bedside fascias, media units and desk panels across guest rooms. A signed film sample helps keep finishes aligned room to room within a refurbishment wave.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Guest kitchenettes</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Extended-stay and apartment-style rooms with small kitchen runs — doors, drawers and end panels wrapped to match the wider scheme without full unit replacement.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Lifts, corridors and lobbies</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Lift interior wall panels, ceilings and button panels, plus lift lobby cladding, corridor feature panels and seating surrounds on flat substrates. Each element is assessed for film suitability — especially where fire strategy or door ratings apply.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Hotel bar and restaurant counters</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                In-house bar and restaurant counters within the hotel estate can be wrapped in phased service windows. See our London bar counter project for hospitality counter work on site — installed film on bar tops and panelled fronts.
              </p>
            </div>
            <div className="card-float p-6">
              <h3 className="text-base font-semibold text-foreground">Communal and back-of-house joinery</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Staff stations, meeting nook joinery and clubhouse panels where a durable film finish is specified. Access is planned to avoid guest areas during peak hours where possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-6 text-2xl font-semibold text-foreground md:text-3xl">
            Hotel project — The Grand Hotel, Leicester
          </h2>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="text-muted leading-relaxed">
              <p>
                At{" "}
                <Link href="/projects/grand-hotel-lift-wrap-leicester/" className="text-accent hover:underline">
                  The Grand Hotel in Leicester
                </Link>{" "}
                we wrapped a guest lift: scratched bronze metal wall panels in a
                warm wood-effect film, with the ceiling and button panel finished to
                match. The original panels stayed in place, so the lift was back in
                service quickly.
              </p>
              <p className="mt-4">
                For hotel bars and restaurants, see our{" "}
                <Link href="/projects/london-bar-counter-wrap/" className="text-accent hover:underline">
                  London bar counter wrap
                </Link>
                .
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { photo: grandHotelBefore, label: "Before" },
                { photo: grandHotelAfter, label: "After" },
              ].map(({ photo, label }) => (
                <figure key={label} className="card-float overflow-hidden">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <span className={`kw-tag${label === "After" ? " kw-tag-after" : ""}`}>{label}</span>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Why hotel operators choose vinyl wrapping over replacement
          </h2>
          <div className="space-y-6 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">Speed.</strong> Replacing fitted joinery means removal, manufacturing lead time and re-install — often weeks per floor. Wrapping visible panels is typically days when access and prep are clear.
            </p>
            <p>
              <strong className="text-foreground">Cost.</strong> Film on existing carcasses is usually well below new furniture for the same visual impact, subject to substrate condition.
            </p>
            <p>
              <strong className="text-foreground">Phased disruption.</strong> We work to an agreed room sequence or void window rather than assuming guests are unaffected — operations sign off the plan first.
            </p>
            <p>
              <strong className="text-foreground">Finish range.</strong> Solids, woodgrains, stones and brushed effects from commercial sample books. Physical samples before commit.
            </p>
            <p>
              <strong className="text-foreground">Reversibility.</strong> Film can be removed at a later refit, leaving substrates for the next treatment — relevant on leased assets and periodic brand refreshes.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Questions hotel buyers and fit-out teams ask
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
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            How a hotel vinyl wrapping programme works
          </h2>
          <ol className="space-y-6">
            {[
              {
                title: "Site survey",
                body: "We assess substrates, room types and access — and flag items unsuitable for film before you commit.",
              },
              {
                title: "Film specification",
                body: "Finish options aligned to brand guidelines. Physical samples and manufacturer data for the named film where required.",
              },
              {
                title: "Programme scheduling",
                body: "Room sequence, floor phasing and any overnight windows confirmed with operations.",
              },
              {
                title: "Installation",
                body: "Clean, prep and wrap to specification. Each room checked before handback.",
              },
              {
                title: "Sign-off",
                body: "Photographic documentation in your format — our sheet, your PM system or joint snag list.",
              },
            ].map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-muted leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-card px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground md:text-3xl">
            Hotel vinyl wrapping — common questions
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
            Hotel wrapping by city
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <Link href="/architectural-wrap-hotels-sheffield/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Sheffield</h3>
              <p className="mt-2 text-sm text-muted">Hotel interior wrapping across Sheffield and South Yorkshire.</p>
            </Link>
            <Link href="/architectural-wrap-hotels-leeds/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Leeds</h3>
              <p className="mt-2 text-sm text-muted">Hotel interior wrapping across Leeds, Granary Wharf and West Yorkshire.</p>
            </Link>
            <Link href="/architectural-wrap-hotels-nottingham/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Nottingham</h3>
              <p className="mt-2 text-sm text-muted">Hotel interior wrapping across Nottingham and the East Midlands.</p>
            </Link>
            <Link href="/architectural-wrap-hotels-manchester/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Manchester</h3>
              <p className="mt-2 text-sm text-muted">Hotel interior wrapping across Manchester, Northern Quarter and Greater Manchester.</p>
            </Link>
            <Link href="/architectural-wrap-hotels-leicester/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Leicester</h3>
              <p className="mt-2 text-sm text-muted">Hotel interior wrapping across Leicester, Highcross, M1 J21 corridor and Leicestershire.</p>
            </Link>
            <Link href="/architectural-wrap-hotels-birmingham/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Birmingham</h3>
              <p className="mt-2 text-sm text-muted">Hotel interior wrapping across Birmingham city centre, NEC B40, Solihull B90 and the West Midlands.</p>
            </Link>
            <Link href="/architectural-wrap-hotels-coventry/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Coventry</h3>
              <p className="mt-2 text-sm text-muted">Hotel interior wrapping across Coventry CV1, Ricoh Arena CV6, University of Warwick CV4 and Warwickshire.</p>
            </Link>
            <Link href="/architectural-wrap-hotels-derby/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Derby</h3>
              <p className="mt-2 text-sm text-muted">Hotel interior wrapping across Derby DE1, Pride Park DE24 and the A52/A38 business hotel corridor.</p>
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
            <Link href="/architectural-wrap-restaurants/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Restaurant &amp; bar wrapping</h3>
              <p className="mt-2 text-sm text-muted">Bar fronts, counters and pub washroom joinery for hospitality estates.</p>
            </Link>
            <Link href="/architectural-wrap-student-accommodation/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Student accommodation wrapping</h3>
              <p className="mt-2 text-sm text-muted">Void-period kitchen and furniture wrapping for PBSA refurbishments.</p>
            </Link>
            <Link href="/window-film/hotel-window-film/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Hotel window film</h3>
              <p className="mt-2 text-sm text-muted">Frosted privacy and solar control for guest rooms and glazed areas.</p>
            </Link>
            <Link href="/architectural-vinyl-film/" className="card-float p-5 hover:border-accent/60 transition-colors">
              <h3 className="font-semibold text-foreground">Architectural vinyl film overview</h3>
              <p className="mt-2 text-sm text-muted">Commercial architectural wrapping hub — sectors, projects and contractors.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="card-float border-2 border-accent/40 p-10 text-center md:p-12">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Planning a hotel refurbishment programme?
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              We survey hotel joinery and furniture across Yorkshire and the East Midlands. Share room counts, access windows and finish references — we will scope phasing and pricing realistically.
            </p>
            <Link href="/contact/" className="btn-primary mt-8 inline-block">
              Discuss your hotel programme →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}