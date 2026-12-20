# Commercial architectural wrapping — change log

Baseline from Google Search Console export dated 14 December 2026.
Period covered: 13 September 2026 – 12 December 2026 (last 3 months).
Source ZIP: `https___www.wrpx.co.uk_-Performance-on-Search-2026-12-14.zip`.

## Pause automation

`wrpx-daily-seo` (Sunday ~20:00 UTC) — **paused by owner on 2026-12-16.** No new programmatic city pages while we improve existing commercial routes.

## Baseline — target pages

| Route | Clicks | Impressions | CTR | Avg position |
|---|---:|---:|---:|---:|
| `/architectural-wrap-retail/` | 13 | 252 | 5.16% | 12.61 |
| `/architectural-wrap-hotels/` | 4 | 394 | 1.02% | 11.84 |
| `/architectural-wrap-offices/` | 4 | 339 | 1.18% | 12.53 |
| `/architectural-wrap-restaurants/` | 4 | 274 | 1.46% | 9.78 |
| `/architectural-vinyl-film/` | 1 | 147 | 0.68% | 19.03 |

Site-wide in the same period: **931 clicks**, **53,569 impressions**.
Domestic/kitchen pages drove most clicks (~508). Architectural wrap cluster ~85 clicks across 133 URLs.

## Baseline — indexing (Search Console, last update 11 Dec 2026)

Indexed: **471**. Not indexed: **228**.

| Reason | Pages | Meaning |
|---|---:|---|
| Crawled – currently not indexed | 110 (rising) | Google read the page and chose not to show it. Usually thin/duplicate pages |
| Discovered – currently not indexed | 108 | Google knows the URL but hasn't bothered crawling it yet |
| Alternative page with proper canonical tag | 6 | Expected (duplicate URL pointing to the main version) |
| Excluded by 'noindex' tag | 4 | Expected (private / unreleased pages) |
| Redirect error | 0 | Previously an issue, now fixed |

Hospitality query `reliable furniture wrap installers for hospitality`: 150 impressions, 0 clicks, avg position 3.4. Burst ~28 Oct–20 Nov 2026, zero since ~22 Nov. Likely a short-lived/tool-generated query, not ongoing demand.

## Baseline — notable queries (incomplete Queries.csv sample)

| Query | Impressions | Clicks | Avg position |
|---|---:|---:|---:|
| reliable furniture wrap installers for hospitality | 154 | 0 | 3.49 |
| architectural wrapping | 134 | 0 | 55.77 |
| architectural vinyl wrap | 103 | 0 | 43.15 |
| architectural wrap | 90 | 0 | 53.60 |
| office furniture vinyl wrapping lichfield | 37 | 0 | 6.57 |
| hotel wrapping | 10 | 0 | 14.40 |
| reception desk wrapping uk | 9 | 0 | 47.78 |

**Note:** Separate page/query exports do not prove which URL ranked for a query. Check page-filtered queries in Search Console before attributing the hospitality phrase.

## Changes

### 2026-12-14 — Commercial growth batch (this plan)

| Page / area | Intent family | Evidence used | Change |
|---|---|---|---|
| Automation pause (manual) | — | Plan step 1 | User pauses `wrpx-daily-seo` in Cursor → Automations |
| `/projects/` + case studies | Project proof | Post Office + Dropbox (Hollingwood Oct 30, London bar Dec 7) | Projects index + 3 commercial case studies |
| `/architectural-wrap-retail/` | R1 retail counters | GSC retail traction; Post Office | Counter/fixture focus, buyer Qs, title test |
| `/architectural-wrap-hotels/` | H1–H3 hospitality | GSC hospitality signal; file 07 | Furniture/reception content + objections |
| `/architectural-wrap-restaurants/` | H4–H5 pubs | Hollingwood / Box Construction | Pub/bar/washroom proof (accurate labelling) |
| `/architectural-wrap-offices/` | O1–O3 offices | GSC reception/office signals | Reception/fitted furniture emphasis |
| `/architectural-vinyl-film/` | O5 / hub | Broad architectural queries | Main commercial hub + `#contractors` section |
| `/architectural-vinyl-finishes/` | Intent split | Indexing recovery notes | Retitle away from competing “architectural” install intent |
| Nav / footer / home / schema | Discoverability | Site audit | Commercial menu, footer, home strip, schema Offer |
| `QuoteForm` + lead email | Conversion | File 07 contractor questions | Business-only enquiry fields |

#### Project details confirmed by owner (2026-12-16)

- Dropbox "30.10.26" = Hollingwood pub washrooms, with Box Construction (Chesterfield area).
- Dropbox "07.12 26" = London hospitality bar counter.
- OK to name Box Construction and the Post Office on the site. All imported photos approved.
- Dropbox "leicester" = The Grand Hotel, Leicester, lift interior (confirmed 2026-12-16). Wall panels, ceiling and button panel wrapped. Done as a subcontractor; the contractor is not named. OK to name the hotel. Do not state the number of lifts on the site.

