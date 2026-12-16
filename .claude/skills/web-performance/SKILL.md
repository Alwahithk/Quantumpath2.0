---
name: web-performance
description: Core Web Vitals and loading performance for the QuantumPath Next.js site — bundle size, server vs client components, fonts, images, SVG, CSS and third-party scripts. Use when adding features, images, fonts, scripts or client components, when the build output grows, or when asked to make the site faster or check Lighthouse scores.
---

# Web performance

## Targets (mobile, 4G)

LCP < 2.5s · INP < 200ms · CLS < 0.1 · First Load JS per route ≤ ~110 kB (today ≈ 108 kB; `/contact` ≈ 144 kB because of the form and zod).

## Baseline first

```bash
npm run build
```

Read the route table and note the First Load JS of the pages you will touch. Compare after your change; explain any increase over 5 kB.

## Rules

1. **Server Components by default.** Every `"use client"` file ships JS. Keep client islands small (`reveal.tsx`, `header.tsx`, `contact-form.tsx`). Do not import large data (`services.ts`) into client components unless they already do.
2. **No new runtime dependencies** without agreement. Prefer CSS and SVG for effects. Import lucide icons by name (tree-shaken).
3. **Fonts.** Self-hosted variable fonts via `@fontsource-variable` (Inter, Manrope). Do not add Google Fonts links (also blocked by the CSP) or extra weights or families.
4. **Images.** Use SVG for logos and illustrations. For photos use `next/image` with `width`/`height` or `fill` plus `sizes`, `priority` only for the LCP image, AVIF/WebP (configured in `next.config.ts`). Compress before committing (WebP/AVIF under ~200 kB).
5. **LCP element** is the hero H1 text — keep it in server HTML, with no JS-dependent opacity at load beyond `animate-fade-up`.
6. **CLS.** Reserve space for anything that loads later (form `Suspense` fallback has a fixed height; keep it). Give SVGs a `viewBox` and an aspect ratio.
7. **CSS.** Tailwind 4 purges unused classes; avoid huge arbitrary-value lists and avoid `@apply` chains in new components.
8. **Animations** only on `transform`/`opacity`; limit large `blur-3xl` glows (expensive to paint) to one per section.
9. **Third-party scripts.** None today except optional Turnstile on the contact page. Any new script needs a CSP update in `next.config.ts` and user approval; load with `next/script` `strategy="lazyOnload"`.
10. **Static by default.** Pages are prerendered; do not add `cookies()`, `headers()` or `no-store` fetches to marketing pages.

## Common mistakes

- Adding `"use client"` to a page to use one hook — extract a small client component instead.
- Importing a whole icon set or a date library for a single use.
- Putting a large PNG in `public/` and rendering it with a plain `<img>`.
- Background video in the hero.

## Check procedure

1. `npm run build` — compare the route table with the baseline.
2. Start the production server (`npx next start -p 3100`) and run Lighthouse (mobile) on `/`, `/services` and `/contact` from Chrome DevTools. Performance ≥ 90.
3. In the Network panel: total transfer for `/` under ~350 kB, no 404s, fonts load once.
4. Check that the Performance panel shows no layout shifts after load.
