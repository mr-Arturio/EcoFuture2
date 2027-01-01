# Decisions

Status values: approved, proposed, deferred.

## Approved

- Keep a simple stack: Next.js, TypeScript, Tailwind, next-intl. No CMS, database, or auth.
- Use Next.js 16 `src/proxy.ts`, not `middleware.ts`.
- Static generation without `output: "export"`.
- Cache Components and Partial Prefetching stay off in Phase 1 so catalogue routes remain fully static. The create-next-app scaffold had enabled them.
- Ukrainian default, unprefixed. English under `/en/`. No automatic locale redirects. No locale cookie.
- Preserve `/shop/`, product URLs, category URLs, and trailing slashes during Phase 1 and Phase 2 exploration.
- Nav label is Product Catalogue; URL stays `/shop/` until a replacement URL and 301 are chosen.
- Public brand is EcoFuture.
- Publish the legal name `ТОВ «УНАВА ФАСТ»`.
- Publish the second phone `0681270146`.
- Lids, printing, certifications, partner logos, and homepage manufacturing claims are current. Use only wording and assets already present on the live site. Do not invent missing certificate names, partner names, MOQ numbers, or lid SKUs.
- Ignore the missing-versus-unpublished blank-spec question for now. Leave incomplete spec labels as they are.
- Contact-form destination inbox is `ecofutureukr@gmail.com`.
- Do not copy the 2026 DOCX into `public/downloads/` until a later price-list decision.
- Phase 1 is foundation only. No final homepage design.
- Phase 2 explored isolated Vibrant Natural Premium + Modern Glass concepts.
- Balanced was the production layout after Phase 2. The later WordPress-led rebuild replaced that editorial production layout.
- Production pages keep the live product lines, URLs, and verified copy, with a modern UI rather than a WordPress template look. Live WordPress stays untouched.
- Keep `/shop/` as the catalogue URL until a replacement URL and 301 are chosen.
- Show a price-list button now. Add the file to `public/downloads/` later. Do not invent a download URL before the file exists.
- Project-level Emil Kowalski skills in `.agents/skills`, copied because git `symlinks=false`.

## Proposed

- Contact page URL `/contact/`
- 308 `/contact-us/` → `/contact/` and `/store/` → `/shop/`
- 410 for cart, checkout, account, and empty leftover pages
- 404 for `/about-us/` until a real about page exists
- Vibrant Natural Premium + Modern Glass as the combined visual direction
- Complementary terracotta, golden ochre, and moss accents, with collection colours used in storytelling

## Deferred

- Contact-form email provider
- Price-list format and PDF shipping
- Replacement catalogue URL for `/shop/` and the `/shop/` 301
- GitHub remote and Vercel project
- Production indexing