### 2026-12-16 — Commercial hub redesign and Grand Hotel project

| Page / area | Change |
|---|---|
| `/architectural-vinyl-film/` | Redesigned in the kitchen page's style: concept reception hero (labelled "Concept image"), stats, project cards, interactive Cover Styl sample viewer (WhatsApp "Request this sample"), sample books with covers, visualiser band, sectors, process, contractors, FAQ with FAQPage schema |
| `/projects/grand-hotel-lift-wrap-leicester/` | New case study: 10 photos chosen from 39 (blurry, duplicate and ceiling-only shots dropped) |
| `/architectural-wrap-hotels/` | Grand Hotel lift is now the main hotel proof; lift interiors added to surfaces and FAQ |
| `/projects/`, sitemap | Grand Hotel added |
| `/gallery/` | Removed the 4 unnamed "Leicester lift interior" photos added on 2026-12-20 (same lift as the Grand Hotel job, so it no longer appears twice) |
| `/projects/` | Doncaster reverse vending machine project added to the list |

#### Search Console check still needed (user)

For the query `reliable furniture wrap installers for hospitality` (154 impressions, 0 clicks, avg position 3.49):

1. Open [Google Search Console](https://search.google.com/search-console) for wrpx.co.uk.
2. Performance → Search results → + New → Query → Exact → paste that phrase.
3. Open the **Pages** tab for that filtered query and note which URL ranked.
4. Open the live Google result for that query and note title/description.
5. Record the URL here before further title-only experiments.

### 2026-12-16 — /locations/ duplicate pages: 301 redirects

The `/locations/{city}/{service}/` pages duplicated the hand-written city pages, and many sat in "Crawled / Discovered – not indexed". Rule: redirect only where the destination clearly serves the same search intent, and only pages with **0 clicks** in the 3-month GSC export.

How it is set up:

- One list in `lib/location-redirects.ts` drives everything: the redirects in `next.config.ts` (permanent `301`, both with and without the trailing slash), removal from `app/sitemap.ts`, and internal links (they now point straight at the destination).
- Each old URL maps to exactly one destination, and every destination returns 200 (no chains). This includes visits to `wrpx.co.uk` without "www", which go straight to the www destination in one hop. Tested locally on 2026-12-16: all 55 correct in all 4 variants (www and apex, with and without the trailing slash).
- The city links on `/worktop-wrapping/`, `/window-film/` and `/commercial-installation/` now point at the hand-written city pages. On `/architectural-vinyl-film/` the city links are now plain text, because each one would have redirected back to the same page.
- `/locations/` and the `/locations/{city}/` hubs stay live. Their links now go straight to the destinations.
- Cupboard-door pages go to the kitchen city page: the cupboard content was kitchen cupboard doors, which the kitchen city pages cover. Reverse this if you disagree.
- All 10 architectural city pages go to the one hub (`/architectural-vinyl-film/`), which covers Yorkshire and the East Midlands. These include Wakefield and Bradford.

#### Live redirects (55)

The first 51 had zero clicks. The last 4 had clicks and were approved by the owner on 2026-12-16.

| Old URL | New URL |
| --- | --- |
| `/locations/sheffield/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-sheffield/` |
| `/locations/barnsley/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-barnsley/` |
| `/locations/leeds/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-leeds/` |
| `/locations/huddersfield/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-huddersfield/` |
| `/locations/chesterfield/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-chesterfield/` |
| `/locations/wakefield/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-wakefield/` |
| `/locations/bradford/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-bradford/` |
| `/locations/nottingham/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-nottingham/` |
| `/locations/sheffield/worktop-vinyl-wrapping/` | `/worktop-wrapping-sheffield/` |
| `/locations/doncaster/worktop-vinyl-wrapping/` | `/worktop-wrapping-doncaster/` |
| `/locations/rotherham/worktop-vinyl-wrapping/` | `/worktop-wrapping-rotherham/` |
| `/locations/barnsley/worktop-vinyl-wrapping/` | `/worktop-wrapping-barnsley/` |
| `/locations/leeds/worktop-vinyl-wrapping/` | `/worktop-wrapping-leeds/` |
| `/locations/huddersfield/worktop-vinyl-wrapping/` | `/worktop-wrapping-huddersfield/` |
| `/locations/chesterfield/worktop-vinyl-wrapping/` | `/worktop-wrapping-chesterfield/` |
| `/locations/doncaster/cupboard-door-wrapping/` | `/kitchen-wrapping-doncaster/` |
| `/locations/rotherham/cupboard-door-wrapping/` | `/kitchen-wrapping-rotherham/` |
| `/locations/barnsley/cupboard-door-wrapping/` | `/kitchen-wrapping-barnsley/` |
| `/locations/leeds/cupboard-door-wrapping/` | `/kitchen-wrapping-leeds/` |
| `/locations/huddersfield/cupboard-door-wrapping/` | `/kitchen-wrapping-huddersfield/` |
| `/locations/chesterfield/cupboard-door-wrapping/` | `/kitchen-wrapping-chesterfield/` |
| `/locations/wakefield/cupboard-door-wrapping/` | `/kitchen-wrapping-wakefield/` |
| `/locations/bradford/cupboard-door-wrapping/` | `/kitchen-wrapping-bradford/` |
| `/locations/nottingham/cupboard-door-wrapping/` | `/kitchen-wrapping-nottingham/` |
| `/locations/sheffield/window-film-installation/` | `/window-film/window-film-sheffield/` |
| `/locations/doncaster/window-film-installation/` | `/window-film/window-film-doncaster/` |
| `/locations/rotherham/window-film-installation/` | `/window-film/window-film-rotherham/` |
| `/locations/barnsley/window-film-installation/` | `/window-film/window-film-barnsley/` |
| `/locations/leeds/window-film-installation/` | `/window-film/window-film-leeds/` |
| `/locations/huddersfield/window-film-installation/` | `/window-film/window-film-huddersfield/` |
| `/locations/chesterfield/window-film-installation/` | `/window-film/window-film-chesterfield/` |
| `/locations/wakefield/window-film-installation/` | `/window-film/window-film-wakefield/` |
| `/locations/bradford/window-film-installation/` | `/window-film/window-film-bradford/` |
| `/locations/sheffield/commercial-vinyl-graphics/` | `/commercial-installation-sheffield/` |
| `/locations/doncaster/commercial-vinyl-graphics/` | `/commercial-installation-doncaster/` |
| `/locations/rotherham/commercial-vinyl-graphics/` | `/commercial-installation-rotherham/` |
| `/locations/barnsley/commercial-vinyl-graphics/` | `/commercial-installation-barnsley/` |
| `/locations/leeds/commercial-vinyl-graphics/` | `/commercial-installation-leeds/` |
| `/locations/huddersfield/commercial-vinyl-graphics/` | `/commercial-installation-huddersfield/` |
| `/locations/chesterfield/commercial-vinyl-graphics/` | `/commercial-installation-chesterfield/` |
| `/locations/nottingham/commercial-vinyl-graphics/` | `/commercial-installation-nottingham/` |
| `/locations/sheffield/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/doncaster/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/rotherham/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/barnsley/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/leeds/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/huddersfield/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/chesterfield/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/wakefield/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/bradford/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/nottingham/architectural-vinyl-film/` | `/architectural-vinyl-film/` |
| `/locations/rotherham/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-rotherham/` |
| `/locations/doncaster/kitchen-vinyl-wrapping/` | `/kitchen-wrapping-doncaster/` |
| `/locations/nottingham/window-film-installation/` | `/window-film/window-film-nottingham/` |
| `/locations/sheffield/cupboard-door-wrapping/` | `/kitchen-wrapping-sheffield/` |

#### Pages with clicks: owner decisions (2026-12-16)

| URL | Clicks (3 mo) | Decision |
| --- | --- | --- |
| `/locations/rotherham/kitchen-vinyl-wrapping/` | 6 | Redirected (in the table above) |
| `/locations/nottingham/window-film-installation/` | 3 | Redirected |
| `/locations/sheffield/cupboard-door-wrapping/` | 1 | Redirected |
| `/locations/doncaster/kitchen-vinyl-wrapping/` | 1 | Redirected |
| `/locations/bradford/worktop-vinyl-wrapping/` | 11 | Kept live: no Bradford worktop page, and `/worktop-wrapping/` would lose the Bradford intent |
| `/locations/doncaster/` | 2 | Kept live as a city index page |
| `/locations/bradford/` | 1 | Kept live as a city index page |

#### Left live, no redirect (no same-intent destination exists)

| URL | Reason |
| --- | --- |
| `/locations/wakefield/worktop-vinyl-wrapping/` | No Wakefield worktop page |
| `/locations/nottingham/worktop-vinyl-wrapping/` | No Nottingham worktop page |
| `/locations/wakefield/commercial-vinyl-graphics/` | No Wakefield commercial-installation page |
| `/locations/bradford/commercial-vinyl-graphics/` | No Bradford commercial-installation page |
| `/locations/` and the other 8 city hubs (`/locations/{city}/`) | Index pages listing all services; no single matching page |

These, plus Bradford worktop, stay live and stay in the sitemap.

## How to measure (after ~28 days)

Compare equal-length periods for the five target pages and the queries above: impressions, clicks, CTR, position, plus qualified commercial enquiries. For very small query samples, allow a longer window. Do not claim causation from a single change.
