# Design

Phase 1 established tokens, type, and accessibility foundations. Phase 2 explores **Vibrant Natural Premium + Modern Glass**. Balanced is the chosen prototype layout. No production homepage, catalogue, or product composition is approved yet.

## Combined direction

The desired direction is **Vibrant Natural Premium + Modern Glass**.

**Vibrant Natural Premium** carries the brand:

- Richer product compositions built from authentic EcoFuture photography
- Expressive editorial typography
- Alternating light and dark green sections
- Natural materials and subtle paper textures
- Overlapping visual elements and asymmetric layouts
- Selective terracotta, golden ochre, and moss accents
- Collection colours from the actual cup and plate ranges
- Layered surfaces and refined shadows
- Each homepage section with its own visual character

**Modern Glass** is limited to interaction:

- Static live-site-style navigation
- Selective frosted surfaces
- Layered product presentations
- Subtle depth and shadows
- Fluid transitions
- Purposeful micro-animations

The site should feel alive, contemporary, natural, and professionally art-directed. It should remain sophisticated, not childish, cluttered, or overwhelming. Borrow Apple’s interaction quality, clarity, depth, and motion. Do not copy Apple’s interface. Glass must complement the natural identity. The whole site must not become glass.

Whitespace should support the composition. Premium design is not emptiness.

## Avoid

- Excessive empty white space
- Monotonous backgrounds
- Repetitive product card grids
- Generic corporate layouts
- Overly conservative typography
- Excessive minimalism
- A traditional industrial catalogue appearance
- A blank or plain packaging-site look

## Brand personality

Proposed, pending review:

- Precise manufacturer, not a generic eco shop
- Alive, tactile, paper-and-print materials
- Catalogue clarity with art-directed product storytelling
- Ukrainian default voice; English as a complete secondary locale

## Palette

Approved tokens remain the primary identity:

| Token        | Value     | Role                              |
| ------------ | --------- | --------------------------------- |
| Forest Green | `#214E3B` | Primary actions, headings accents |
| Sage         | `#A4B6A0` | Supporting surfaces               |
| Kraft        | `#D8C3A5` | Paper accent                      |
| Ivory        | `#F7F5EF` | Page background                   |
| White        | `#FFFFFF` | Cards, inputs                     |
| Charcoal     | `#202B25` | Body text                         |

Complementary exploration accents, used selectively:

| Accent         | Value     | Role                                      |
| -------------- | --------- | ----------------------------------------- |
| Terracotta     | `#C46A45` | Warm collection accent                    |
| Golden ochre   | `#C4A15A` | Highlight, selected actions, warm bands   |
| Moss           | `#6D7F4E` | Secondary green surfaces                  |
| Deep forest    | `#17382B` | Dark sections and footers                 |

Text on ivory and white uses charcoal or forest. Do not put body text on sage, kraft, terracotta, ochre, or moss without checking contrast. Ochre kickers on light surfaces use a darker ochre; ochre on forest may stay brighter.

Collection storytelling uses the colours of the actual products, mapped from product names: Emotions, Rainbow, kraft cups and plates, Pixel, and related ranges. Do not invent collection colours that the live products do not have.

## Typography

Manrope via `next/font`, Latin and Cyrillic subsets. Fallback: Segoe UI, sans-serif. Do not change the type family unless a later review approves it.

Phase 2 prototypes use a larger editorial scale: tight tracking, short line-height on display headings, and stronger section titles. Keep body copy readable.

## Spacing, radius, shadow

- Page gutter: `--space-page`
- Radius: `0.5rem`, `0.875rem`, `1.25rem`, with larger radii on layered product stages
- Soft shadow: forest-tinted, low elevation; stronger shadows only on overlapping product pieces
- Header height: about `4.5rem`

## Vibrant Natural Premium + Modern Glass

Research notes live in [`docs/DESIGN-RESEARCH.md`](docs/DESIGN-RESEARCH.md). Later visual feedback rejected a blank, plain packaging-site direction and asked for a more vibrant, expressive, memorable result.

Glass rules for exploration:

- Default fill is high-opacity ivory, about 82–90%, with `blur(16px)`
- Charcoal text on light glass
- Dark glass uses a high-opacity deep forest fill and ivory text
- If contrast fails, raise opacity or drop the effect
- `@supports not (backdrop-filter)` falls back to solid ivory or deep forest
- `prefers-reduced-transparency: reduce` makes glass surfaces solid and removes blur
- `prefers-reduced-motion: reduce` disables prototype entrance motion

