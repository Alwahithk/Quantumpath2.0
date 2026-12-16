---
name: frontend-development
description: How to build and change code in this Next.js 15 App Router + React 19 + TypeScript + Tailwind CSS 4 website. Use whenever adding or editing pages, components, routes, data in src/lib, forms or API routes in the QuantumPath project, so changes follow the existing architecture instead of introducing a new one.
---

# Frontend development (QuantumPath)

## Stack and layout

- Next.js 15 App Router, React 19, TypeScript (strict), Tailwind CSS 4 (CSS-first config in `src/app/globals.css`), `lucide-react` icons, `zod` validation.
- `src/app/` — routes. Every page is a **Server Component** by default.
- `src/components/` — `ui.tsx` (Button, SectionHeading, PageHero, IconTile, OrbitOutline, LinkedInIcon), `sections.tsx` (CapabilityGrid, EngagementModels, ServiceCard, CloudPlatformCard, WhyGrid, ProcessSection, CtaSection), `header.tsx`, `footer.tsx`, `logo.tsx`, `logo-mark.tsx`, `hero-orbit.tsx`, `reveal.tsx`, `contact-form.tsx`.
- `src/lib/` — content and config: `services.ts` (all services, categories, cloud platforms, enquiry options), `site.ts` (name, contact, social, nav), `seo.ts` (`pageMetadata`), `contact-schema.ts`, `brand.ts`.

## Rules

1. **Inspect first.** Read the files you will touch and every component they import. Run `npm run build` before changing anything so you know the baseline.
2. **Content lives in `src/lib`.** Service text, nav and contact details are data, not JSX. Add a service by adding an entry to `services` in `services.ts`; pages, menus, sitemap and footer update automatically.
3. **Reuse before creating.** Use `Button`, `SectionHeading`, `PageHero`, `IconTile`, `Reveal` and `.card`/`.card-hover`/`.container-qp`/`.eyebrow`. Add a new shared component only when a pattern appears on two or more pages.
4. **Server by default.** Add `"use client"` only for state, effects or browser APIs, and keep client components small (see `reveal.tsx`). Never make a page a client component.
5. **Every page** exports `metadata = pageMetadata({ title, description, path })` and uses `PageHero` with `crumbs`.
6. **Styling.** Tailwind utilities with theme tokens (`text-navy`, `bg-mist`, `text-royal`). No hard-coded hex values in JSX except inside SVG artwork (use `brandColors` from `logo-mark.tsx`). No CSS modules, styled-components or new UI libraries.
7. **Types.** No `any`. Derive types from data (`Service`, `CloudPlatform`, `(typeof enquiryOptions)[number]`).
8. **Links.** Internal links use `next/link` (or `Button`). Contact deep links: `/contact?service=<enquiry option>#enquiry` or `consultationHref`. The `service` value must exist in `enquiryOptions` or the form ignores it.
9. **Do not break working features:** the contact form and `/api/contact` (validation, honeypot, rate limit, Resend), security headers in `next.config.ts`, JSON-LD in `layout.tsx` and service pages, and mobile menu focus handling in `header.tsx`.
10. **Dependencies.** Do not add packages unless the user agrees. Most needs are covered by Next, Tailwind and lucide.

## Common mistakes

- Putting the same copy in a component and in `services.ts` — it drifts. Read from data.
- Adding `"use client"` to a section only for an animation — use `Reveal` or CSS.
- Changing the CSP in `next.config.ts` to allow an external script without asking.
- Leaving unused imports or deleted components still imported (the build fails).

## Done means

```bash
npx tsc --noEmit
npm run build
```

Both pass. Then start the site (`npx next start -p 3100` after a build, or `npm run dev`) and check the changed pages in the browser, including the mobile menu and the contact form.
