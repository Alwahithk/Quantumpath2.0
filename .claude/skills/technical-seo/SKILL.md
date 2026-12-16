---
name: technical-seo
description: Technical SEO for the QuantumPath Next.js site — metadata, canonical URLs, Open Graph, structured data (JSON-LD), sitemap, robots, headings, internal links and crawlable content. Use when adding or renaming a page or service, changing titles or descriptions, editing URLs, or when asked to improve search visibility or check SEO.
---

# Technical SEO

## Existing setup (extend, don't replace)

- `src/app/layout.tsx` — `metadataBase`, title template `%s | QuantumPath`, default description, keywords, Organization JSON-LD (logo → `site.logo.src`).
- `src/lib/seo.ts` — `pageMetadata({ title, description, path })` sets title, description, canonical, Open Graph and Twitter for each page.
- `src/app/opengraph-image.tsx` — generated 1200×630 share image with the logo; `icon.svg` and `apple-icon.tsx` for icons.
- `src/app/sitemap.ts` — built from `mainNav` and `services`; `src/app/robots.ts`.
- `src/app/services/[slug]/page.tsx` — `generateStaticParams`, `generateMetadata` from `service.seoDescription`, Service JSON-LD.
- Canonical domain: `NEXT_PUBLIC_SITE_URL` (default `https://quantumpath.digital`).

## Rules

1. **Every page** exports metadata via `pageMetadata`. Title 30–60 characters, unique, primary keyword first; description 120–160 characters, unique, written for humans.
2. **One H1 per page** (`PageHero` or the home hero), logical H2/H3 order, no headings used only for styling.
3. **URLs** are lowercase, hyphenated and stable. If a slug changes, add a redirect in `next.config.ts` (`async redirects()`), and update internal links.
4. **New pages** are added to `mainNav` (or to the sitemap explicitly) so they appear in `sitemap.xml`.
5. **New services** go in `services.ts` with a unique `seoDescription` — the route, sitemap, menu, footer and JSON-LD follow automatically.
6. **Structured data** must describe only what is visible and true. Allowed: Organization, Service, BreadcrumbList, FAQPage (only if real FAQs are visible on the page). Never add Review/AggregateRating without real reviews.
7. **Internal links** use descriptive anchor text (the service name), not "click here". Every service page should be reachable within 2 clicks of the home page (menu + footer already do this).
8. **Content** is server-rendered text, not images of text. Avoid duplicate copy across pages — duplicate passages weaken both pages.
9. **Images** have meaningful `alt` text unless decorative.
10. **Performance** is a ranking signal — see the `web-performance` skill.

## Common mistakes

- Copying the same description into several `pageMetadata` calls.
- Forgetting `path`, which produces the wrong canonical URL.
- Adding a page outside `mainNav` and leaving it out of the sitemap.
- Blocking `/_next/` assets in `robots.ts`.
- A `noindex` left in after testing.

## Check procedure

1. `npm run build`, then start the site and open `/sitemap.xml`, `/robots.txt` and `/opengraph-image`.
2. For each changed page, check `<title>`, meta description, `link[rel=canonical]` and `og:*` tags in the rendered HTML (`document.head`).
3. Validate JSON-LD by copying it into the Schema.org validator (validator.schema.org) or Google's Rich Results Test — only after the user agrees to paste content into an external site.
4. Check the heading outline (see `accessibility-audit`).
5. Look for duplicate titles: list every `pageMetadata` title and `generateMetadata` output.
