# Balanced review handoff

Status: finishing pass complete, pending visual review. Production `/`, `/shop/`, product, and category routes remain the Phase 1 shells.

## Review set

- Balanced: `/prototypes/balanced/`
- Production build used for this review: `http://127.0.0.1:3001/prototypes/balanced/`
- `/prototypes/` redirects to Balanced
- `/prototypes/natural/`, `/prototypes/hybrid/`, and `/prototypes/modern/` return not found

## What changed

- Header: larger logo, UA/EN toggle, Viber on the published phone, 44px targets, current-page highlight. Facebook and Instagram are hidden until real destinations exist.
- Footer: contact band with EcoFuture, `ТОВ «УНАВА ФАСТ»`, both published phones, email, address, and hours. No contact form.
- Homepage: same Balanced structure, tighter rhythm, shortened collection captions taken from the published product names, finished claim / Rainbow / plate / lids / partner sections.
- Catalogue: statically generated HTML now includes the mosaic, split category and collection filters, and the full product grid.
- Product: wholesale inquiry is the primary action (`Запитати оптову ціну` / `Request wholesale pricing`), with the published phone and email beside it.

## Filtered catalogue behaviour

The catalogue route stays static. A static page cannot change HTML from `?filter=`.

- Without JavaScript: the full catalogue, mosaic, and filter links are in the HTML. `?filter=` stays in the URL, and the list is unfiltered.
- With JavaScript: a preload style hides the mosaic and non-matching products before first paint when `?filter=` is valid, then the client island keeps the filter in sync.
- Invalid `?filter=` values fall back to All.
- Language switching keeps the active filter.
- Browser back and forward restore the filter from the URL.
- Opening a product from a filtered catalogue adds `?filter=` to the product URL, and the back link returns to that filtered catalogue.

Category and collection filters remain mutually exclusive. One `?filter=` value is active at a time.

## Screenshots

Before: [`docs/hybrid-review/before/`](before/)
After: [`docs/hybrid-review/after/`](after/)

Captured at 390px and 1440px in Ukrainian and English for homepage, catalogue, filtered catalogue, kraft cup, kraft plate, mobile navigation, and footer.

## Verification

- `npm run lint`, `npm run typecheck`, `npm run build` (125 static pages), `npm run test:e2e` (9 tests)
- Local production `npm run start` on port 3001
- JavaScript disabled catalogue HTML includes mosaic, filters, and products
- No horizontal overflow at 360, 390, 768, 1024, or 1440px
- Keyboard filter, 200% zoom, reduced motion, and throttled cold loads checked
- Lighthouse on the local production build:
  - Homepage: Performance 92, Accessibility 100, Best Practices 100, CLS 0
  - Catalogue: Performance 91, Accessibility 100, Best Practices 100, CLS 0
  - Filtered catalogue: Performance 94, Accessibility 100, Best Practices 100, CLS 0
  - Kraft cup: Performance 97, Accessibility 100, Best Practices 100, CLS 0

## Remaining compromises

- Kraft plate and other incomplete live spec lines stay unpublished; the confirmation note remains
- Remote WordPress product and lids images remain in the prototype
- Certificate names, printing MOQ, lid SKUs, prices, and missing specs stay unpublished
- Facebook and Instagram stay hidden until official profile URLs are verified
- Without JavaScript, a filtered catalogue URL still shows the full product list

## Recommendation

Review Balanced visually before any production page is replaced. Do not promote, commit, or deploy from this pass.