Glass limits:

- Balanced: static live-site-style header with a larger logo, UA/EN toggle, and Viber; Facebook and Instagram stay hidden until real destinations exist; glass stays on selected interactive surfaces
- Never a full-page glass skin

## Balanced review language

Balanced is the chosen prototype. Natural-led, Hybrid, and Modern-led are retired.

Homepage is the primary brand experience: layered product stack, alternating ivory / forest / kraft / moss sections, and clear B2B catalogue and contact actions.

Catalogue uses an editorial mosaic for featured products, then a structured grid with separate category and collection filters. The catalogue route stays statically generated. The first HTML includes the mosaic, filter links, and the full product grid. A small client island applies `?filter=` after load. Without JavaScript, the full catalogue remains visible.

Product pages lead with large photography, then name, available specs, and a wholesale pricing inquiry. Collection tint is selective. Empty volume or construction fields are omitted. Incomplete or truncated spec lines stay unpublished, with the confirmation note. The inquiry action uses the existing contacts, published phones, and email.

## Phase 2 concepts

The isolated prototype lives under `/prototypes/balanced/`. It is `noindex`, absent from the sitemap, and absent from production navigation. Production `/`, `/shop/`, `/product/...`, and `/product-category/...` remain the Phase 1 shells.

`/prototypes/` redirects to Balanced. Natural-led, Hybrid, and Modern-led return not found.

Shared comparison set: Kraft Cup, Pixel, Emotions orange cup, kraft plate, white picnic set. The prototypes use the live homepage heading, verified contacts including `ТОВ «УНАВА ФАСТ»` and `0681270146`, and reconfirmed manufacturing claims. Homepages also use Emotions, Rainbow, and plate photography so collection colours can carry the storytelling.

Confirmed current and already approved for publication: legal name, second phone, live partner logos, lids image, and homepage manufacturing claims.

Still unconfirmed and unpublished: certificate names, printing MOQ numbers, lid SKUs, prices, and invented specs.

### Balanced

Equal weight on natural photography and modern interaction. Static header with a larger logo, phone, UA/EN toggle, Viber, and current-page highlight, layered product stack, moss Emotions row, forest claim cards, separate Rainbow and plate rows, kraft lids, glass product panel. Catalogue: featured mosaic, split category and collection filters, then a comparison grid. Product: large photo, glass information panel, available specs, and wholesale pricing inquiry. Footer: contact band with confirmed brand, phones, email, address, and hours.

## Recommendation, pending approval

Review **Balanced** before any production page is replaced.

Do not promote Balanced until that review.

## Design skills

Project-level Emil Kowalski skills live in `.agents/skills/` for Cursor. Read the matching `SKILL.md` before visual, layout, or motion work.

- Direction: `emil-design-eng`, `apple-design`, `ui-research`, `learn-taste`
- Layout and interaction checks: `prototype`, `break-ui`, `interrupt-ui`, `fix-layout-shift`
- Motion, only when CSS is not enough: `animate`, `choreograph`, `animation-performance`, `find-animation-opportunities`, `review-animations`, `improve-animations`, `remove-animations`
- `mobile-native` only if a later phase needs native-like mobile patterns

## Motion

Phase 1 production shells still use no decorative animation.

Phase 2 prototypes use a small CSS set only:

- Hero entrance: 280ms ease-out rise
- Button press: 140ms scale
- Card hover lift on fine pointers only
- Mobile menu open and close
- No continuous decorative animation and no repeated scroll reveals

No motion library. Reduced motion disables movement and keeps shorter opacity or colour changes where they still help.

## Accessibility baseline

- Visible `:focus-visible` ring
- Skip link to `#content`
- Language switcher is a labelled control
- Product images use the localized product name as alt text until dedicated alt copy exists
- Colour is not the only indicator of the current page
- Prototype menus use disclosure buttons, `aria-expanded`, and Escape to close
- Light glass text stays charcoal on high-opacity ivory
- Dark glass text stays ivory on high-opacity deep forest

## Approved vs proposed

Approved for Phase 1:

- Palette
- Manrope
- Foundation shell only
- No final homepage design

Proposed, pending Balanced review:

- Vibrant Natural Premium + Modern Glass as the combined direction
- Complementary terracotta, golden ochre, and moss accents
- Collection colours as visual storytelling
- Balanced as the review candidate
- Glass limits above
- Later motion recipes based on the prototype CSS set
- Brand personality wording
