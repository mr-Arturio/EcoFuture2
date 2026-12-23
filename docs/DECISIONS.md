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
- Phase 2 explores three isolated Vibrant Natural Premium + Modern Glass concepts. Production pages stay the Phase 1 shells until a joint review.
- Project-level Emil Kowalski skills in `.agents/skills`, copied because git `symlinks=false`.

## Proposed

- Contact page URL `/contact/`
- 308 `/contact-us/` → `/contact/` and `/store/` → `/shop/`
- 410 for cart, checkout, account, and empty leftover pages
- 404 for `/about-us/` until a real about page exists
- Remote WordPress images during Phase 1 and Phase 2 prototypes, except partner logos copied locally because direct hotlinking was blocked in Chromium
- Vibrant Natural Premium + Modern Glass as the combined visual direction
- Complementary terracotta, golden ochre, and moss accents, with collection colours used in storytelling
- Balanced as the recommended Phase 2 concept, pending joint review
- Borrow Natural-led editorial type scale, collection colour rows, and Modern-led floating-pill proportions if Balanced is approved

## Deferred

- Contact-form email provider
- Price-list format and PDF shipping
- Replacement catalogue URL for `/shop/` and the `/shop/` 301
- GitHub remote and Vercel project
- Production indexing
- Final homepage, catalogue, and product implementation
