import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photosByName } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site-config";
import { googleReviews } from "@/lib/google-reviews";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SampleViewer, type SampleFinish } from "@/components/SampleViewer";
import { VisualiserLink } from "@/components/VisualiserLink";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { GoogleReviewsBar } from "@/components/GoogleReviewsBar";

export const metadata: Metadata = {
  title: "Commercial Architectural Wrapping Yorkshire | WRPX",
  description:
    "Commercial architectural vinyl wrapping across Yorkshire and the East Midlands — counters, reception desks, hospitality joinery and fit-out panels. Browse real samples and sample books, then book a free survey.",
  alternates: { canonical: "https://www.wrpx.co.uk/architectural-vinyl-film/" },
  robots: {
    index: true,
    follow: true,
  },
};

const SURVEY_HREF = "/contact/";
const HERO = "/images/commercial-hero/commercial-reception-woodgrain-wrap-hero";

const [grandHotel, postOffice, hollingwood, londonBar, londonBarWide] = photosByName(
  "grand-hotel-lift-wrap-leicester-01",
  "post-office-counter-vinyl-wrap-sheffield-after-01",
  "hollingwood-pub-washroom-wrap-06",
  "london-bar-counter-wrap-09",
  "london-bar-counter-wrap-12",
);

const stats = [
  { value: "Out of hours", label: "evening, overnight & weekend installs" },
  { value: "No strip-out", label: "of sound counters and joinery" },
  { value: `${siteConfig.guaranteeYears} years`, label: "guarantee on eligible installs" },
  { value: "Free", label: "survey and physical samples" },
];

const projects = [
  {
    photo: grandHotel,
    place: "Leicester · Hotel",
    title: "The Grand Hotel lift",
    body: "Scratched metal lift panels, ceiling and button panel wrapped in warm wood-effect film.",
    href: "/projects/grand-hotel-lift-wrap-leicester/",
  },
  {
    photo: postOffice,
    place: "Sheffield · Retail",
    title: "Post Office counter",
    body: "Counter fascia wrapped in red vinyl with logo — a local retail counter refresh.",
    href: "/projects/post-office-counter-wrap-sheffield/",
  },
  {
    photo: hollingwood,
    place: "Chesterfield · Hospitality",
    title: "Hollingwood pub washrooms",
    body: "Marble-effect vanities and oak-effect WC panels, installed for Box Construction.",
    href: "/projects/hollingwood-pub-washroom-wrap/",
  },
  {
    photo: londonBar,
    place: "London · Hospitality",
    title: "Bar counter",
    body: "Bar top and panelled front wrapped on site during a venue refurbishment.",
    href: "/projects/london-bar-counter-wrap/",
  },
];

const finishes: SampleFinish[] = [
  { code: "NH72", name: "Timeless walnut", type: "Woodgrain", file: "coverstyl-nh72-timeless-walnut.jpg", uses: "premium reception desks, boardroom joinery and feature walls" },
  { code: "AA14", name: "Original oak", type: "Woodgrain", file: "coverstyl-aa14-original-oak.jpg", uses: "reception desks, hospitality panelling and doors" },
  { code: "NH80", name: "Sand oak", type: "Woodgrain", file: "coverstyl-nh80-sand-oak.jpg", uses: "office furniture, WC cubicle panels and wall cladding" },
  { code: "U50", name: "Nero marquina", type: "Marble", file: "coverstyl-u50-nero-marquina.jpg", uses: "statement bar fronts and reception counters" },
  { code: "NE31", name: "Statuary white", type: "Marble", file: "coverstyl-ne31-statuary-white.jpg", uses: "counter tops, vanity units and bar tops" },
  { code: "NH54", name: "Gray cement", type: "Stone & concrete", file: "coverstyl-nh54-gray-cement.jpg", uses: "retail fixtures and industrial-style fit-outs" },
  { code: "NH34", name: "Gray raw granite", type: "Stone & concrete", file: "coverstyl-nh34-gray-raw-granite.jpg", uses: "counter fronts, plinths and columns" },
  { code: "K1", name: "Black mat", type: "Solid colour", file: "coverstyl-k1-black-mat.jpg", uses: "bar fronts, retail fixtures and door frames" },
  { code: "RM06", name: "Anthracite gray", type: "Solid colour", file: "coverstyl-rm06-anthracite-gray.jpg", uses: "office joinery, columns and reception desks" },
  { code: "M9", name: "Midnight blue", type: "Solid colour", file: "coverstyl-m9-midnight-blue.jpg", uses: "hotel joinery and feature counters" },
  { code: "NH21", name: "Soft green", type: "Solid colour", file: "coverstyl-nh21-soft-green.jpg", uses: "café and restaurant counters, feature panels" },
  { code: "RM26", name: "Creamy white", type: "Solid colour", file: "coverstyl-rm26-creamy-white.jpg", uses: "clean retail counters and washroom panels" },
];

