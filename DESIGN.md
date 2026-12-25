# Design System: Laurie Hewitt Art

**Stitch Project ID:** `16749317640030353368`  
**Stitch Design System:** `assets/defc7217b1e94cf999a9bb7bd99f330d`  
**Reference Screen:** `projects/16749317640030353368/screens/944af239386447bb8d65cfd42d857f38` (*Laurie Hewitt Art — Homepage*)

## 1. Visual Theme & Atmosphere

Refined, gallery-calm, and painterly — designed for an Annapolis, Maryland fine artist skilled in oils and pastels, showcasing Chesapeake landscapes and luminous still lifes while inviting commissioned work.

The aesthetic evokes the quiet contemplation of a sunlit museum gallery: generous breathing room, warm sunlit-linen surfaces, crisp archival mat edges, subtle atmospheric washes of coastal blue and marsh sage, and impressionist plum and soft lavender accents that guide attention without competing with the paintings.

## 2. Color Palette & Roles

### Canvas & Linen Surfaces
- **Sunlit Linen Canvas (`#fbf9f6`)**: Primary page background (`--color-surface` / `--color-bg`), softening contrast to evoke archival paper.
- **Pure Gallery Mat (`#ffffff`)**: Lowest surface container (`--color-surface-lowest`) for crisp artwork cards, frames, and form inputs.
- **Warm Canvas Low (`#f5f3f0`)**: Subtle alternating band and low-elevation container (`--color-surface-low`).
- **Warm Raw Linen (`#f3f0ea`)**: Secondary full-bleed canvas band (`--color-canvas-warm`).
- **Parchment Mist (`#efeeeb`)**: Neutral surface container (`--color-surface-container`).
- **Soft Stone (`#eae8e5` / `#e4e2df`)**: Higher-contrast tonal containers (`--color-surface-high` / `--color-surface-highest`).

### Atmospheric Impressionist Greens & Coastal Blues
- **Pale Water Blue (`#e8eff2`)**: Serene full-bleed tonal band for commission invitations and exhibition callouts (`--color-water-blue`).
- **Misty Coastal Slate (`#dde4e7`)**: Soft blue-gray tertiary container for subtle cards, chips, and sold/archive tags (`--color-tertiary-fixed`).
- **Muted Marsh Mist (`#c0c8cb`)**: Dim coastal slate tone for subtle dividers and secondary graphic accents (`--color-tertiary-fixed-dim`).
- **Muted Sage-Gray (`#d8ddd7`)**: Hairline gallery-mat border color (`--color-border-sage`) echoing archival mat board bevels.
- **Soft Celadon Wash (`#e6ece7`)**: Subtle atmospheric sage-green surface tint (`--color-sage-wash`) for impressionist landscape accents.
- **Deep Chesapeake Slate (`#31383b` / `#484f52`)**: Grounded blue-charcoal tertiary ink and container tones (`--color-tertiary` / `--color-tertiary-container`).

### Purple & Lavender Accents
- **Deep Impressionist Plum (`#432c61`)**: Primary brand accent (`--color-primary`) for high-contrast links, active states, and hover depth.
- **Deep Wisteria Violet (`#5b437a`)**: Primary interactive fill (`--color-primary-container`) for primary call-to-action buttons and focus states.
- **Soft Lavender Mist (`#eae4f2` / `#e6e0ee`)**: Secondary accent fill (`--color-lavender-soft` / `--color-secondary-container`) for secondary buttons, availability badges, and gentle hover tints.
- **Pale Wisteria Bloom (`#eedcff`)**: Luminous light lavender highlight (`--color-primary-fixed`) for focus rings and subtle accent washes.
- **Soft Violet Tint (`#d7bafa` / `#d1b4f3`)**: Light violet accents for text/highlights on dark or plum surfaces (`--color-primary-fixed-dim` / `--color-on-primary-container`).

