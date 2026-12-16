# QuantumPath Digital Solutions — Corporate Website

Website for **QuantumPath Digital Solutions** (https://quantumpath.digital).
Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 and Lucide icons.

## Pages

| Route | Page |
|---|---|
| `/` | Home: hero, credibility strip, services, cloud, why us, about, process, CTA |
| `/services` | All seven services with full capability lists |
| `/services/[slug]` | Seven service detail pages |
| `/cloud-solutions` | AWS, Google Cloud and Microsoft Azure |
| `/why-quantumpath` | Differentiators and comparison |
| `/about` | Company, focus areas, principles |
| `/contact` | Enquiry form and contact details |

Also included: `sitemap.xml`, `robots.txt`, Open Graph image, favicon, JSON-LD, 404, error and loading states, and security headers (CSP, HSTS, X-Frame-Options and more in `next.config.ts`).

## Run locally

Requires Node.js 18.18 or newer (20+ recommended).

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

Production build: `npm run build && npm start`

## Before launch: things to fill in

1. **Logo.** The QuantumPath logo is in `public/brand/` (full colour, white for dark backgrounds, compact and icon-only) and is wired up in `src/lib/site.ts`. The favicon and Apple touch icon are `src/app/icon.svg` and `src/app/apple-icon.png`.
2. **Contact details.** In `src/lib/site.ts`, replace the `[INSERT …]` placeholders for email, phone and location. While a value is still a placeholder it shows as "To be confirmed" and is never linked.
3. **LinkedIn.** Set `social.linkedin` in `src/lib/site.ts` to show the LinkedIn link.
4. **Contact form delivery.** Set the environment variables below.

## Contact form

`POST /api/contact` validates input with Zod (shared by browser and server), then sends an email through [Resend](https://resend.com).

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key (server-only) |
| `CONTACT_TO_EMAIL` | Where enquiries go (comma-separate several) |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain, e.g. `QuantumPath Website <website@quantumpath.digital>` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Optional Cloudflare Turnstile spam check |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (default `https://quantumpath.digital`) |

If the Resend variables are missing, the form **does not pretend to succeed**: it returns a 503 and tells the visitor the message was not sent.

Spam protection: hidden honeypot field, minimum fill time, same-origin check, per-IP rate limit (5 per 10 minutes) and optional Turnstile. The rate limit is held in memory per server instance; for heavy traffic on serverless hosting, swap it for a shared store such as Upstash Redis.

## Deploy

The easiest route is [Vercel](https://vercel.com): import this GitHub repo, add the environment variables, deploy, then point `quantumpath.digital` at it. Any Node host that runs `npm run build && npm start` works too.

## Editing content

- Service text, capabilities and the contact form's service list: `src/lib/services.ts`
- Cloud platform cards: `cloudPlatforms` in `src/lib/services.ts`
- Navigation, contact details, logo: `src/lib/site.ts`
- Colours and fonts: `@theme` block in `src/app/globals.css`

## Content notes

- No testimonials, client logos, statistics, awards or certification names were invented.
- Cloud providers are shown with text marks, not official logos, together with a trademark notice and a clear statement that QuantumPath is not presenting itself as an official partner. Add official partner badges only once that status is confirmed and the provider's brand guidelines allow it.

© 2026 QuantumPath Digital Solutions. All Rights Reserved.
