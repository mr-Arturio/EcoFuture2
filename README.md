# EcoFuture

Bilingual marketing and catalogue site for EcoFuture, a Ukrainian paper-cup manufacturer. This repository replaces the current WordPress/WooCommerce site. Production at [https://www.ecofuture.com.ua/](https://www.ecofuture.com.ua/) is unchanged.

Phase 1 is discovery and initialization only: stack, inventory, tokens, i18n shells, and documentation. The homepage is not designed yet.

## Stack

- Next.js 16.5.3, React 19.3.1, TypeScript 5.9.3
- Tailwind CSS 4.3.3
- next-intl 4.17.4
- Playwright, ESLint, Prettier

Node `>=20.9.0`.

## Local development

```bash
npm install
npm run dev
```

- Ukrainian: [http://localhost:3000/](http://localhost:3000/)
- English: [http://localhost:3000/en/](http://localhost:3000/en/)

Copy `.env.example` if you need to override the public site URL. Keep `SITE_INDEXING=false` until launch.

## Scripts

| Command             | Purpose                    |
| ------------------- | -------------------------- |
| `npm run dev`       | Development server         |
| `npm run build`     | Production build           |
| `npm run start`     | Serve the production build |
| `npm run lint`      | ESLint                     |
| `npm run typecheck` | TypeScript                 |
| `npm run format`    | Prettier write             |
| `npm run test:e2e`  | Playwright smoke tests     |

## Project notes

- Content is typed files in `src/content/`. There is no CMS, database, cart, or auth.
- Ukrainian URLs are unprefixed. English URLs use `/en/`.
- Existing catalogue paths and trailing slashes are preserved.
- Design skills from Emil Kowalski live in `.agents/skills/`.

See `docs/` for requirements, architecture, SEO migration, and the work log.
