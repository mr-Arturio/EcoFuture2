# Decisions

Status values: approved, proposed, deferred.

## Approved

- Keep a simple stack: Next.js, TypeScript, Tailwind, next-intl. No CMS, database, or auth.
- Use Next.js 16 `src/proxy.ts`, not `middleware.ts`.
- Static generation without `output: "export"`.
- Cache Components and Partial Prefetching stay off in Phase 1 so catalogue routes remain fully static. The create-next-app scaffold had enabled them.
- Ukrainian default, unprefixed. English under `/en/`. No automatic locale redirects. No locale cookie.
- Preserve `/shop/`, product URLs, category URLs, and trailing slashes.
- Nav label is Product Catalogue; URL stays `/shop/`.
- Public brand is EcoFuture only until legal naming is confirmed.
- Do not publish the second phone or price-list legal entity yet.
- Do not copy the 2026 DOCX into `public/downloads/` until it is confirmed for shipping.
- Phase 1 is foundation only. No final homepage design.
- Project-level Emil Kowalski skills in `.agents/skills`, copied because git `symlinks=false`.

## Proposed

- Contact page URL `/contact/`
- 308 `/contact-us/` → `/contact/` and `/store/` → `/shop/`
- 410 for cart, checkout, account, and empty leftover pages
- 404 for `/about-us/` until a real about page exists
- Remote WordPress images during Phase 1
- PDF as the future public price-list format

## Deferred

- Contact-form email provider and destination inbox
- Whether lids, certifications, partner logos, and homepage manufacturing claims are current
- GitHub remote and Vercel project
- Production indexing
