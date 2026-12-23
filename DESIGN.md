# Design

Phase 1 establishes tokens, type, and accessibility foundations. It does not approve a homepage composition, Liquid Glass treatment, or motion language.

## Brand personality

Proposed, pending review:

- Precise manufacturer, not a generic eco shop
- Calm, tactile, paper-and-print materials
- Clear catalogue first, decoration second
- Ukrainian default voice; English as a complete secondary locale

## Palette

Approved tokens:

| Token        | Value     | Role                              |
| ------------ | --------- | --------------------------------- |
| Forest Green | `#214E3B` | Primary actions, headings accents |
| Sage         | `#A4B6A0` | Supporting surfaces               |
| Kraft        | `#D8C3A5` | Paper accent                      |
| Ivory        | `#F7F5EF` | Page background                   |
| White        | `#FFFFFF` | Cards, inputs                     |
| Charcoal     | `#202B25` | Body text                         |

Text on ivory and white uses charcoal or forest. Do not put body text on sage or kraft without checking contrast.

## Typography

Manrope via `next/font`, Latin and Cyrillic subsets. Fallback: Segoe UI, sans-serif.

## Spacing, radius, shadow

- Page gutter: `--space-page`
- Radius: `0.5rem`, `0.875rem`, `1.25rem`
- Soft shadow: forest-tinted, low elevation
- Header height: `4.5rem`

## Liquid Glass

Not used in Phase 1. If later approved, keep it limited to small chrome such as a header or overlay. It must not reduce text contrast or become the catalogue background.

## Design skills

Project-level Emil Kowalski skills live in `.agents/skills/` for Cursor. Read the matching `SKILL.md` before visual, layout, or motion work.

- Direction: `emil-design-eng`, `apple-design`, `ui-research`, `learn-taste`
- Layout and interaction checks: `prototype`, `break-ui`, `interrupt-ui`, `fix-layout-shift`
- Motion, only when CSS is not enough: `animate`, `choreograph`, `animation-performance`, `find-animation-opportunities`, `review-animations`, `improve-animations`, `remove-animations`
- `mobile-native` only if a later phase needs native-like mobile patterns

Phase 1 uses these skills as constraints, not as a license to design the final homepage.

## Motion

Phase 1 uses no decorative animation. `prefers-reduced-motion: reduce` disables residual CSS animation and smooth scrolling.

When motion is added later, read the project skills in `.agents/skills/` first, especially `animate`, `review-animations`, and `remove-animations`.

## Accessibility baseline

- Visible `:focus-visible` ring
- Skip link to `#content`
- Language switcher is a labelled control
- Product images use the localized product name as alt text until dedicated alt copy exists
- Colour is not the only indicator of the current page

## Approved vs proposed

Approved for Phase 1:

- Palette
- Manrope
- Foundation shell only
- No final homepage design

Proposed:

- Brand personality wording
- Later Liquid Glass limits
- Later motion recipes