const sampleBooks = [
  {
    brand: "Cover Styl",
    cover: "/images/brochure-covers/cover-styl-sample-book-cover.jpg",
    href: "/docs/vinyl-sample-books/cover-styl-architectural-vinyl-pattern-book.pdf",
    bestFor: "The widest range: woodgrains, marbles, concrete, metallics and solid colours for counters and joinery.",
  },
  {
    brand: "3M DI-NOC",
    cover: "/images/brochure-covers/3m-dinoc-sample-book-cover.jpg",
    href: "/docs/vinyl-sample-books/3m-dinoc-kitchen-wrap-finishes-sample-book.pdf",
    bestFor: "Deep textures and realistic wood and stone for premium receptions and hospitality.",
  },
  {
    brand: "BENIF",
    cover: "/images/brochure-covers/benif-sample-book-cover.jpg",
    href: "/docs/vinyl-sample-books/benif-kitchen-vinyl-finishes-sample-book-2025.pdf",
    bestFor: "Clean modern matts and contemporary tones for offices and retail fit-outs.",
  },
];

const surfaces = [
  "Reception desks",
  "Lift interiors",
  "Retail counters & till points",
  "Bar fronts & back bars",
  "Washroom vanities & WC panels",
  "Doors & frames",
  "Wall panels & columns",
  "Fitted office furniture",
];

const sectors = [
  { title: "Retail", body: "Counters, fixtures and trading-window installs", href: "/architectural-wrap-retail/" },
  { title: "Offices", body: "Reception desks and fitted joinery, evenings and weekends", href: "/architectural-wrap-offices/" },
  { title: "Restaurants & bars", body: "Bar fronts, counters and washroom panels", href: "/architectural-wrap-restaurants/" },
  { title: "Hotels", body: "Reception, guest furniture and phased room programmes", href: "/architectural-wrap-hotels/" },
  { title: "Education", body: "Holiday-period wrapping for schools and colleges", href: "/architectural-wrap-education/" },
  { title: "Student accommodation", body: "Void-period kitchen and furniture refresh", href: "/architectural-wrap-student-accommodation/" },
  { title: "Care homes", body: "Bedroom and communal joinery without replacement", href: "/architectural-wrap-care-homes/" },
  { title: "Commercial graphics", body: "Signage, window graphics and wider install support", href: "/commercial-installation/" },
];

const steps = [
  { num: 1, title: "Survey & photos", body: "We check substrates, measure up and flag anything that needs repair or replacing before film goes on." },
  { num: 2, title: "Sample sign-off", body: "You approve a physical sample in your own light. For rollouts it becomes the specification." },
  { num: 3, title: "Phased install", body: "We work in your access windows: overnight, early mornings, weekends or area by area." },
  { num: 4, title: "Handover", body: "Snagging walk, photographic record of wrapped areas and cleaning guidance for the film." },
];

const faqs = [
  {
    q: "Can you work outside our trading or office hours?",
    a: "Yes. We plan installs around your access windows: overnight, early mornings, weekends or area by area. The programme is agreed at survey rather than a blanket 'no disruption' promise.",
  },
  {
    q: "What surfaces can architectural film go on?",
    a: "Stable, smooth surfaces such as MDF, melamine, laminate, painted timber and metal: counters, desks, panels, doors and frames. Damaged, damp or flaking surfaces need repairing first, and we tell you at survey if something isn't suitable.",
  },
  {
    q: "Can I see real samples before deciding?",
    a: "Yes. Browse the finishes and sample books on this page, then we bring or post physical samples. On multi-site work the signed physical sample is the reference for every site.",
  },
  {
    q: "How long does it last?",
    a: `Commercial architectural films are made for busy interiors. Eligible installs include our ${siteConfig.guaranteeYears}-year guarantee as set out in your quote terms; real-world life depends on use and cleaning.`,
  },
  {
    q: "Do you work as a subcontractor for fit-out teams?",
    a: "Yes, including white-label. For example, we installed the Hollingwood pub washroom wraps for Box Construction to their programme.",
  },
  {
    q: "Which areas do you cover?",
    a: "We're based in South Yorkshire with regular work across West Yorkshire and the East Midlands, and travel further for contractor and multi-site projects.",
  },
];

