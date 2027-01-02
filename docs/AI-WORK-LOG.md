# AI work log

## 2027-01-01 — About copy

The homepage About section now uses the shorter manufacturer copy, with a heading, subheading, labelled points, and a closing line in Ukrainian and English.

## 2027-01-01 — About benefit graphic

The About section now uses a high-resolution 2×2 benefit graphic in brand colours, with Ukrainian and English versions: leak proof, hot or cold drinks, BPA free, and eco-friendly. The four tiles have a slight corner radius to match the rest of the site.

## 2026-12-31 — Catalogue return and submenu close

Product pages now keep the catalogue URL in a `from` parameter, so “Back to catalogue” returns to the category or collection the visitor used. Related-product links keep that same return URL. The product submenu now opens and closes from its explicit state, so Escape and the toggle hide it even while the control is focused or hovered.

## 2026-12-31 — Unused image cleanup

Removed leftover review screenshots, the unused coffee-splash and About photos, and the default Next.js starter SVGs. Product, brand, partner, and current homepage images stayed in place.

## 2026-12-31 — Footer logo

The footer contact block now uses the same EcoFuture logo as the header.

## 2026-12-31 — Hours on two lines

Working hours now show Monday–Friday on the first line and Saturday on the next line in the footer, contact page, and prototype footer.

## 2026-12-31 — New products block

Restored the homepage New products section as one block with the four collection preview cards: Easter, Emotions, Fiesta, and Pixel. The two Year of the Horse cups are not shown on the homepage.

## 2026-12-31 — Modern homepage banner

Replaced the coffee-splash homepage banner with overlapping square product preview cards. The homepage now shows product photography for new items and the Easter, Emotions, Fiesta, and Pixel lines, instead of following the WordPress template layout.

- Banner uses Kraft, Pixel, and Emotions orange preview cards
- Cups, plates, and sets keep their square preview cards below the benefits
- Collection sections show the actual product photos
- Live heading, contact CTA, price-list button, URLs, and verified copy stay in place

## 2026-12-31 — Homepage preview images

Restored the square homepage category and collection preview images. A card layout rule had collapsed those photos to zero size.

- Category cards for cups, plates, and sets show their preview photos again
- Collection cards for Easter, Emotions, Fiesta, and Pixel show their preview photos again
- Contact map button stays a normal-sized control

## 2026-12-31 — WordPress-led rebuild

Rebuilt the Next.js production pages so they follow the live WordPress structure and product lines. Live WordPress was not changed. Indexing stayed off. Nothing was committed or deployed.

- Fixed the homepage `shortProductCaption` crash and made product names locale-safe
- Copied published homepage images into `public/home/`
- Restored the live header menu with a product submenu, UA/EN toggle, Viber, and price-list button
- Rebuilt the homepage in the live section order, including cups/plates/sets, Year of the Horse new products, Easter, Emotions, Fiesta, and Pixel
- Rebuilt `/shop/` and category pages as a category tree with counts and a full product grid
- Rebuilt product pages with a gallery, published specs, order phone, and related products
- Kept the contact form, Facebook, Instagram, and the price-list file unpublished

### Verification

- Reviewed homepage, catalogue, cups/plates/sets categories, kraft cup, Year of the Horse cup, contact, header, product submenu, mobile menu, and footer
- Checked 360, 390, 768, 1024, and 1440px in Ukrainian and English
- Product photos stay fully visible with contain framing
- Catalogue category tree, category URLs, collection query filters, language switching, and header fit were checked
- Viewport sweep found no horizontal overflow
- `npm run lint` passed
- `npm run typecheck` passed
- `npm run build` passed: 125 static pages
- `npm run test:e2e` passed: 11 Playwright tests
- Production pages remain `noindex` while `SITE_INDEXING` is not `true`

## 2026-12-28 — Production Balanced build

Replaced the Phase 1 production shells with the Balanced site. Indexing stayed off. Nothing was deployed, and live WordPress was not changed.

