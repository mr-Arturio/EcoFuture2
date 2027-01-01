# Design research

Question: how should a premium European paper-packaging manufacturer combine natural editorial identity with selective glass interaction?

Date: 2026-12-22  
Method: opened live sites and source docs. Values below were measured in the browser, read in source, documented, or seen in a screenshot. Memory was not used as evidence.

## Recommendation

Keep ivory, kraft, forest, and real product photography as the page surface. Use frosted glass only on navigation and a few interactive overlays, with high enough opacity that charcoal text stays readable. Do not skin the catalogue in glass. The three Phase 2 prototypes should test how little glass is enough, not whether the site should become a glass interface.

Later visual feedback rejected a blank, plain packaging-site direction. The current exploration target is **Vibrant Natural Premium + Modern Glass**: richer product compositions, alternating light and dark green sections, collection colours, selective terracotta / ochre / moss accents, and floating glass navigation. Whitespace should support the composition.

## What I found

| Finding                                                                                                  | Who does it                                                                                                                                                                 | How I know                                                                                                                                 | For us                                                                                                                               |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Product photography carries the brand; chrome stays quiet                                                | [Huhtamaki foodservice products](https://www.huhtamaki.com/en/foodservice/products/), [Vegware UK](https://www.vegware.com/uk-en/)                                          | Seen in screenshots                                                                                                                        | Lead with real EcoFuture cups, plates, and sets. Keep nav visually secondary.                                                        |
| Editorial type and material language can feel premium without a shop UI                                  | [Mainetti Italia paper packaging](https://italy.mainetti.com/en/paper-packaging-shopper-e-scatole-in-carta-e-cartone/)                                                      | Seen in screenshot; nav measured at 71px, no backdrop-filter                                                                               | Natural-led can stay print-like. Do not copy Mainetti’s oversized stacked menu as the default catalogue.                             |
| Floating translucent nav works when the bar is short, opaque enough, and text is dark                    | [Apple](https://www.apple.com/)                                                                                                                                             | Measured: `#globalnav` height 44px, `position: fixed`, `background: rgba(245, 245, 247, 0.8)`, `backdrop-filter: saturate(1.8) blur(20px)` | Borrow the interaction quality, not Apple’s layout, type, or product tiles. EcoFuture glass should tint toward ivory, not cool gray. |
| Readable frosted headers start nearly opaque, then drop opacity only when `backdrop-filter` is supported | [Josh Comeau frosted glass](https://www.joshwcomeau.com/css/backdrop-filter/), [gist implementation](https://gist.github.com/jazsouf/3115dffd3b44b11f5c94fbac3b2c759a)      | Read in source: fallback `hsl(0deg 0% 100% / 0.95)`, supported glass `0.5` plus `blur(16px)`                                               | Default glass to a high-opacity ivory fill. If contrast fails, raise opacity or drop the effect.                                     |
| Site navigation should use disclosure buttons, not `role="menu"`                                         | [WAI-ARIA APG disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)                                                   | Documented                                                                                                                                 | Prototype menus: `aria-expanded`, Escape closes, focus returns to the button.                                                        |
| Text contrast 4.5:1; motion from interaction must be disableable                                         | [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [WCAG 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | Documented                                                                                                                                 | Charcoal on ivory/glass. Honor `prefers-reduced-motion`.                                                                             |
| Reduced transparency is real but not Baseline                                                            | [MDN `prefers-reduced-transparency`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency)                               | Documented; limited availability                                                                                                           | Honor the query by making surfaces frostier or solid, and keep default glass readable even when the query is unsupported.            |

## Reference notes

### Huhtamaki — packaging manufacturer

Opened `https://www.huhtamaki.com/en/foodservice/products/`. After essential cookies, the first screen is a white wordmark bar, a hamburger, and a full-bleed product photograph of cups. Category browsing is a long list of product families, not a lifestyle shop. Useful constraint: a manufacturer site can be photographic and still catalogue-first.

### Mainetti Italia — paper packaging

Opened the paper-packaging page. The visible header is a white bar with a hamburger and wordmark. Computed nav height was 71px, background transparent, no backdrop-filter. The page then uses large stacked uppercase type on black. Useful for editorial scale; not a model for EcoFuture’s ivory catalogue.

### Vegware — adjacent foodservice packaging

Opened `https://www.vegware.com/uk-en/`. Header measured as a two-row shop chrome: utility bar plus a green category nav, no glass. Hero is split copy and lifestyle photography. Useful as a catalogue competitor; skip the cart, account, and clearance patterns because EcoFuture is not a shop.

### Apple — adjacent translucent navigation

Opened `https://www.apple.com/`. Global nav is a short fixed frosted bar over large product storytelling. Measured values above. Useful for depth and restraint. Skip Apple’s product-grid language and SF typography.

### Open-source frosted header

Read Comeau’s article and the matching gist. The implementation keeps an opaque fallback, then applies blur only inside `@supports (backdrop-filter)`. That is the right failure mode for EcoFuture.

### Accessibility

WCAG contrast, reduced-motion, and APG disclosure navigation set the floor. MDN notes that `prefers-reduced-transparency` is not Baseline, so glass cannot depend on that query alone.

## Skip

- Full-page glass, glass product cards as the default catalogue surface, and Apple-like gray materials. They fight the paper identity.
- Vegware cart, account, samples, and clearance chrome. EcoFuture is a manufacturer catalogue.
- Mainetti’s black stacked mega-type as the homepage. It is memorable, but it hides product photography.
- Invented certificates, partner names, MOQ numbers, or lid SKUs. Live homepage logos exist; certificate names were not extracted from the fetch.
- A motion library. CSS can handle the prototype interactions.

## Couldn’t check

- Huhtamaki and Mainetti dropdown motion timings: cookie and viewport constraints kept the first pass on the resting header.
- Certificate names and printing MOQ on the live EcoFuture homepage: the fetched copy confirms lids, custom logo/print, and manufacturing claims, but not certificate titles or a minimum order number.
- Real-device reduced-transparency rendering.

## Constraints for EcoFuture

- Palette and Manrope stay the foundation.
- Glass: Natural-led = nav or one overlay; Balanced = nav plus selected interactive surfaces; Modern-led = floating nav, menus, and layered product presentation. Never a full-page glass skin.
- If glass text fails contrast, increase opacity or remove the effect.
- Use live product photos and live manufacturing wording only.
- Prototypes stay isolated, `noindex`, and out of production navigation.
- CSS motion only; honor reduced motion; keep UI motion under 300ms except drawers.

Next step: build the three isolated concepts and review them visually before recommending a production direction.
