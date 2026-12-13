---
name: new-section
description: "Scaffold a new portfolio section component (.tsx + .css), wire it into App.tsx, and add EN+PT translation keys following the codebase conventions."
disable-model-invocation: true
argument-hint: "Section name (e.g. Awards, Talks, OpenSource)"
---
# New Section Scaffolder

Create a new portfolio section component end-to-end. The user-supplied argument is the section name in PascalCase (e.g. `Awards`).

Follow the rules in:
- [component-pattern.instructions.md](../../instructions/component-pattern.instructions.md)
- [i18n.instructions.md](../../instructions/i18n.instructions.md)
- [css-theme.instructions.md](../../instructions/css-theme.instructions.md)

Reference implementations:
- [Education.tsx](../../../src/components/Education.tsx) + [Education.css](../../../src/components/Education.css): a card grid;
- [Experience.tsx](../../../src/components/Experience.tsx): bordered rows.

## Inputs to confirm with the user (only if not obvious)

1. **Section name** (PascalCase, e.g. `Awards`). It sets the file name, the component name and the kebab-case `id`.
2. **Layout:** card grid (`ui/Card`, optionally a glow variant), bordered rows, a marquee (`motion/Marquee`), or a big statement (`motion/ScrollRevealText`).
3. **Data-driven or self-contained?**
   - Data-driven: the component receives a typed prop array, built in [App.tsx](../../../src/App.tsx).
   - Self-contained: the component reads only from `translations[language].<section>` and takes no props.
4. **Render position** in [App.tsx](../../../src/App.tsx). Current order inside `<main>`: `Hero → TechMarquee → About → Skills → Interlude → Projects → GitHubProjects → Experience → Numbers → Education → Achievements → Contact`.
5. **Add to nav?** If yes, add `{ id, labelKey }` to `NAV_ITEMS` in [src/data/site.ts](../../../src/data/site.ts) and the label under `header` in the translations. Header and Footer render it automatically.

If the user gives only a name, infer reasonable defaults and proceed: self-contained, card grid, placed right before `Contact`, no nav entry. List those assumptions in the final summary.

## Steps

1. **Create [src/components/`<Name>`.tsx](../../../src/components/)** from the template in component-pattern.instructions.md:
   - `useLanguage()` from `../contexts/useLanguage`, plus `translations`;
   - `<section id="<kebab-case>" className="section <block>" aria-labelledby="<block>-title">` with `.container` inside;
   - `SectionHeading` with `eyebrow` and `title`;
   - entrance with `useBatchReveal(ref, '.<block>__item')`, or a custom `useGSAP` effect inside `gsap.matchMedia().add(MOTION_OK, …)`;
   - default export.

2. **Create [src/components/`<Name>`.css](../../../src/components/)** with component-scoped BEM-ish classes:
   - use tokens only (`var(--color-accent)`, `var(--color-border)`, `var(--font-mono)`, `var(--radius-card)`…);
   - respect the breakpoints 1200 / 1024 / 768 / 480;
   - add `prefers-reduced-motion` and `hover: none` fallbacks for anything animated or revealed on hover;
   - don't redefine `.scroll-visible` / `.scroll-hidden` or the Card internals globally.

3. **Add translation keys** to [src/i18n/translations.ts](../../../src/i18n/translations.ts) under both `en.<section>` and `pt.<section>`, with the same shape:
   - at minimum `eyebrow` and `title`;
   - use `*word*` to paint words green in text rendered by `SplitText` or `ScrollRevealText`.

4. **Wire into [src/App.tsx](../../../src/App.tsx):** import the component, render it at the agreed position, and for data-driven sections build the typed array there.

5. **Update the component table** in [.github/copilot-instructions.md](../../copilot-instructions.md): rows for Component, Anchor, Props and Purpose, plus the render order line.

## Validation

After scaffolding:
- Run `npm run lint` and fix any issues. The react-hooks v7 compiler rules and react-refresh are on.
- Run `npm run build` to confirm TypeScript passes. It catches missing PT keys.
- Do **not** start the dev server unless the user asks.

## Output

End with a short summary listing:
- files created or modified, as workspace-relative markdown links;
- assumptions made: layout, position, data-driven vs self-contained, nav inclusion;
- follow-ups left for the user, such as real content for placeholder translation values.
