---
description: "Use when writing or editing CSS. Enforces the green-on-black theme inspired by nestjs.com: design tokens, fonts, Card/Button primitives, breakpoints and motion fallbacks."
applyTo: "src/**/*.css"
---

# CSS & Theme Conventions

The site follows the nestjs.com design language, painted **green on black**: big Manrope type, Geist Mono for supporting text, dark gradient cards with grain, and generous spacing. All tokens live in [src/index.css](../../src/index.css). Use the variables, don't copy hex values around.

## Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg` | `#030503` | Page background (black pulled toward green) |
| `--color-surface` / `-2` / `-3` | `#0b0b0b` / `#111` / `#1a1a1a` | Panels, secondary buttons |
| `--color-border` | `#262626` | Row and grid dividers |
| `--color-border-soft` | `rgba(255,255,255,.1)` | Pills, inset outlines |
| `--color-text` | `#fff` | Headings, primary text |
| `--color-text-muted` / `-subtle` / `-faint` | white at .7 / .5 / .25 | Body copy / labels / hints |
| **`--color-accent`** | **`#09ec42`** | Highlights, `*accent*` words, focus ring, dots |
| `--color-accent-soft` / `-deep` / `-tint` | `#7dffa0` / `#0a5c22` / 18% green | Gradients, icon tiles, badges |

**The accent is `#09ec42`: not `#00ff00`, not `#0f0`, not Nest's red `#ea2845`.** Accent green is for emphasis only. Large surfaces stay black and gray.

### Typography
- `--font-sans` (Manrope) for everything; `--font-mono` (Geist Mono, weight 300, line-height ~1.75) for descriptions, labels, eyebrows, code.
- Fluid scale: `--fs-hero` (H1, up to 7rem), `--fs-display` (giant statements, up to 8rem), `--fs-h2`, `--fs-statement`, `--fs-h3`, `--fs-mono`, `--fs-eyebrow`.
- Big headings: weight 500, `line-height` ≤ 1.05, negative tracking (`-0.03em` to `-0.05em`).
- Eyebrows: mono, uppercase, `letter-spacing: .2em`, `--color-text-subtle`, green dot before (see `SectionHeading`).

### Radii, layout, motion
- Radii: `--radius-sm` 12, `--radius-md` 16, `--radius-btn` 20, `--radius-card` 24, `--radius-panel` 32 (px).
- Wrap content in `.container` (max `--container` 80rem + `--gutter`). Sections use `.section` (`--section-space` padding, `scroll-margin-top: var(--header-h)`).
- Easing: `--ease-out`, `--ease-in-out`, `--ease-out-expo`.

## Primitives: reuse, don't restyle from scratch
- **Card** ([Card.css](../../src/components/ui/Card.css)):
  - Structure: `.card > .card__border > .card__container > .card__content`.
  - Variants: `default`, `glow-green`, `glow-mint`, `glow-gray`.
  - Put `.card__reveal` on content that should appear only on hover or focus.
  - To change the inner layout, pass `contentClassName` and scope the selector to the section to win specificity: `.projects .project-card__content { … }`.
- **Button** ([Button.css](../../src/components/ui/Button.css)): `primary` (white) or `secondary` (dark), sizes `md` / `sm`. The green blob that follows the cursor is built in.
- **SectionHeading**: eyebrow + big title. Don't recreate it per section.

## Breakpoints

```css
@media (max-width: 1200px) { /* notebook */ }
@media (max-width: 1024px) { /* tablet — fan/stack effects off, 1–2 columns */ }
@media (max-width: 768px)  { /* mobile large — single column */ }
@media (max-width: 480px)  { /* mobile small — compact */ }
```

Wide screens are handled by `.container`, so no 1400px rule is needed.

Feature queries used for heavy effects:
- `(min-width: 1025px) and (hover: hover)`: Skills fan;
- `(min-width: 1025px) and (min-height: 700px)`: Projects sticky stack.

Don't invent other width thresholds.

## Rules
- **Component-scoped styles only.** No global element selectors in component CSS. Globals go in [src/index.css](../../src/index.css) / [src/App.css](../../src/App.css).
- **Never `overflow: hidden` on an ancestor of a sticky element.** `.app` uses `overflow-x: clip` for that reason.
- **Reduced motion:** every CSS animation needs a `@media (prefers-reduced-motion: reduce)` fallback. Scroll-linked sections fall back to a static layout (see `Interlude.css`).
- **Touch:** hover-only content must be visible under `@media (hover: none)` and on `:focus-visible`.
- Animate `transform`, `opacity` and `filter`. Animate custom properties only when they are registered with `@property` (`--card-top`, `--spot-r`).
- The `.scroll-hidden` / `.scroll-visible` classes are defined once in `index.css`. Don't redefine them.

## Anti-patterns
- ❌ A different green, or red from the Nest reference
- ❌ "Press Start 2P", CRT frames, ASCII art, bracket titles, video backgrounds
- ❌ Inline theme colors in TSX. Use classes and tokens; inline styles are only for CSS variables like `--i` / `--offset`.
- ❌ New width breakpoints such as `900px` or `600px`
- ❌ `overflow: hidden` wrappers around sticky sections
