import { siteConfig } from "./site-config";

/**
 * Homepage hero layout switch.
 * - true  = immersive Washington-style photo hero (new)
 * - false = classic before/after slider hero (backup / revert)
 *
 * Flip this to false if you want the old hero back instantly.
 */
export const useImmersiveHero = true;

/**
 * HERO PHOTO SWITCH: change the word in quotes and save. Nothing else to touch.
 * - "navy"     = navy + marble kitchen, Rotherham (being tested)
 * - "dining"   = open-plan cream kitchen + dining photo
 * - "original" = original dark kitchen hero
 */
const heroPhoto: "navy" | "dining" | "original" = "navy";

const originalHeroDesktop = {
  src: "/images/hero-immersive-kitchen-v2.jpg",
  alt: "Modern dark kitchen with light stone island and warm under-cabinet lighting",
  width: 1024,
  height: 576,
} as const;

const originalHeroMobile = {
  src: "/images/hero-immersive-kitchen-mobile.jpg",
  alt: "Modern dark kitchen with light stone island — mobile view",
  width: 576,
  height: 1024,
} as const;

const testHeroDesktop = {
  src: "/images/hero-test-dining-kitchen-dark.jpg",
  alt: "Open-plan kitchen and dining area with cream wrapped units and marble-effect floor",
  width: 1024,
  height: 576,
} as const;

/** For the test, phones use the same photo (cropped to fit portrait). */
const testHeroMobile = {
  src: "/images/hero-test-dining-kitchen-dark.jpg",
  alt: "Open-plan kitchen and dining area with cream wrapped units — mobile view",
  width: 1024,
  height: 576,
} as const;

/** Same photo on computers and phones; phones crop in on the middle. */
const navyHero = {
  src: "/images/kitchen-wrap-navy-marble-rotherham/kitchen-wrap-navy-marble-rotherham-01.jpg",
  alt: "Navy blue wrapped kitchen with marble-effect worktops and island in Rotherham",
  width: 2000,
  height: 1500,
} as const;

const heroPhotos = {
  navy: { desktop: navyHero, mobile: navyHero },
  dining: { desktop: testHeroDesktop, mobile: testHeroMobile },
  original: { desktop: originalHeroDesktop, mobile: originalHeroMobile },
} as const;

export const immersiveHeroImage = heroPhotos[heroPhoto].desktop;

/** Portrait crop for phones — used only below the md breakpoint. */
export const immersiveHeroImageMobile = heroPhotos[heroPhoto].mobile;

export const heroImages = {
  before: {
    src: "/images/hero-before-2.png",
    alt: "Kitchen before vinyl wrapping — oak cabinets, South Yorkshire",
    width: 1717,
    height: 916,
  },
  after: {
    src: "/images/hero-after-2.png",
    alt: "Kitchen after vinyl wrapping — transformed finish, South Yorkshire",
    width: 1672,
    height: 941,
  },
} as const;

/** Locations cycled in the homepage hero subtitle. */
export const heroLocations = [
  "South Yorkshire",
  ...siteConfig.areas,
] as const;
