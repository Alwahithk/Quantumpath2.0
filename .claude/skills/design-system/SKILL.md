---
name: design-system
description: The QuantumPath design system — colour, type, spacing, radius, shadow and motion tokens plus the shared component library (Button, SectionHeading, PageHero, cards, IconTile, CTA). Use when adding a token, creating or changing a shared component, auditing visual consistency across pages, or when a change would introduce a new colour, size, button or card style.
---

# Design system

Single source of truth: the `@theme` block and `@layer components` in `src/app/globals.css`, and the components in `src/components/ui.tsx` and `sections.tsx`.

## Tokens

**Colour** — `navy`, `navy-800`, `royal`, `royal-700`, `electric`, `cyan`, `mist`, `ink`, `slate-text`, `line` (values and usage are documented in the `premium-ui-design` skill). Use opacity modifiers (`bg-electric/10`, `border-white/15`) rather than new colours.

**Type scale** (px, mobile → desktop)

| Role | Size | Weight |
|---|---|---|
| Hero H1 | 36 → 54 → 60 | 800 |
| Page H1 (`PageHero`) | 30 → 40 → 50 | 800 |
| Section H2 | 30 → 40 | 800 |
| Card H3 | 18–22 | 700–800 |
| Lead | 17–18 | 400 |
| Body | 15–16.5 | 400 |
| Eyebrow | 12, uppercase, tracking 0.18em | 700 |
| Small/meta | 13–14 | 500–600 |

**Spacing** — section `py-20 sm:py-28` or `py-16 sm:py-24`; heading-to-content `mt-10`–`mt-14`; card padding `p-7 sm:p-8`; grid gap `gap-5`. Container: `.container-qp` (max 1200px).

**Radius** — cards `rounded-2xl`, large bands `rounded-3xl`, buttons/inputs/icon tiles `rounded-xl`, chips `rounded-full`.

**Shadow** — `--shadow-card`, `--shadow-card-hover`. No other shadows except the primary button glow.

**Motion** — `animate-fade-up` (hero), `Reveal` (scroll), `.orbit-particle`, `animate-menu-in`. Durations 150–300ms for UI, 600–700ms for reveals. All motion is disabled under `prefers-reduced-motion` in `globals.css`.

## Components and when to use them

| Need | Use |
|---|---|
| Any button or button-like link | `Button` — variants `primary`, `secondary`, `ghost`, `light`, `outline-light`; sizes `md`, `lg`; `arrow` prop |
| Section title block | `SectionHeading` (eyebrow, title, lead, align) |
| Inner page header | `PageHero` with `crumbs` |
| Card surface | `.card` (+ `.card-hover` only if the card is interactive) |
| Icon container | `IconTile` |
| Brand motif | `LogoMark`, `OrbitOutline` |
| Scroll reveal | `Reveal` with a `delay` of 60–90ms per item |
| Closing CTA | `CtaSection` with page-specific props |
| Form fields | `.field` class |

## Changing the system

1. Search for every usage first (`Grep` for the class or component name).
2. Prefer adding a variant or prop to an existing component over creating a near-duplicate.
3. Add a new token in `@theme` only when a value is used three or more times and has a clear role; name it by role, not appearance.
4. Update every usage in the same change — no half-migrated pages.
5. Record the change in this skill's tables.

## Anti-patterns

- One-off values like `text-[17.3px]`, `mt-[22px]`, `#1a73e8` in JSX.
- A second button style built with raw classes instead of `Button`.
- Mixing `rounded-lg` and `rounded-2xl` on sibling cards.
- Adding hover lift to non-clickable cards.

## Consistency check

- [ ] `Grep` for `bg-gradient` and `blur-3xl` — each use is intentional and limited.
- [ ] `Grep` for `#` hex colours in `src/components` and `src/app` — only in SVG artwork, OG image or email HTML.
- [ ] All buttons on a page come from `Button`.
- [ ] Headings across pages use the same scale for the same level.
