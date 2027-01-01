# Development plan

## Phase 1 — Discovery and initialization

Done in this phase:

- Next.js app, i18n shells, tokens, docs, inventory, smoke tests

## Phase 2 — Design direction

Exploration complete. Balanced was promoted, then rejected as thinner than the live product lines. Production keeps those product lines with a modern UI. Indexing and deploy remain later.

- Wrote `docs/DESIGN-RESEARCH.md`
- Built isolated Natural-led, Balanced, and Modern-led prototypes under `/prototypes/`
- Reviewed the concepts at 360, 390, 768, 1024, and 1440px in Ukrainian and English
- Refined the three prototypes toward Vibrant Natural Premium + Modern Glass after visual feedback
- Chose Natural-led and Balanced, retired Modern-led, and built an isolated Hybrid prototype
- Chose Balanced as the remaining prototype, retired Natural-led and Hybrid, and polished the Balanced homepage, catalogue, and product pages
- Recorded confirmed business decisions in `docs/DECISIONS.md` and `docs/CONTENT-INVENTORY.md`
- Captured hybrid review artifacts in `docs/hybrid-review/`

Still open after the production rebuild:

- Choose the replacement catalogue URL for `/shop/` before a later catalogue URL change
- Add the price-list file to `public/downloads/`
- Contact form and email provider

## Phase 3 — Catalogue and content

- Complete product copy after spec confirmation
- Price-list file, once supplied
- Homepage About section is published from the live copy

## Phase 4 — Contact and launch prep

- Contact form and email provider
- Redirects rechecked against Search Console
- Indexing, sitemap, production host

## Phase 5 — Launch

- Production deploy only after review
- WordPress cutover and monitoring
