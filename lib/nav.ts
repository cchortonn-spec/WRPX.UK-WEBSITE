import { siteConfig } from "./site-config";

const base = "";

export const nav = {
  /** Dropdown: kitchen and domestic services */
  services: [
    { label: "Kitchen Wrapping", href: `${base}/kitchen-wrapping/` },
    { label: "Kitchen Island Wrapping", href: `${base}/kitchen-island-wrapping/` },
    { label: "Splashback Wrapping", href: `${base}/splashback-wrapping/` },
    { label: "Appliance Wrapping", href: `${base}/appliance-wrapping/` },
    { label: "Kitchen Door Wrapping", href: `${base}/kitchen-door-wrapping/` },
    { label: "Kitchen Wrapping Quote", href: `${base}/kitchen-wrapping-quote/` },
    { label: "Wrap Visualiser", href: `${base}/wrap-visualiser/` },
    { label: "Cost Guide", href: `${base}/kitchen-wrapping-cost/` },
    { label: "Worktop Wrapping", href: `${base}/worktop-wrapping/` },
    { label: "Bathroom Cabinet Wrapping", href: `${base}/bathroom-cabinet-wrapping/` },
    { label: "Bedroom Wardrobe Wrapping", href: `${base}/bedroom-wardrobe-wrapping/` },
    { label: "Furniture Wrapping", href: `${base}/furniture-wrapping/` },
    { label: "Vinyl Finishes & Samples", href: `${base}/architectural-vinyl-finishes/` },
    { label: "Window Film", href: `${base}/window-film/` },
  ] as const,
  /** Dropdown: commercial architectural wrapping */
  commercial: [
    { label: "Architectural Wrapping", href: `${base}/architectural-vinyl-film/` },
    { label: "Retail Counters & Fixtures", href: `${base}/architectural-wrap-retail/` },
    { label: "Hotels", href: `${base}/architectural-wrap-hotels/` },
    { label: "Offices", href: `${base}/architectural-wrap-offices/` },
    { label: "Restaurants & Pubs", href: `${base}/architectural-wrap-restaurants/` },
    { label: "Projects", href: `${base}/projects/` },
    { label: "For Contractors", href: `${base}/architectural-vinyl-film/#contractors` },
    { label: "Commercial Graphics", href: `${base}/commercial-installation/` },
    { label: "White-label Install", href: `${base}/white-label-graphics-installation/` },
  ] as const,
  /** Single links between dropdowns */
  main: [
    { label: "Gallery", href: `${base}/gallery/` },
    { label: "Contact", href: `${base}/contact/` },
  ] as const,
  /** Dropdown: about / info */
  about: [
    { label: "Our Process", href: `${base}/our-process/` },
    { label: "FAQ", href: `${base}/faq/` },
    { label: "Blog", href: `${base}/blog/` },
    { label: "About", href: `${base}/about/` },
    { label: "Kitchen Wrapping Training", href: `${base}/kitchen-wrapping-training/` },
  ] as const,
  locations: siteConfig.areas.map((city) => ({
    label: city,
    href: `${base}/kitchen-wrapping-${city.toLowerCase()}/`,
  })),
};
