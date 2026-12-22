# National Dispatching — Astro site

Astro 7 + Tailwind v4 site whose layouts follow the hellogravel.com template, with copy, links and images from
nationaldispatching.com. Everything it needs (code, data, images, fonts) lives in this folder.

```bash
npm install
npm run dev       # http://localhost:4321 (next free port if taken)
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
npm run check     # type-check .astro and .tsx files
```

On Windows PowerShell, use `npm.cmd` if script execution is disabled (`npm.cmd run dev`).

## Pages

| Route | What it is |
|---|---|
| `/` | Template listing: previews of the three homepages (`public/images/templates/`) |
| `/home1` | Homepage; the logo and every "Home" link on the site point here |
| `/home2`, `/home2/privacy` | Second homepage design and its privacy page |
| `/home3` | Third homepage design: public.com's layout and motion with National Dispatching content |
| `/equipment`, `/equipment/[category]` | All equipment and the 9 categories (reference "Our Materials" listing) |
| `/products/[slug]` | 89 product pages (reference product page) |
| `/services/[slug]` | Rentals, Materials, Trucking, Subcontracting, Procurement & Dispatching |
| `/about-us`, `/locations`, `/contact-us` | Reference About, Locations and Contact layouts |
| `/blog`, `/blog/page/[n]`, `/blog/[slug]` | 134 articles (reference guides index and article) |
| `/search?q=` | Site search over equipment, categories, services and articles (runs in the browser) |
| `/cart`, `/checkout` | Full cart and checkout; the mini cart drawer opens from the header |

Every route is prerendered to static HTML at build time, so `dist/` can be hosted on any static host.

## How it's built

- `src/pages/` — one `.astro` file per route; dynamic routes list their pages in `getStaticPaths`.
- `src/layouts/Site.astro` — the original site's `<head>`, fonts, global CSS and scroll-reveal script.
  `src/layouts/Home2.astro` — the /home2 design's own fonts, CSS, smooth scroll, cursor and privacy note.
  `src/layouts/Home3.astro` — the /home3 design's fonts and `src/styles/home3.css`. public.com's own fonts (Denton,
  licensed from Peregrin Studio; Invest Pro, Public's own) aren't included: Newsreader and Inter Tight stand in, tuned
  against them, and body text is Inter as on public.com. With a Denton web licence, see the note at the top of home3.css.
  The designs' global styles never load on the same page.
- `src/components/*.astro` — page sections that only render HTML (home page, equipment listing, blog index, …).
- `src/components/*.tsx` — React components. Interactive ones are hydrated as islands with `client:load`
  (header and mini cart, quote forms, hero and product galleries, rental estimator, add to cart, coverage map,
  cart and checkout, contact form, search results, everything on /home2). The rest are rendered to plain HTML at build
  time and ship no JavaScript.
- Astro wraps each island in an `<astro-island>` element with `display: contents`. A parent that spaces its direct
  children (`space-y-*`, `divide-*`) can't space an island, so give the island its own wrapper `<div>` there
  (see the Add to Cart box in `src/pages/products/[slug].astro`).
- In `.astro` templates, inline style numbers need units (`minWidth: "640px"`, not `640`): Astro doesn't add `px`
  the way React does.

## Cart

The cart lives in the visitor's browser (`localStorage`, `src/lib/cart.ts`). Checkout opens the visitor's email app with
the order addressed to dispatch@nationaldispatching.com; there is no payment or order backend.

## Content

- `src/lib/data/catalog.json`, `blog.json`, `services.json` — scraped data (rates, overviews, articles, service cards).
- `src/lib/content.ts` — contact details, menus, reviews, FAQ, states; reads the catalog.
- `src/lib/products.ts` — product-page copy per lift type and per category, REP®, FAQ.
- `src/lib/pages.ts` — Procurement and About page copy.
- `src/lib/home2/site.ts` — /home2 copy; its components are in `src/components/home2/`, images in `public/images/home2/`.
- `src/lib/home3/site.ts` — /home3 copy, menus and preview data; the page is `src/pages/home3/index.astro` (plain HTML
  plus one small script), its two components are in `src/components/home3/`.
- `public/images/` — images downloaded from nationaldispatching.com (`catalog/`, `blog/`, `services/`, `about/`).

Refresh scraped content (prices, new products, new posts), then rebuild:

```bash
python scripts/scrape_catalog.py . .cache/nd
python scripts/scrape_site.py . .cache/nd
```

Logins and the per-state location pages link out to the live site.
