---
name: premium-ui-design
description: Visual design direction for the QuantumPath website — layout, typography, hierarchy, colour, depth and section composition at the level of a premium agency or enterprise SaaS site. Use when designing or restyling any page, section, hero, card, pricing block, navigation or mega menu, or when asked to make something look "more premium", "more modern" or "less generic".
---

# Premium UI design

Design for a technology company that sells trust: calm, confident, precise. Think enterprise SaaS and top-tier agency sites, not template marketplaces.

## Before you design

1. Read `src/app/globals.css` (`@theme` tokens), `src/components/ui.tsx` and `src/components/sections.tsx`. Every new section must be built from these first.
2. Open the page in the browser at desktop (1280) and mobile (375) widths and screenshot the current state.
3. Write one sentence stating the job of the section ("convince a CTO we can run their Azure estate"). If you cannot, the section should not exist.

## Brand foundation (do not change without being asked)

| Token | Value | Use |
|---|---|---|
| `navy` | `#001A3D` | Headings, dark bands, logo nucleus |
| `electric` | `#0A7CFF` | Logo blue: graphics, icons, highlights, large text only |
| `royal` / `royal-700` | `#0062D6` / `#004FB0` | Body-size links, buttons (passes 4.5:1 on white) |
| `slate-text` | `#3F536D` | Secondary text |
| `mist` / `line` | `#F4F7FB` / `#E2E8F0` | Alternate section background, borders |
| `cyan` | `#6CB4FF` | Accent text on navy only |

Fonts: Manrope (`font-display`) for headings, Inter (`font-sans`) for text. The logo is `LogoMark` in `src/components/logo-mark.tsx`; its orbit motif (`OrbitOutline` in `ui.tsx`) is the site's signature graphic. Use it sparingly — one per viewport at most.

## Principles

- **Hierarchy first.** Each section has exactly one dominant element (usually the heading). Size ratio heading:body ≈ 2.2–3.5×. Eyebrow → heading → lead → content → action.
- **Typography.** Headings `font-extrabold`, tracking about `-0.02em` to `-0.03em`, line-height 1.05–1.15. Body 15–18px, line-height 1.6–1.7, measure 60–75 characters (`max-w-xl`/`max-w-2xl`). Sentence case for headings; uppercase only in `.eyebrow`.
- **Whitespace.** Sections use `py-20 sm:py-28` (major) or `py-16 sm:py-24` (inner pages). Card padding `p-7 sm:p-8`. Gaps `gap-5` for card grids. Never shrink spacing to fit more content — cut content instead.
- **Rhythm.** Alternate white and `bg-mist` sections, with at most one navy band per page plus the CTA. Vary layouts: centred heading → asymmetric grid → split layout. Never stack three identical card grids.
- **Depth.** Borders (`border-line`) plus `--shadow-card` are the default. Use blur glows only behind navy bands, one per section, at low opacity.
- **Colour discipline.** About 80% neutral, 15% navy, 5% blue. Gradients only as soft backgrounds or one highlighted word — never on body text, buttons or every card.
- **Imagery.** Prefer purposeful SVG built from brand geometry over stock photos or generic 3D blobs.

## Component patterns

- **Hero:** eyebrow, H1 (≤ 10 words per line, two lines max on desktop), one-sentence lead, a primary and a secondary button, optional proof row. Visual on the right; on mobile it goes below the text.
- **Service cards:** icon tile, title, one-line summary, links. No more than 3 bullet points. Whole card clickable only if it has a single destination.
- **Pricing (if requested):** 3 tiers maximum, middle tier visually emphasised (navy background or a `ring-2 ring-electric`), monthly/annual toggle only if both prices are real. Never invent prices — use placeholders and flag them.
- **Mega menu:** already in `header.tsx` (four columns by category). Extend it rather than replacing it; keep keyboard and Escape handling.
- **CTA band:** `CtaSection` with page-specific `title`/`lead` props. Never reuse the default wording on more than one page.

## Avoid (the "AI-generated website" look)

- Repeating the same message in the hero, a feature strip, a services grid and an about box.
- Purple-to-pink gradients, glassmorphism everywhere, floating 3D shapes, emoji icons.
- Every card with a gradient icon, a gradient border and a hover lift all at once.
- Generic headlines ("Unlock the power of…", "Elevate your business…").
- Invented statistics, testimonials, client logos or certifications.

## Quality check

- [ ] Squint test: the most important thing on each screen is obvious.
- [ ] No two sections on the site share a headline or lead paragraph.
- [ ] Spacing, radius (`rounded-2xl` cards, `rounded-xl` buttons) and shadows match existing components.
- [ ] Checked at 375, 768, 1280 and 1440 widths.
- [ ] Then run the `visual-quality-assurance` and `accessibility-audit` skills.
