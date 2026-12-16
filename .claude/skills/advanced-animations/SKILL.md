---
name: advanced-animations
description: Motion design and micro-interactions for the QuantumPath site using CSS, Tailwind and SVG only — scroll reveals, hover states, the hero orbit, menu transitions — with reduced-motion and performance safeguards. Use when adding or changing any animation, transition, hover effect or moving graphic.
---

# Animations and micro-interactions

Motion should explain or reward, never decorate for its own sake. If removing an animation loses no meaning, it probably should not be there.

## Toolkit already in the project (use these, no animation libraries)

| Tool | Where | Use |
|---|---|---|
| `animate-fade-up` | `globals.css` `@theme` | Above-the-fold hero entrance |
| `Reveal` | `src/components/reveal.tsx` | Fade-up when scrolled into view; `delay` 60–90ms steps for staggered lists |
| `.orbit-particle` + `offset-path` | `hero-orbit.tsx`, `globals.css` | Particles travelling along the logo orbits |
| `animate-menu-in` | header mega menu | Menu open |
| Tailwind `transition` + `hover:` / `group-hover:` | Buttons, cards, links | Micro-interactions |

Do not add Framer Motion, GSAP, Lottie or similar unless the user explicitly agrees.

## Timing and easing

- Hover and focus feedback: 150–200ms, `ease-out`.
- Menus and small panels: 180–250ms.
- Reveals: 600–700ms, `cubic-bezier(0.22, 1, 0.36, 1)`, translate 12–16px at most.
- Ambient loops (orbit): 12–20s, linear, one or two elements only.
- Stagger: no more than 6 items × 90ms; total sequence under 700ms.

## Rules

1. **Animate only `transform` and `opacity`** (and `offset-distance`). Never animate width, height, top/left, box-shadow on large areas or `filter: blur`.
2. **Reduced motion.** The global rule in `globals.css` collapses durations under `prefers-reduced-motion: reduce`. Any new keyframes must still end in a sensible resting state.
3. **Content is visible without JS.** `Reveal` only adds the animation class after the observer fires; keep that behaviour.
4. **No scroll-jacking**, parallax on text, auto-playing carousels or cursor-following effects.
5. **Hover is never the only way** to reveal information; mirror with `focus-visible:`.
6. **One moving thing per viewport** in idle state (currently the hero orbit).
7. Card hover: `-translate-y-0.5`, border tint and `--shadow-card-hover` — already in `.card-hover`. Do not add scale or rotation on cards.
8. Arrow nudges: `group-hover:translate-x-0.5`–`1` on `ArrowRight`.

## Common mistakes

- Stacking `animate-fade-up` on every section so content flickers in during scroll.
- Long delays that hide content from fast scrollers.
- Infinite animations on many elements, which drain laptop and phone batteries.
- Forgetting that `offset-path` coordinates in SVG are in the user units of the element's transformed group.

## Check procedure

1. Toggle "Emulate CSS prefers-reduced-motion" (or set the OS setting) and confirm nothing moves and nothing is hidden.
2. Scroll quickly from top to bottom: no blank areas, no layout jumps.
3. In DevTools Performance, record a scroll: no long tasks or layout thrash from animations.
4. Keyboard-tab through animated elements: focus is visible during and after motion.
