# Project requirements

## Goal

Replace the WordPress/WooCommerce catalogue at `https://www.ecofuture.com.ua/` with a fast bilingual Next.js site. Phase 1 initializes the project and records the live-site inventory. It does not launch or redesign the homepage.

## In scope for the product

- Ukrainian default site and English secondary site
- Catalogue of cups, plates, and picnic sets
- Product and category pages on the current URL structure
- Contact details and a later contact form
- Downloadable price list after the file is confirmed
- SEO preservation for indexed URLs

## Out of scope

- Cart, checkout, accounts, payments
- CMS, database, authentication
- Production deploy in Phase 1
- Invented product data or AI product photography

## Content rules

- Publish only verified facts
- Keep public brand as EcoFuture until legal naming is confirmed
- Flag incomplete specs instead of filling them
- Keep unfinished environments noindex

## Quality bar

- TypeScript strict
- Lint, typecheck, production build, Playwright smoke tests
- Accessible contrast, focus, and reduced motion
- Static generation for catalogue pages
