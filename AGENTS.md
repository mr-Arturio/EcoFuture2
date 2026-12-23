<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# EcoFuture agent notes

Work only in this repository. Do not edit the live WordPress site, deploy, or add a git remote unless asked.

## Product rules

- Public brand is EcoFuture. Do not publish `ТОВ «УНАВА ФАСТ»` or `0681270146` until confirmed.
- Copy only verified facts. Do not invent specs, prices, certifications, partner logos, lids, or environmental claims.
- Do not show WooCommerce placeholder prices.
- Keep Ukrainian as the default unprefixed locale. English lives under `/en/`.
- Keep `/shop/`, `/product/{slug}/`, `/product-category/.../`, and trailing slashes.
- Unfinished, local, and preview environments stay noindex.

## Code map

- `src/app/[locale]/` — routes
- `src/i18n/` — next-intl routing
- `src/proxy.ts` — locale proxy, leftover 410s, and confirmed redirects
- `src/content/` — company, categories, products
- `messages/` — UI chrome
- `docs/` — requirements, inventory, decisions, work log

## Design skills

Project skills are installed in `.agents/skills/` for Cursor. Read the matching `SKILL.md` before UI, layout, or motion work.

Use these first:

- `emil-design-eng`, `apple-design`, `ui-research`, `learn-taste` — visual direction
- `prototype`, `break-ui`, `interrupt-ui`, `fix-layout-shift` — layout and interaction checks
- `animate`, `choreograph`, `animation-performance`, `find-animation-opportunities`, `review-animations`, `improve-animations`, `remove-animations` — motion, only when CSS is not enough
- `mobile-native` — only if a later phase needs native-like mobile patterns

Phase 1 is tokens and shells. Do not invent the final homepage look here.

## Verification

Run `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run test:e2e` after meaningful changes. Update `docs/AI-WORK-LOG.md` at the end of a session, newest entry first.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
