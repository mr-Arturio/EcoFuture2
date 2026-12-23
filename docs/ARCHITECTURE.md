# Architecture

## Stack

Next.js App Router, TypeScript, Tailwind, next-intl. No CMS, database, or auth.

Rendering target: static generation of locale, catalogue, category, and product routes. `output: "export"` is not used, so later Route Handlers remain possible for the contact form. Cache Components and Partial Prefetching are off in Phase 1.

## Request flow

1. `src/proxy.ts` handles leftover 410s, confirmed redirects, then next-intl locale routing.
2. `src/app/[locale]/` renders the page.
3. Page copy comes from `messages/{locale}.json`.
4. Catalogue data comes from `src/content/`.

## i18n

- Locales: `uk`, `en`
- Default: `uk`
- Prefix: `as-needed`
- Detection: off
- Locale cookie: off
- next-intl alternate Link headers: off; metadata owns canonical and hreflang

## SEO

- `trailingSlash: true`
- Canonical host assumption: `https://www.ecofuture.com.ua`
- Indexing controlled by `SITE_INDEXING`
- Sitemap stays empty until indexing is enabled

## Content

Typed TypeScript modules, not MDX or a CMS. Product IDs are the WooCommerce IDs. Slugs are the decoded live slugs.

## Images

Phase 1 allows remote images from `www.ecofuture.com.ua/wp-content/uploads/`. Local copies come later.

## Contact form

Planned later as a Route Handler with server validation, honeypot, and rate limiting. Email provider is undecided. No credentials in the client bundle.
