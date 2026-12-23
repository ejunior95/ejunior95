# AI Coding Agent Instructions

## Project Overview
Personal portfolio of Edvaldo Junior (ejunior95): a single-page React 19 + TypeScript + Vite 7 site showing experience, skills, projects, education and achievements, bilingual (EN/PT-BR).

The design follows the **nestjs.com design language**, painted **green `#09ec42` on black** instead of Nest's red:
- huge Manrope type, with Geist Mono for supporting text;
- cards with a 1px gradient border, film grain and a faint corner grid;
- sticky sections whose letters light up as you scroll;
- stacked cards, logo marquees, and a flashlight effect over giant text.

Animations use **GSAP + ScrollTrigger** (`@gsap/react`).

There is **no router, no blog and no terminal**: everything lives on one page.

- **Live URL**: https://ejunior95.com
- **License**: MIT

## Architecture & Structure

```
src/
  App.tsx                 AppContent: data controller + page composition
  main.tsx                StrictMode → LanguageProvider → AppContent
  components/             one section per file, co-located CSS (Foo.tsx + Foo.css)
    ui/                   primitives: Button, Card, SectionHeading
    motion/               effects: SplitText, ScrollRevealText, Marquee, SpotlightText, CountUp
  contexts/
    LanguageContext.tsx   LanguageProvider (component only)
    useLanguage.ts        LanguageContext, type Language, useLanguage() hook
  hooks/                  useScrollReveal, useBatchReveal, useCopyToClipboard, useGitHubRepos, useSiteStats
  lib/gsap.ts             registers ScrollTrigger + useGSAP once; exports MOTION_OK
  data/site.ts            SITE (email, phone, links), whatsappUrl(), NAV_ITEMS
  i18n/translations.ts    every user-facing string, EN + PT
  utils/                  text.ts (stripAccentMarkers, pad2), countryFlag.ts
functions/api/stats.ts    Cloudflare Pages Function (Web Analytics proxy)
```

> **Cloudflare stats:** `functions/api/stats.ts` → `useSiteStats('7d')` → `HeroStats`, a pill in the hero's bottom-right corner (visitors + top countries). Flags are SVGs from `country-flag-icons` (`countryFlagUrl`), never emoji: Windows has no flag emoji. It stays hidden while loading, on errors and with 0 visitors; under plain `npm run dev` there is no `/api/stats`, so use `npm run dev:pages` to see it. Keep 7 days: from 14 days Cloudflare samples 1 page load in 10, which rounds the totals and drops countries. Do not reintroduce the old floating "LIVE STATS" HUD.

### Components (render order)

| Component | Anchor | Props | Purpose |
|-----------|--------|-------|---------|
| Header | — | `onNavClick` | Floating pill nav, EN/PT toggle, LinkedIn CTA, full-screen mobile menu |
| Hero | `#top` | `onNavClick` | Status pill with avatar + green "online" dot, giant name with per-word blur-in, mono lead, 2 CTAs, grid + green glow; `HeroStats` visitor pill bottom-right, entering after the intro |
| TechMarquee | — | none | Looping strip of technology logos |
| About | `#about` | none | Scroll-revealed statement; portrait card (caption + scroll parallax) beside the bio and `developer.config.ts` code card |
| Skills | `#skills` | `skills` | 6 cards fanned like a hand on desktop with a mouse; a grid elsewhere |
| Interlude | — | none | 300vh section with a sticky 100vh stage; characters light up while scrolling |
| Projects | `#projects` | none | Stacked sticky cards (EasyChat, DiscordIA, FormAI); data array inside the file |
| GitHubProjects | — | none | Repos tagged `portfolio` (GitHub API, 1h cache); renders nothing if empty |
| Experience | `#experience` | `experiences` | Bordered rows with period, company, role, description, "Current" badge |
| Numbers | — | `companies` | Two-line statement + big animated counters |
| Education | `#education` | `education` | Degrees and certifications as glow cards |
| Achievements | — | none | Badge marquee (reverse direction) |
| Contact | `#contact` | none | Display headline, CTAs, flashlight email (click copies), 4 contact channels |
| Footer | — | `onNavClick` | Columns (brand, nav, contact, social) + giant faded wordmark; outside `<main>` |