- Moved Balanced header and footer onto `/`, `/shop/`, product, category, and contact pages
- Added About navigation, a homepage About section from the live copy, and a price-list button
- Rebuilt the catalogue as a filter rail plus an even product grid, without the cropped mosaic
- Copied published product and lids images into `public/products/`
- Left the contact form, Facebook, Instagram, and the price-list file unpublished
- Did not commit or deploy

### Verification

- Reviewed homepage, About, catalogue, plates category, kraft cup, kraft plate, contact, header, mobile menu, and footer
- Checked 360, 390, 768, 1024, and 1440px in Ukrainian and English
- Product photos stay fully visible with contain framing
- Catalogue filters, category URLs, collection query filters, language switching, keyboard skip link, overflow, 200% zoom, and reduced motion were checked
- `npm run lint` passed
- `npm run typecheck` passed
- `npm run build` passed: 125 static pages
- `npm run test:e2e` passed: 11 Playwright tests
- Local production `npm run start` checked on port 3001
- Production pages remain `noindex` while `SITE_INDEXING` is not `true`

## 2026-12-26 — Balanced finishing pass

Refined the Balanced prototype for visual review. Production pages were not replaced.

- Tightened header controls, kept Viber on the published phone, and hid Facebook and Instagram until real destinations exist
- Rebuilt the footer into a contact band with brand, legal name, phones, email, address, and hours
- Refined homepage rhythm, shortened collection captions from the published product names, and kept the layered hero and collection colours
- Server-rendered the catalogue mosaic, filters, and product grid; applied `?filter=` after load without switching the route to dynamic rendering
- Split category and collection filters, with compact horizontal rows on mobile
- Changed the product action to wholesale pricing inquiry, pointing at contacts, the published phone, and email
- Removed unused Natural, Modern, and Hybrid CSS
- Did not promote a design, commit, or deploy

### Verification

- Captured before and after screenshots of homepage, catalogue, filtered catalogue, complete-spec product, minimal-spec product, mobile navigation, and footer at 390px and 1440px in Ukrainian and English
- Reviewed 360, 390, 768, 1024, and 1440px
- Catalogue HTML without JavaScript still includes the mosaic, filters, and full product list
- Filtered deep links, language switching, back/forward, invalid filters, and return from a filtered product were checked on the production build
- Keyboard navigation, overflow, 200% zoom, reduced motion, and throttled cold loads were checked
- `npm run lint` passed
- `npm run typecheck` passed
- `npm run build` passed: 125 static pages
- `npm run test:e2e` passed: 9 Playwright tests
- Local production Lighthouse on `http://127.0.0.1:3001`: homepage 92 / 100 / 100, catalogue 91 / 100 / 100, filtered catalogue 94 / 100 / 100, kraft cup 97 / 100 / 100; CLS 0 on those runs
- Production `/` remains the Phase 1 shell

## 2026-12-24 — Balanced header navigation

Updated the Balanced prototype header for review. Production pages were not replaced.

- Replaced the full language names with a UA/EN toggle
- Added Facebook, Instagram, and Viber icons beside the toggle
- Made the logo larger
- Kept catalogue filters when switching language
- Left Facebook and Instagram unlinked because the live header hrefs are empty and no official profile URLs were verified
- Linked Viber to the published company phone
- Did not promote a design, commit, or deploy

### Verification

- Rechecked Balanced homepage, catalogue, and product headers at 360, 390, 768, 1024, and 1440px in Ukrainian and English
- Production `/` still uses the Phase 1 header
- `npm run lint` passed
- `npm run typecheck` passed
- `npm run build` passed: 125 static pages
- `npm run test:e2e` passed: 9 Playwright tests

## 2026-12-23 — Balanced prototype polish

Kept Balanced as the only prototype and polished it for review. Production pages were not replaced.

- Redirected `/prototypes/` to Balanced and retired Natural-led and Hybrid
- Removed the concept picker
- Added homepage contact action, separate Rainbow and plate rows, and a moss partners band
- Replaced catalogue product chips with real category and collection filters
- Hid truncated spec lines, showed construction when present, and added a product contact action
- Did not promote a design, commit, or deploy

### Verification

