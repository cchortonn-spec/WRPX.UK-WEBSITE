import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { nav } from "@/lib/nav";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-card-foreground">
              Services
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/kitchen-wrapping/" className="text-muted hover:text-accent">
                  Kitchen Wrapping
                </Link>
              </li>
              <li>
                <Link href="/worktop-wrapping/" className="text-muted hover:text-accent">
                  Worktop Wrapping
                </Link>
              </li>
              <li>
                <Link href="/furniture-wrapping/" className="text-muted hover:text-accent">
                  Furniture Wrapping
                </Link>
              </li>
              <li>
                <Link href="/window-film/" className="text-muted hover:text-accent">
                  Window Film
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold text-card-foreground">
              Commercial
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/architectural-vinyl-film/" className="text-muted hover:text-accent">
                  Architectural Wrapping
                </Link>
              </li>
              <li>
                <Link href="/architectural-wrap-retail/" className="text-muted hover:text-accent">
                  Retail Counters &amp; Fixtures
                </Link>
              </li>
              <li>
                <Link href="/architectural-wrap-hotels/" className="text-muted hover:text-accent">
                  Hotels
                </Link>
              </li>
              <li>
                <Link href="/architectural-wrap-offices/" className="text-muted hover:text-accent">
                  Offices
                </Link>
              </li>
              <li>
                <Link href="/architectural-wrap-restaurants/" className="text-muted hover:text-accent">
                  Restaurants &amp; Pubs
                </Link>
              </li>
              <li>
                <Link href="/projects/" className="text-muted hover:text-accent">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/commercial-installation/" className="text-muted hover:text-accent">
                  Commercial Graphics
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold text-card-foreground">
              Areas served
            </h3>
            <ul className="space-y-2">
              {nav.locations.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold text-card-foreground">
              Contact
            </h3>
            <p className="text-muted">
              <a href={`tel:${siteConfig.phoneE164}`} className="hover:text-accent">
                {siteConfig.phone}
              </a>
            </p>
            <p className="mt-2 text-muted">
              <a href={`mailto:${siteConfig.email}`} className="hover:text-accent">
                {siteConfig.email}
              </a>
            </p>
            <div className="mt-4">
              <WhatsAppButton variant="compact" label="Chat on WhatsApp" className="w-full sm:w-auto" />
            </div>
            <p className="mt-4 text-sm text-muted">
              <Link href="/contact/" className="hover:text-accent">
                Free quote
              </Link>
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted">
          <div className="flex items-center gap-4">
            <Link href="/" className="logo-link inline-block transition-colors duration-200 hover:text-accent-pink active:text-accent-pink">
              <Image
                src="/logo.png"
                alt="WRPX"
                width={80}
                height={24}
                className="h-6 w-auto opacity-90"
              />
            </Link>
            <span>© {year} {siteConfig.name}</span>
          </div>
          <Link href="/privacy/" className="hover:text-foreground">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