```
skip link → Header → main#main [ Hero → TechMarquee → About → Skills → Interlude → Projects →
GitHubProjects → Experience → Numbers → Education → Achievements → Contact ] → Footer
```

### Data Flow
1. `main.tsx` renders `<StrictMode><LanguageProvider><AppContent /></LanguageProvider></StrictMode>`.
2. `App.tsx` exports `AppContent` and is the data controller:
   - builds `experiences` (7), `skills` (6, each with an `id` that maps to an icon) and `education` (2 degrees + 2 certifications);
   - `handleNavClick(e, targetId)`: smooth scroll (instant under reduced motion), then moves focus to the section;
   - `calculateDuration(startMonth, startYear, endMonth?, endYear?)`: tenure text from `t.experience.year(s)/month(s)`;
   - syncs `<html lang>` with the language and calls `ScrollTrigger.refresh()` after a switch.
3. Self-contained sections read `translations[language]` through `useLanguage()`.
4. Contact data (email, phone, links) and the nav list come from `src/data/site.ts`. Header and Footer both build their nav from `NAV_ITEMS`.

### Internationalization
- All text comes from `src/i18n/translations.ts`: `translations[language].group.key`. `en` and `pt` must mirror each other.
- Groups: `header`, `hero`, `techMarquee`, `about`, `skills`, `interlude`, `projects`, `githubProjects`, `experience`, `numbers`, `education`, `achievements`, `contact`, `footer`.
- `useLanguage` is imported from `src/contexts/useLanguage.ts`, **not** from `LanguageContext.tsx`.
- **`*accent*` markers:** text rendered through `<SplitText>`, `<ScrollRevealText>` or `<Interlude>` may wrap words in asterisks to paint them green (`'Edvaldo Ramos *Junior*'`). Use `stripAccentMarkers()` when the same string is shown as plain text.

### Animation Guidelines (GSAP)
- Import `gsap`, `ScrollTrigger`, `useGSAP` and `MOTION_OK` from `src/lib/gsap.ts`. Never call `registerPlugin` elsewhere.
- Every effect runs inside `useGSAP(..., { scope: ref })` **and** inside `gsap.matchMedia().add(MOTION_OK, ...)`. With `prefers-reduced-motion: reduce`, content shows in its final state.
- **CSS owns the final layout.** GSAP only animates from an initial state (for example the Skills fan tweens the custom property `--fan` from 0 to 1). Never use `clearProps: 'all'`: it wipes the inline CSS variables React sets.
- **Split text in JSX** with `<SplitText>`: an `.sr-only` full copy plus `aria-hidden` word/char spans. Do not use the GSAP SplitText plugin, because React must keep owning the DOM when the language changes.
- Effects that depend on text need `dependencies: [text or language], revertOnUpdate: true`.
- Call `ScrollTrigger.refresh()` whenever layout changes after mount. Today that happens:
  - in `lib/gsap.ts` on `document.fonts.ready`;
  - in `App.tsx` on language change;
  - in `GitHubProjects` when the repos load.
- **Sticky needs `overflow-x: clip`** on `.app`. `overflow: hidden` on any ancestor breaks `position: sticky`.
- Sticky elements make unreliable triggers: use zero-height, non-sticky sentinels (see `Projects`).
- Heavy effects only where they make sense:
  - the Projects stack at `(min-width: 1025px) and (min-height: 700px)`;
  - the Skills fan at `(min-width: 1025px) and (hover: hover)`.

### Hooks
- **`useBatchReveal(scopeRef, selector, deps?)`**: staggered blur-in of repeated items (cards, rows) via `ScrollTrigger.batch`. Use it for grids and lists.
- **`useScrollReveal()`**: IntersectionObserver that toggles `scroll-visible`/`scroll-hidden`. Use it for simple one-block entrances (About grid).
- **`useCopyToClipboard()`**: returns `{ copied, copy(text) }`. `copy` resolves to `false` when the clipboard is unavailable.
- **`useGitHubRepos(user)`**: repos with the `portfolio` topic, excluding the featured projects, cached 1h in localStorage.
- **`useSiteStats(period)`**: Cloudflare stats via `/api/stats`, cached 1h in localStorage. Used by `Hero` (`HeroStats`).