export default function ArchitecturalVinylFilmPage() {
  const rating = Number.isInteger(googleReviews.rating)
    ? `${googleReviews.rating}.0`
    : String(googleReviews.rating);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="kw-hero" aria-label="Commercial architectural wrapping">
        <Image
          src={`${HERO}.jpg`}
          alt="Reception desk and wall panels in a dark woodgrain architectural wrap finish (concept image)"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="kw-hero-image cm-hero-image hidden md:block"
        />
        <Image
          src={`${HERO}-mobile.jpg`}
          alt="Curved reception desk in a dark woodgrain architectural wrap finish (concept image)"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="kw-hero-image md:hidden"
        />
        <div className="kw-hero-scrim cm-hero-scrim" aria-hidden="true" />
        <span className="cm-concept-tag">Concept image · dark woodgrain finish</span>

        <div className="kw-hero-inner">
          <div>
            <p className="kw-eyebrow">
              <span className="kw-eyebrow-dot" aria-hidden="true" />
              Receptions · Retail · Hospitality
            </p>
            <h1 className="kw-hero-title">
              Commercial architectural wrapping —{" "}
              <span className="cm-pink-text">first impressions, rewrapped.</span>
            </h1>
            <p className="kw-hero-lead">
              Reception desks, counters, bar fronts and fitted joinery wrapped in
              premium Cover Styl and 3M DI-NOC architectural film. A luxury finish
              over what you already have, with no strip-out, installed in your
              access windows.
            </p>
            <div className="kw-hero-actions">
              <Link href={SURVEY_HREF} className="kw-btn-primary">
                Request a commercial survey <span aria-hidden="true">→</span>
              </Link>
              <a href="#samples" className="kw-btn-ghost">
                Browse real samples
              </a>
            </div>
            <ul className="kw-hero-trust">
              <li>
                <span className="kw-stars" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </span>
                {rating} on Google
              </li>
              <li>
                <CheckIcon /> {siteConfig.guaranteeYears}-year guarantee
              </li>
              <li>
                <CheckIcon /> Fully insured
              </li>
              <li>
                <CheckIcon /> Contractor &amp; white-label
              </li>
            </ul>
          </div>

          <figure className="kw-hero-card hidden lg:block">
            <div className="cm-hero-card-photo">
              <Image
                src={londonBarWide.src}
                alt={londonBarWide.alt}
                fill
                sizes="360px"
                className="object-cover"
              />
              <span className="kw-tag kw-tag-after">Real job</span>
            </div>
            <figcaption className="kw-hero-card-caption">
              <strong>London · Bar counter</strong>
              Bar top and panelled front wrapped on site.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Key numbers */}
      <section className="kw-stats" aria-label="Commercial wrapping at a glance">
        <div className="kw-stats-inner">
          {stats.map((stat) => (
            <div key={stat.label} className="kw-stat">
              <p className="kw-stat-value">{stat.value}</p>
              <p className="kw-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Real projects */}
      <section className="kw-section reveal">
        <div className="kw-container">
          <h2 className="section-heading text-2xl font-semibold text-foreground md:text-4xl">
            Real commercial jobs
          </h2>
          <p className="kw-section-lead">
            Hotel lifts, counters, bars and washrooms we&apos;ve wrapped. Click through for the full photo set.
          </p>
          <div className="cm-project-grid">
            {projects.map((project) => (
              <Link key={project.href} href={project.href} className="kw-transform-card">
                <div className="cm-project-photo">
                  <Image
                    src={project.photo.src}
                    alt={project.photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="kw-transform-body">
                  <p className="kw-transform-place">{project.place}</p>
                  <h3 className="kw-transform-title">{project.title}</h3>
                  <p className="text-sm text-muted">{project.body}</p>
                  <p className="mt-3 text-sm font-semibold text-accent">
                    View project <span aria-hidden="true">→</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/projects/" className="kw-btn-ghost">
              All projects <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* Sample viewer */}
      <section id="samples" className="kw-section home-section-alt reveal scroll-mt-28">
        <div className="kw-container">
          <h2 className="section-heading text-2xl font-semibold text-foreground md:text-4xl">
            Preview real finish samples
          </h2>
          <p className="kw-section-lead">
            Tap a swatch to see it up close. These are real Cover Styl samples we
            carry. Ask for any one and we&apos;ll bring or post the physical sample.
          </p>
          <SampleViewer finishes={finishes} />
        </div>
      </section>

      {/* Sample books */}
      <section id="sample-books" className="kw-section reveal scroll-mt-28">
        <div className="kw-container">
          <h2 className="section-heading text-2xl font-semibold text-foreground md:text-4xl">
            Browse the full sample books
          </h2>
          <p className="kw-section-lead">
            Hundreds more finishes. Open a book online or download it, note the
            codes you like, and send them with your enquiry.
          </p>
          <div className="cm-book-grid">
            {sampleBooks.map((book) => (
              <article key={book.brand} className="cm-book-card">
                <a href={book.href} target="_blank" rel="noopener noreferrer" className="cm-book-cover">
                  <Image
                    src={book.cover}
                    alt={`${book.brand} architectural vinyl sample book cover`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </a>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-foreground">{book.brand}</h3>
                  <p className="mt-2 text-sm text-muted">{book.bestFor}</p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    <a href={book.href} target="_blank" rel="noopener noreferrer" className="kw-btn-primary">
                      View book
                    </a>
                    <a href={book.href} download className="kw-btn-ghost">
                      Download
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Visualiser */}
          <div className="kw-cta-band">
            <div>
              <p className="kw-kicker">Wrap visualiser</p>
              <p className="mt-1 text-lg font-semibold text-foreground md:text-xl">
                See a finish on your own counter or reception first
              </p>
              <p className="mt-1 text-sm text-muted">
                Upload a photo of your space and try finishes on it with the free
                Cover Styl visualiser, then send us the codes you like.{" "}
                <Link href="/wrap-visualiser/" className="link-subtle">
                  How it works
                </Link>
              </p>
            </div>
            <VisualiserLink location="commercial-hub" className="kw-btn-primary shrink-0">
              Open the visualiser <span aria-hidden="true">→</span>
            </VisualiserLink>
          </div>
        </div>
      </section>

      {/* What we wrap */}
      <section className="kw-section home-section-alt reveal">
        <div className="kw-container kw-split">
          <div className="kw-split-media">
            <Image
              src={hollingwood.src}
              alt={hollingwood.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
            <span className="kw-split-badge">Real job · Chesterfield</span>
          </div>
          <div>
            <p className="kw-kicker">What we wrap</p>
            <h2 className="mt-2 text-2xl font-bold text-foreground md:text-4xl">
              A new finish on the joinery you already have
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              A trained installer cleans and prepares stable surfaces, then applies
              commercial-grade architectural film with heat and pressure around
              faces, edges and profiles. The structure stays; the customer-facing
              finish changes.
            </p>
            <ul className="kw-checklist">
              {surfaces.map((item) => (
                <li key={item}>
                  <span className="kw-check" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Badly damaged, damp or flaking surfaces need repair first. If wrapping
              isn&apos;t right, we&apos;ll say so at the survey.
            </p>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="kw-section reveal">
        <div className="kw-container">
          <h2 className="section-heading text-2xl font-semibold text-foreground md:text-4xl">
            Wrapping by sector
          </h2>
          <p className="kw-section-lead">
            How we plan installs, access and finishes for each type of building.
          </p>
          <div className="cm-sector-grid">
            {sectors.map((sector) => (
              <Link key={sector.href} href={sector.href} className="kw-link-card">
                <span className="font-semibold text-foreground">{sector.title}</span>
                <span className="mt-1 block text-xs text-muted">{sector.body}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="kw-section home-section-alt reveal">
        <div className="kw-container">
          <h2 className="section-heading text-2xl font-semibold text-foreground md:text-4xl">
            How a commercial job runs
          </h2>
          <p className="kw-section-lead">
            Four steps from first photos to handover, planned around your building.
          </p>
          <ol className="kw-steps">
            {steps.map((step) => (
              <li key={step.num} className="kw-step">
                <span className="step-badge">{step.num}</span>
                <h3 className="mt-4 font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contractors */}
      <section id="contractors" className="kw-section reveal scroll-mt-28">
        <div className="kw-container">
          <h2 className="section-heading text-2xl font-semibold text-foreground md:text-4xl">
            For main contractors &amp; fit-out teams
          </h2>
          <p className="kw-section-lead">
            We attend as a specialist wrapping subcontractor, white-label when you
            need it.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="kw-mini-card">
              <h3 className="font-semibold text-foreground">Proven on site</h3>
              <p className="mt-2 text-sm text-muted">
                <strong className="text-foreground">Box Construction</strong>: marble-effect
                vanity wraps and oak-effect WC panels at the Hollingwood pub, installed
                to their programme.
              </p>
            </div>
            <div className="kw-mini-card">
              <h3 className="font-semibold text-foreground">What we need to quote</h3>
              <p className="mt-2 text-sm text-muted">
                Photos, dimensions or counts, substrate notes, finish or sample
                reference, postcode, access rules and target dates.
              </p>
            </div>
            <div className="kw-mini-card">
              <h3 className="font-semibold text-foreground">Handover</h3>
              <p className="mt-2 text-sm text-muted">
                Photographic record in your format, snagging walk where required and
                the film manufacturer&apos;s cleaning guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="kw-section home-section-alt reveal">
        <div className="kw-container kw-guarantee">
          <div className="kw-guarantee-seal">
            <ShieldIcon />
            <p className="kw-guarantee-years">{siteConfig.guaranteeYears}</p>
            <p className="kw-guarantee-label">year guarantee</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground md:text-4xl">Why clients choose WRPX</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="kw-mini-card">
                <h3 className="font-semibold text-foreground">Honest suitability checks</h3>
                <p className="mt-2 text-sm text-muted">We flag anything that needs strip-out or repair early, not on install day.</p>
              </div>
              <div className="kw-mini-card">
                <h3 className="font-semibold text-foreground">One point of contact</h3>
                <p className="mt-2 text-sm text-muted">The same specialist from survey to handover photos. Fully insured.</p>
              </div>
              <div className="kw-mini-card">
                <h3 className="font-semibold text-foreground">Approved samples</h3>
                <p className="mt-2 text-sm text-muted">What you sign off is what goes on, across every area and site.</p>
              </div>
              <div className="kw-mini-card">
                <h3 className="font-semibold text-foreground">{siteConfig.guaranteeYears}-year guarantee</h3>
                <p className="mt-2 text-sm text-muted">On eligible installs, as set out in your quote terms.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoogleReviewsBar />

      {/* FAQ */}
      <section className="kw-section reveal">
        <div className="kw-container max-w-3xl">
          <h2 className="section-heading mb-8 text-2xl font-semibold text-foreground md:text-4xl">
            Commercial wrapping questions
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Coverage + related */}
      <section className="kw-section home-section-alt reveal">
        <div className="kw-container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Coverage</h2>
            <p className="mt-3 text-muted leading-relaxed">
              Based in South Yorkshire with regular commercial work across West
              Yorkshire and the East Midlands, including Sheffield, Leeds, Doncaster,
              Rotherham, Barnsley, Huddersfield, Chesterfield, Wakefield, Bradford and
              Nottingham. Further afield for contractor and multi-site projects.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Also from WRPX</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Link href="/kitchen-wrapping/" className="kw-link-card">
                <span className="font-semibold text-foreground">Kitchen wrapping</span>
                <span className="mt-1 block text-xs text-muted">Domestic kitchens, doors and worktops</span>
              </Link>
              <Link href="/architectural-vinyl-finishes/" className="kw-link-card">
                <span className="font-semibold text-foreground">Vinyl finishes &amp; samples</span>
                <span className="mt-1 block text-xs text-muted">Finish guide and downloadable books</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="kw-section reveal">
        <div className="kw-container">
          <div className="kw-final">
            <p className="kw-eyebrow">
              <span className="kw-eyebrow-dot" aria-hidden="true" />
              Free survey · samples included
            </p>
            <h2 className="kw-final-title">
              Make the first thing people see{" "}
              <span className="cm-pink-text">look brand new</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Send photos, your sector, access windows and any finish codes you
              like. We&apos;ll confirm what can be wrapped and a realistic programme.
            </p>
            <div className="kw-final-actions">
              <Link href={SURVEY_HREF} className="kw-btn-primary">
                Request a commercial survey <span aria-hidden="true">→</span>
              </Link>
              <WhatsAppButton className="kw-btn-whatsapp" />
              <a href={`tel:${siteConfig.phoneE164}`} className="kw-btn-ghost">
                Call {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.2 22 12 18.56 5.8 22l1.2-7.86-5-4.87 7.1-1.01L12 2z"
        fill="currentColor"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="kw-guarantee-icon" fill="none" aria-hidden="true">
      <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" stroke="currentColor" strokeWidth="1.5" />
      <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
