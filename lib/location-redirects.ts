/**
 * Old /locations/{city}/{service} pages that duplicated a proper hand-written page.
 * Used by next.config.ts (301 redirects), app/sitemap.ts (removed from the sitemap)
 * and internal links (so we never link to a URL that redirects).
 *
 * Keep this file free of "@/" imports: next.config.ts imports it directly.
 * Full old-to-new list lives in docs/seo-reports/commercial-change-log.md.
 */

export type LocationRedirect = { from: string; to: string };

// Cities missing from a list have no matching hand-written page, or the owner chose
// to keep the page live (see the change log), so they are not redirected.
const kitchenCities = ["sheffield", "doncaster", "rotherham", "barnsley", "leeds", "huddersfield", "chesterfield", "wakefield", "bradford", "nottingham"];
const worktopCities = ["sheffield", "doncaster", "rotherham", "barnsley", "leeds", "huddersfield", "chesterfield"];
const cupboardCities = ["sheffield", "doncaster", "rotherham", "barnsley", "leeds", "huddersfield", "chesterfield", "wakefield", "bradford", "nottingham"];
const windowFilmCities = ["sheffield", "doncaster", "rotherham", "barnsley", "leeds", "huddersfield", "chesterfield", "wakefield", "bradford", "nottingham"];
const commercialCities = ["sheffield", "doncaster", "rotherham", "barnsley", "leeds", "huddersfield", "chesterfield", "nottingham"];
const architecturalCities = ["sheffield", "doncaster", "rotherham", "barnsley", "leeds", "huddersfield", "chesterfield", "wakefield", "bradford", "nottingham"];

export const locationRedirects: LocationRedirect[] = [
  ...kitchenCities.map((c) => ({ from: `/locations/${c}/kitchen-vinyl-wrapping/`, to: `/kitchen-wrapping-${c}/` })),
  ...worktopCities.map((c) => ({ from: `/locations/${c}/worktop-vinyl-wrapping/`, to: `/worktop-wrapping-${c}/` })),
  ...cupboardCities.map((c) => ({ from: `/locations/${c}/cupboard-door-wrapping/`, to: `/kitchen-wrapping-${c}/` })),
  ...windowFilmCities.map((c) => ({ from: `/locations/${c}/window-film-installation/`, to: `/window-film/window-film-${c}/` })),
  ...commercialCities.map((c) => ({ from: `/locations/${c}/commercial-vinyl-graphics/`, to: `/commercial-installation-${c}/` })),
  ...architecturalCities.map((c) => ({ from: `/locations/${c}/architectural-vinyl-film/`, to: `/architectural-vinyl-film/` })),
];

const redirectMap = new Map(locationRedirects.map((r) => [r.from, r.to]));

/** Returns the final destination for an internal /locations link, so links never point at a redirect. */
export function resolveLocationHref(href: string): string {
  const withSlash = href.endsWith("/") ? href : `${href}/`;
  return redirectMap.get(withSlash) ?? withSlash;
}

export function isRedirectedLocationPath(path: string): boolean {
  const normalised = `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return redirectMap.has(normalised);
}
