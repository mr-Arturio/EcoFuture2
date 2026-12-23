# AI work log

## 2026-12-22 — Phase 1 plan step 2 recheck

Rechecked design-skill installation for Cursor.

- `npx skills list` still shows the 16 prioritized skills
- Each skill has `.agents/skills/<name>/SKILL.md`
- Usage remains documented in `AGENTS.md`; `DESIGN.md` now lists the same skill groups

## 2026-12-22 — Phase 1 discovery and initialization

Implemented the Phase 1 foundation in the existing EcoFuture repo.

- Initialized Next.js 16.5.3, React 19.3.1, TypeScript 5.9.3, Tailwind 4.3.3, next-intl 4.17.4, ESLint, Prettier, and Playwright
- Installed 16 Emil Kowalski skills into `.agents/skills` and confirmed Cursor discovery
- Audited the live WordPress/WooCommerce site and wrote `docs/CONTENT-INVENTORY.md` and `docs/SEO-MIGRATION.md`
- Added tokens, Manrope, bilingual shells, language switching, typed catalogue data, and SEO stubs
- Left production and deploy untouched. Did not create a commit in this session.

### Verification

- `npm run lint` passed
- `npm run typecheck` passed
- `npm run build` passed: locale, catalogue, category, and product routes prerendered as SSG
- `npm run test:e2e` passed: 5 Playwright smoke tests
- `/` renders Ukrainian; `/en/` renders English
- Language switching keeps `/shop/`, category, and product paths
- `robots.txt` disallows crawling while `SITE_INDEXING` is not `true`

### Notes

- Cache Components from the scaffold were turned off so Phase 1 routes stay fully static
- `next/root-params` is not used in `src/i18n/request.ts` because sitemap generation runs outside the `[locale]` segment
- The 2026 price list was not copied into `public/downloads/`
