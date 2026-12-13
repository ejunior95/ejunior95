---
description: "Use when creating a new section/component under src/components/. Enforces the standard template: useLanguage, SectionHeading, ui/ primitives, GSAP motion with reduced-motion fallback, co-located CSS, default export."
applyTo: "src/components/**/*.tsx"
---

# Component Pattern

Section components share one template. Reference implementations:
- [Education.tsx](../../src/components/Education.tsx): cards in a grid;
- [Experience.tsx](../../src/components/Experience.tsx): rows;
- [Projects.tsx](../../src/components/Projects.tsx): sticky + scrubbed effects.

## Required structure

```tsx
import { useRef } from 'react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { useBatchReveal } from '../hooks/useBatchReveal'
import Card from './ui/Card'
import SectionHeading from './ui/SectionHeading'
import './Awards.css'

function Awards() {
  const { language } = useLanguage()
  const t = translations[language].awards
  const ref = useRef<HTMLElement>(null)

  useBatchReveal(ref, '.awards__item')

  return (
    <section id="awards" className="section awards" ref={ref} aria-labelledby="awards-title">
      <div className="container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} titleId="awards-title" />
        <ul className="awards__grid">
          {t.items.map(item => (
            <li key={item.title} className="awards__item">
              <Card contentClassName="awards__content">{/* … */}</Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Awards
```

## Rules

1. **Default export** of a named function. No `React.FC`. A `.tsx` file exports only components (and types). Hooks and constants go in `.ts` files.
2. **Co-located CSS** (`Foo.tsx` ↔ `Foo.css`), with BEM-ish classes scoped to the block (`.awards__item`).
3. **Headings:** use `SectionHeading` (mono eyebrow + big title) and give the section `aria-labelledby`. Bracket titles like `{ skills }` belong to the old design; do not use them.
4. **Strings:** use `useLanguage()` (from `contexts/useLanguage`) with `translations` and never hardcode text (see [i18n.instructions.md](./i18n.instructions.md)).
5. **Reuse the primitives:**
   - `ui/Card`, `ui/Button`, `ui/SectionHeading`;
   - `motion/ScrollRevealText` for big statements;
   - `motion/SplitText` for per-word or per-char effects;
   - `motion/Marquee` for loops;
   - `motion/CountUp` for numbers.
6. **Motion:**
   - Use `useBatchReveal` for repeated items and `useScrollReveal` for a simple single block.
   - Custom effects go in `useGSAP(fn, { scope: ref })` with `gsap.matchMedia().add(MOTION_OK, …)`, imported from `lib/gsap`.
   - The final layout lives in CSS; the animation only starts from a hidden state.
   - If the effect depends on text, add `dependencies: [language], revertOnUpdate: true`.
7. **Data-driven vs self-contained:**
   - If the section needs structured or computed data (dates, durations), build the array in [App.tsx](../../src/App.tsx) and pass it as a typed prop. Export the item `interface` from the component.
   - If it only needs translations, read the context directly.
8. **Import order:** react → contexts → translations → hooks/lib → data/utils → ui/motion components → assets → styles.
9. **Wire-up checklist:**
   - [ ] Render it in [App.tsx](../../src/App.tsx) at the right position, inside `<main>`.
   - [ ] Add EN + PT keys under `t.<section>` (at least `eyebrow` and `title`).
   - [ ] If it is navigable, add `{ id, labelKey }` to `NAV_ITEMS` in [src/data/site.ts](../../src/data/site.ts) and the label to `t.header`. Header and Footer pick it up automatically.
   - [ ] Give it a unique `id` (anchor).
   - [ ] Check reduced motion and touch: nothing may stay hidden.
   - [ ] Update the component table in [.github/copilot-instructions.md](../copilot-instructions.md).

## Icon libraries
- **lucide-react**: UI icons (`ArrowUpRight`, `Mail`, `MapPin`, …).
- **react-icons/si**: brand logos (`SiTypescript`, `SiGithub`, …).

For a list rendered from a map, pick the icon from a module-level object: `const Icon = ICONS[id]`. Never create components inside render.
