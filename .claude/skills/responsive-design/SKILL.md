---
name: responsive-design
description: Mobile-first responsive layout rules and testing for the QuantumPath site with Tailwind CSS 4 breakpoints. Use when building or changing any layout, grid, navigation, hero, table or image, when something looks wrong on phone or tablet, or before shipping any visual change.
---

# Responsive design

## Breakpoints (Tailwind defaults)

`sm` 640 · `md` 768 · `lg` 1024 (desktop nav appears) · `xl` 1280. Write the mobile style first, then add larger-screen overrides.

## Test widths

320 (smallest phone), 375 (common phone), 768 (tablet portrait), 1024 (small laptop / nav switch), 1280, 1440. In the browser pane use `resize_window` with the `mobile` / `tablet` presets or custom sizes, and reset to `desktop` afterwards.

## Rules

1. **Single column first.** Grids start as `grid gap-5`, then `sm:grid-cols-2`, then `lg:grid-cols-3` or `lg:grid-cols-12` spans. Never use fixed-width columns.
2. **No horizontal scroll.** `document.documentElement.scrollWidth` must equal `window.innerWidth` at every test width. Decorative absolutely positioned elements live inside `overflow-hidden` parents.
3. **Type scales down.** Headings use stepped sizes (`text-[36px] sm:text-[54px] lg:text-[60px]`); body text is never below 15px on mobile; long words (emails, URLs) use `break-words`.
4. **Touch targets** are at least 44×44px (`min-h-11`, `size-11`). Spacing between adjacent tap targets is at least 8px.
5. **Buttons** stack full-width on mobile (`flex flex-col sm:flex-row`).
6. **Navigation.** Below `lg` the header shows the menu button and the full-screen mobile panel in `header.tsx`; keep its body scroll lock, `inert` background and Escape handling intact.
7. **Hero visual** (`hero-orbit.tsx`) sits below the text on mobile; labels shrink and hide icons below `sm`. Make sure chips never cover the nucleus.
8. **Tables and comparisons** become stacked cards on mobile (see the Why page comparison).
9. **Images** use `next/image` with `sizes`, or SVG. Set width/height or an aspect ratio to avoid layout shift.
10. **Hide decoration, not content.** `hidden lg:block` is fine for ornaments such as `OrbitOutline`; never hide information on mobile.

## Common mistakes

- Designing at 1440 and "fixing" mobile afterwards with many `max-*` overrides.
- `h-screen` on mobile — use `min-h-dvh` or content height.
- Absolute-positioned labels overlapping at in-between widths (check 900px as well).
- Hover-only interactions with no tap or focus equivalent.

## Check procedure

1. Load each changed page at all six widths and take a screenshot.
2. Run `[document.documentElement.scrollWidth, innerWidth]` in the page at 320 and 375.
3. Open and close the mobile menu; tab through it with the keyboard.
4. Rotate check: 812×375 landscape for the hero.
