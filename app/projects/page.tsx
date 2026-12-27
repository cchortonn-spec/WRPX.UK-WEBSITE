import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photosByName } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site-config";

const PAGE_PATH = "/projects/";
const PAGE_URL = `${siteConfig.domain}${PAGE_PATH}`;
const TITLE = "Commercial Wrapping Projects | WRPX";
const DESCRIPTION =
  "Real commercial architectural wrapping projects by WRPX — hotel lifts, retail counters, pub washrooms and hospitality bars across Yorkshire and beyond.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

const projects = [
  {
    href: "/projects/grand-hotel-lift-wrap-leicester/",
    title: "Hotel lift wrap, The Grand Hotel Leicester",
    summary: "Scratched metal lift panels, ceiling and button panel wrapped in a warm wood-effect finish.",
    photo: photosByName("grand-hotel-lift-wrap-leicester-01")[0],
    sector: "Hotel",
  },
  {
    href: "/projects/post-office-counter-wrap-sheffield/",
    title: "Post Office counter wrap, Sheffield",
    summary: "Retail counter fascia wrapped in brand red with logo — a visible finish without replacing the counter.",
    photo: photosByName("post-office-counter-vinyl-wrap-sheffield-after-01")[0],
    sector: "Retail",
  },
  {
    href: "/projects/hollingwood-pub-washroom-wrap/",
    title: "Pub washroom wrapping, Hollingwood",
    summary: "Vanity tops and oak-effect washroom panels wrapped during a Box Construction pub refurbishment near Chesterfield.",
    photo: photosByName("hollingwood-pub-washroom-wrap-06")[0],
    sector: "Hospitality",
  },
  {
    href: "/projects/london-bar-counter-wrap/",
    title: "Bar counter wrap, London",
    summary: "Hospitality bar top and raised-panel front refreshed with architectural film instead of full joinery replacement.",
    photo: photosByName("london-bar-counter-wrap-09")[0],
    sector: "Hospitality",
  },
  {
    href: "/projects/reverse-vending-machine-wraps-doncaster/",
    title: "Reverse vending machine wraps, Doncaster",
    summary: "Four machines wrapped in printed vinyl and finished around the doors, flaps and sensors.",
    photo: photosByName("reverse-vending-machine-wrap-doncaster-05")[0],
    sector: "Equipment",
  },
  {
    href: "/projects/grey-kitchen-wrap-huddersfield/",
    title: "Grey kitchen wrap, Huddersfield",
    summary: "Cabinet doors, drawer fronts and end panels wrapped in a smooth grey finish.",
    photo: photosByName("kitchen-wrap-grey-huddersfield-01")[0],
    sector: "Kitchen",
  },
  {
    href: "/projects/navy-kitchen-wrap-rotherham/",
    title: "Navy kitchen wrap, Rotherham",
    summary: "Cabinet doors, panels and the island wrapped in a deep navy, with white marble-effect worktops and splashback.",
    photo: photosByName("kitchen-wrap-navy-marble-rotherham-01")[0],
    sector: "Kitchen",
  },
];

export default function ProjectsIndexPage() {
  return (
    <div>
      <section className="border-b border-border bg-card py-12 md:py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                Projects
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Projects
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted leading-relaxed">
            Real jobs — hotel lifts, retail counters, hospitality bars, pub washrooms
            and vending machines — plus residential kitchen wrapping. Photos from sites we have worked
            on, not stock imagery.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 md:py-16">
        <div className="container mx-auto max-w-5xl">
          <ul className="grid gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.href}>
                <Link
                  href={project.href}
                  className="group card-float block overflow-hidden transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted/20">
                    <Image
                      src={project.photo.src}
                      alt={project.photo.alt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-5 md:p-6">
                    <p className="text-xs font-medium uppercase tracking-wide text-accent">
                      {project.sector}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-foreground group-hover:text-accent">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border px-4 py-12">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold text-foreground">
            Planning a commercial wrap?
          </h2>
          <p className="mt-3 text-muted leading-relaxed">
            Send photos, surface sizes and your target date. We&apos;ll tell you
            what is suitable to wrap and what we need to price it.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/contact/" className="btn-primary">
              Request a commercial survey
            </Link>
            <Link href="/architectural-vinyl-film/" className="btn-secondary">
              Architectural wrapping overview
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