- Rechecked Balanced homepage, catalogue, and product pages at 360, 390, 768, 1024, and 1440px in Ukrainian and English
- `npm run lint` passed
- `npm run typecheck` passed
- `npm run build` passed: 125 static pages, including Balanced prototype routes
- `npm run test:e2e` passed: 9 Playwright tests
- Production `/` remains the Phase 1 shell

## 2026-12-23 — Prototype header restyle

Restyled Natural-led, Balanced, and Hybrid headers to the live EcoFuture bar.

- Replaced floating sticky glass headers with a static full-width bar
- Added logo, ochre phone, uppercase nav, and current-page highlight
- Kept language switching; omitted unverified social links and an About page
- Production pages remain the Phase 1 shell
- Did not promote a design, commit, or deploy

### Verification

- Rechecked Natural-led, Balanced, and Hybrid headers on homepage, catalogue, and product pages at 360, 390, 768, 1024, and 1440px in Ukrainian and English
- `npm run lint` passed
- `npm run typecheck` passed
- `npm run test:e2e` passed: 9 Playwright tests

## 2026-12-23 — Hybrid Natural + Balanced prototype

Built one isolated hybrid prototype for review. Production pages were not replaced.

- Combined Natural-led identity with Balanced navigation, glass, and motion
- Added hybrid homepage, catalogue with real filters, and product pages under `/prototypes/hybrid/`
- Redirected `/prototypes/` to Hybrid and removed Modern-led from the picker
- Kept Natural-led and Balanced available for comparison
- Captured screenshots and a live navigation recording in `docs/hybrid-review/`
- Did not promote a design, commit, or deploy

### Verification

- Reviewed hybrid, Natural-led, and Balanced at 360, 390, 768, 1024, and 1440px in Ukrainian and English
- `npm run lint` passed
- `npm run typecheck` passed
- `npm run build` passed: 225 static pages, including SSG production and prototype routes
- `npm run test:e2e` passed: 9 Playwright tests
- Production `/` remains the Phase 1 shell

## 2026-12-22 — Vibrant Natural Premium refinement

Refined the three Phase 2 prototypes after visual feedback that a blank, plain packaging-site direction was too empty for EcoFuture.

- Shifted the exploration target to Vibrant Natural Premium + Modern Glass
- Added collection-colour storytelling, alternating forest / kraft / moss sections, overlapping product compositions, and complementary terracotta, ochre, and moss accents
- Kept prototypes isolated, `noindex`, and out of production navigation
- Recorded the updated preferences in `DESIGN.md`
- Did not promote a design, commit, or deploy

### Verification

- Rechecked homepage, catalogue, and product prototypes at 360, 390, 768, 1024, and 1440px in Ukrainian and English
- `npm run lint` passed
- `npm run typecheck` passed
- `npm run build` passed: 225 static pages, including SSG production and prototype routes
- `npm run test:e2e` passed: 8 Playwright tests
- Production `/` remains the Phase 1 shell

## 2026-12-22 — Phase 2 design exploration

Explored three Natural Premium + Modern Glass concepts without replacing the Phase 1 production shells.

- Researched Huhtamaki, Mainetti Italia, Vegware, Apple navigation, an open-source frosted header, and WCAG/platform guidance in `docs/DESIGN-RESEARCH.md`
- Added isolated prototype routes under `/prototypes/` with a state-preserving picker
- Used verified contacts, including `ТОВ «УНАВА ФАСТ»` and `0681270146`, plus live manufacturing claims and partner logos
- Reviewed homepage, catalogue, and product prototypes at 360, 390, 768, 1024, and 1440px in both languages
- Captured screenshots in `docs/phase-2-screenshots/`
- Recommended Balanced for joint review. Did not promote a design, commit, or deploy.

### Verification

- `npm run lint` passed
- `npm run typecheck` passed
- `npm run build` passed: 225 static pages, including SSG production and prototype routes
- `npm run test:e2e` passed: 8 Playwright tests
- Production `/` still renders the Phase 1 shell
- Prototype routes stay `noindex` and out of the sitemap
- Picker switching keeps page type, product, and language
- Reduced motion disables prototype entrance animation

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