### Ink & Borders
- **Charcoal Ink (`#1b1c1a`)**: Primary body and heading text (`--color-on-surface`) for crisp, warm-neutral legibility.
- **Warm Plum-Slate (`#4a454e`)**: Secondary body copy, captions, and navigation links (`--color-on-surface-variant`).
- **Muted Pewter (`#605d68`)**: Quiet metadata, counts, and supporting text (`--color-secondary`).
- **Archival Outline (`#7b757f` / `#ccc4cf`)**: Form outlines and hairline lavender-gray borders (`--color-outline` / `--color-outline-variant`).
- **Crimson Alert (`#ba1a1a` on `#ffdad6`)**: Form validation and error states (`--color-error` / `--color-error-container`).

## 3. Typography Rules

- **Headings & Artist Wordmark — `Playfair Display` (weight `500`, normal/italic):** High-contrast editorial serif echoing museum placards and art monographs.
  - `display-lg`: `56px / 64px`, letter-spacing `-0.02em` (mobile: `36px / 44px`, `-0.015em`)
  - `headline-lg`: `40px / 48px`, letter-spacing `-0.01em` (mobile: `28px / 36px`, `-0.01em`)
  - `headline-md`: `28px / 36px`
  - `headline-sm`: `22px / 30px`
- **Body, Captions & Navigation — `Plus Jakarta Sans` (weights `400`, `500`, `600`):** Clean humanist sans-serif for statements, artwork captions, and UI controls.
  - `body-lg`: `18px / 28px`, weight `400`
  - `body-md`: `16px / 26px`, weight `400`
  - `body-sm`: `14px / 22px`, weight `400`
  - `label-lg`: `14px / 20px`, weight `600`, letter-spacing `0.04em`
  - `label-md`: `12px / 16px`, weight `600`, letter-spacing `0.06em`
  - `label-sm`: `11px / 16px`, weight `500`, letter-spacing `0.08em` (uppercase museum-placard metadata)

## 4. Component Stylings

- **Buttons:** Subtly softened corners (`0.25rem` / `4px`), `label-lg` typography. Primary buttons use Deep Wisteria Violet (`#5b437a`) fill with Sunlit Linen (`#fbf9f6`) text, shifting to Deep Impressionist Plum (`#432c61`) on hover with a whisper-soft shadow. Secondary buttons use Soft Lavender Mist (`#eae4f2`) fill with `#5b437a` text, or a hairline `#d8ddd7` outline.
- **Artwork Cards & Frames:** Sharp (`0px`) or subtly softened (`0.25rem`) gallery-mat corners, `1px solid #d8ddd7` muted sage-gray hairline border on `#ffffff` or `#fbf9f6`, lifting gently on hover (`translateY(-3px)`) with a whisper-soft warm charcoal-plum shadow (`0 12px 32px -8px rgba(45, 42, 50, 0.06)`).
- **Badges & Chips:** Gently rounded (`0.5rem`), uppercase `label-sm` tags in Soft Lavender Mist (`#eae4f2`) with `#5b437a` text for *Available* / *Pastel* / *Oil*, or Pale Water Blue (`#e8eff2`) for *Sold* / *Private Collection*.
- **Inputs & Forms:** Pure Gallery Mat (`#ffffff`) or Sunlit Linen (`#fbf9f6`) fill, `1px solid #d8ddd7` border, `0.25rem` radius, transitioning on focus to `#5b437a` with a soft lavender focus ring (`#eedcff`).
- **Exhibition Lists:** Clean horizontal rows separated by `1px solid #d8ddd7` hairline dividers pairing `label-md` dates/venues with `body-md` titles.

## 5. Layout Principles

- **Fluid Gallery Grid:** 12-column desktop grid (`≥ 1024px`) capped at `1320px` (`82.5rem`) with `1.5rem` gutters and generous outer margins (`4rem` desktop, `2rem` tablet, `1.25rem` mobile).
- **Tonal Rhythm:** Alternate quiet full-bleed canvas washes (`#fbf9f6`, `#f3f0ea`, `#e8eff2`, `#e6ece7`) to pace sections without heavy visual dividers.
- **Spacing Scale:** `space-xs` (`0.25rem`), `space-sm` (`0.5rem`), `space-md` (`1rem`), `space-lg` (`2rem`), `space-xl` (`4rem`).