### Accessibility Baseline
- Skip link to `#main`.
- Accent `:focus-visible` ring everywhere.
- Every section has `aria-labelledby` pointing to its title.
- Mobile menu:
  - `aria-expanded` / `aria-controls` on the toggle;
  - the page becomes `inert` while it is open;
  - Esc closes it and returns focus to the toggle.
- Hover-only content (`.card__reveal`) is also shown on `:focus-visible` and on touch screens (`hover: none`).
- The flashlight email is a `<button>` with an `aria-label` plus a `role="status"` live region.

## Development Workflows

```bash
npm run dev        # Vite dev server
npm run build      # tsc -b + vite build
npm run lint       # ESLint (react-hooks v7 compiler rules + react-refresh)
npm run preview    # preview the production build
npm run dev:pages  # build + wrangler pages dev (serves functions/api/stats)
```

**New section:** follow [component-pattern.instructions.md](instructions/component-pattern.instructions.md) or the `new-section` skill.
1. Create `Foo.tsx` + `Foo.css` and add EN+PT keys.
2. Render it in `App.tsx`.
3. If it is navigable, add it to `NAV_ITEMS`.

## Code Conventions
- `interface` for props. React 19 without `React.FC`. Type-only imports use `import type`, because `verbatimModuleSyntax` is on.
- **`.tsx` files export components only** (`react-refresh/only-export-components`). Hooks, contexts and constants go in `.ts` files; type exports are fine.
- Strict TS: `noUnusedLocals`, `noUnusedParameters`.
- Class names follow BEM-ish `block__element--modifier` scoped to the component (`.project-card__title`).
- Icons:
  - **lucide-react** for UI icons (`ArrowUpRight`, `MapPin`, `Mail`…);
  - **react-icons/si** for brand logos (`SiReact`, `SiGithub`…).
- Theme, tokens and breakpoints: see [css-theme.instructions.md](instructions/css-theme.instructions.md).

## Key Files
- [src/App.tsx](../src/App.tsx): data arrays, `handleNavClick`, `calculateDuration`, page order
- [src/index.css](../src/index.css): design tokens, base styles, utilities (`.container`, `.section`, `.sr-only`, split text, scroll reveal)
- [src/lib/gsap.ts](../src/lib/gsap.ts): GSAP setup and `MOTION_OK`
- [src/components/ui/Card.tsx](../src/components/ui/Card.tsx): the Nest-style card (variants `default`, `glow-green`, `glow-mint`, `glow-gray`)
- [src/components/Projects.tsx](../src/components/Projects.tsx): reference for sticky + scrubbed ScrollTrigger
- [src/components/Interlude.tsx](../src/components/Interlude.tsx): reference for the 300vh sticky character reveal
- [src/data/site.ts](../src/data/site.ts): contact data and nav items
- [src/i18n/translations.ts](../src/i18n/translations.ts): all copy

## Dependencies
- Runtime: `react`/`react-dom` ^19.2, `gsap` ^3.15, `@gsap/react` ^2.1, `lucide-react`, `react-icons`, `country-flag-icons` (3:2 SVG flags, one file per flag in the build).
- Dev: `typescript` ~5.9, `vite` ^7, `@vitejs/plugin-react`, `eslint` 9 (+ `eslint-plugin-react-hooks` v7, `eslint-plugin-react-refresh`).
- Fonts: Manrope + Geist Mono, loaded from Google Fonts in `index.html`.

## Common Pitfalls
1. Never hardcode user-facing strings. Always add EN **and** PT.
2. The accent is `#09ec42` (`var(--color-accent)`), never another green.
3. Do not bring back the retro identity: no pixel font, no CRT frames, no ASCII art, no bracket titles (`{ skills }`), no video background.
4. Do not wrap sticky sections in `overflow: hidden` containers.
5. Every animation must degrade to the final state under reduced motion, and must not hide content on touch screens.
6. `useLanguage` comes from `contexts/useLanguage`.
7. App exports `AppContent`, not a default `App`.
8. After async content or a layout change, refresh ScrollTrigger.
