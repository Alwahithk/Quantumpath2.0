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

## Contact details

Email `info@quantumpath.digital` and US phone `+1 407-214-6700` are set in `src/lib/site.ts`, together with the LinkedIn page. No street address is shown on purpose.

## Contact form

`POST /api/contact` validates input with Zod (shared by browser and server), then emails the enquiry to **info@quantumpath.digital** through [Resend](https://resend.com). The visitor's address is set as reply-to, so you can answer straight from your inbox.

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | **Yes** | Resend API key (server-only) |
| `CONTACT_TO_EMAIL` | No | Defaults to `info@quantumpath.digital`; comma-separate to add more |
| `CONTACT_FROM_EMAIL` | No | Defaults to `QuantumPath Website <website@quantumpath.digital>` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | No | Cloudflare Turnstile spam check |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site URL (default `https://quantumpath.digital`) |

If `RESEND_API_KEY` is missing, the form **does not pretend to succeed**: it returns a 503 and tells the visitor to email or call instead.

Spam protection: hidden honeypot field, minimum fill time, same-origin check, per-IP rate limit (5 per 10 minutes) and optional Turnstile. The rate limit is held in memory per server instance; for heavy traffic on serverless hosting, swap it for a shared store such as Upstash Redis.

## Deploy on Vercel

1. **Resend (email):** create a free account at resend.com, add the domain `quantumpath.digital`, and add the DNS records Resend shows (SPF/DKIM) at your domain registrar. Wait until the domain shows *Verified*, then create an API key.
2. **Vercel:** push this folder to a GitHub repository and import it at vercel.com/new (framework: Next.js, no build settings to change). Alternatively run `npx vercel` in this folder.
3. In the Vercel project go to **Settings → Environment Variables** and add `RESEND_API_KEY` (Production and Preview). Redeploy.
4. **Domain:** in Vercel **Settings → Domains** add `quantumpath.digital` and `www.quantumpath.digital`, then update the DNS records your registrar needs as Vercel instructs.
5. **Test:** submit the contact form on the live site and check that the email arrives at info@quantumpath.digital (check spam the first time).

## Editing content

- Service text, capabilities and the contact form's service list: `src/lib/services.ts`
- Cloud platform cards: `cloudPlatforms` in `src/lib/services.ts`
- Navigation, contact details, logo: `src/lib/site.ts`
- Colours and fonts: `@theme` block in `src/app/globals.css`

## Content notes

- No testimonials, client logos, statistics, awards or certification names were invented.
- Cloud providers are shown with text marks, not official logos, together with a trademark notice and a clear statement that QuantumPath is not presenting itself as an official partner. Add official partner badges only once that status is confirmed and the provider's brand guidelines allow it.

© 2026 QuantumPath Digital Solutions. All Rights Reserved.
