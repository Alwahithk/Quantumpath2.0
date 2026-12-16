---
name: accessibility-audit
description: WCAG 2.2 AA accessibility review and fixes for the QuantumPath website — semantics, keyboard, focus, colour contrast, forms, motion and screen-reader text. Use after any UI change, before release, when building forms, menus or interactive components, or when asked to audit or fix accessibility.
---

# Accessibility audit (WCAG 2.2 AA)

## What already exists (keep it working)

- Skip link and `main#main` in `layout.tsx` / `header.tsx`.
- Mega menu and mobile menu: `aria-expanded`, `aria-controls`, Escape to close, focus return, `inert` background and scroll lock.
- Breadcrumbs with `aria-current="page"`; `aria-current` on nav links.
- Global `:focus-visible` outline in `globals.css`; reduced-motion rule.
- Contact form: labels, `aria-invalid`/`aria-describedby` error wiring, live status, honeypot hidden from assistive tech.
- Decorative SVG and icons use `aria-hidden`; meaningful graphics have `role="img"` and a label.

## Audit procedure

1. **Automated pass.** In the browser pane, run in the page console:
   - Missing alt text: `[...document.images].filter(i=>!i.hasAttribute('alt'))`
   - Heading outline: `[...document.querySelectorAll('h1,h2,h3')].map(h=>h.tagName+' '+h.textContent.trim())` — exactly one H1, no skipped levels.
   - Unnamed links/buttons: elements in `a,button` with an empty `innerText` and no `aria-label`.
   - Duplicate IDs: compare `[...document.querySelectorAll('[id]')].map(e=>e.id)` with a de-duplicated set.
2. **Keyboard.** Tab through the whole page: every interactive element is reachable, the order follows the visual order, focus is always visible, nothing traps focus except the open mobile menu, and Escape closes menus.
3. **Contrast.** Body text ≥ 4.5:1, large text (≥ 24px, or ≥ 18.7px bold) and UI components ≥ 3:1. Known pairs:
   - `royal #0062D6` on white ✔ for all text. `electric #0A7CFF` on white ≈ 3.9:1 — large text, icons and graphics only.
   - `slate-text #3F536D` on white and on `mist` ✔.
   - On `navy`: white ✔, `white/70` ✔, `cyan #6CB4FF` ✔, `white/50` — 13px+ meta text only; verify.
4. **Zoom and reflow.** 200% zoom and a 320px width: no loss of content, no horizontal scroll.
5. **Motion.** With reduced motion on, nothing animates and nothing stays hidden.
6. **Forms.** Submit the contact form empty: errors are announced, focus moves to the first invalid field, and the messages say how to fix them.
7. **Screen reader spot check** (NVDA or Narrator on Windows): landmarks (`header`, `nav` with labels, `main`, `footer`), and link text that makes sense out of context ("Learn more about Cybersecurity" via `sr-only`).

## Fix patterns

- Icon-only button → `aria-label`; the icon gets `aria-hidden`.
- Repeated "Learn more" → add `<span className="sr-only"> about {title}</span>`.
- Links that open a new tab → add "(opens in a new tab)" in `sr-only` text and `rel="noopener noreferrer"`.
- Decorative SVG → `aria-hidden` and `focusable="false"`.
- Information conveyed by colour only → add an icon or text.
- Section landmarks → `aria-labelledby` pointing to the heading ID.

## Common mistakes

- Using `electric` for small body links.
- Placing `role="img"` on an SVG and also inside a link that already has a label (double announcement).
- Hiding focus outlines with `outline-none` without a replacement.
- `hidden` content that is still focusable.

## Report format

List each issue as: page — element — WCAG criterion — severity (blocker / serious / minor) — fix applied or proposed. Re-test each fix.
