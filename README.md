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

`POST /api/contact` validates input with Zod (shared by browser and server), then sends two emails through **Zoho Mail SMTP** using [Nodemailer](https://nodemailer.com):

1. **Admin notification** to `info@quantumpath.digital`: every submitted field, request type, time, IP, page and browser. Reply-To is the visitor, so you can answer straight from your inbox.
2. **Acknowledgement** to the visitor: a short branded confirmation. On purpose it does not repeat the visitor's message, so nobody can use the form to send their own text to someone else's address.

If the admin notification fails, the visitor sees an error and nothing is lost silently. If only the acknowledgement fails, the enquiry still counts as sent and the error is logged.

Code: `src/app/api/contact/route.ts`, `src/lib/mail/mailer.ts` (SMTP transport), `src/lib/mail/templates.ts` (email content).

| Variable | Required | Purpose |
|---|---|---|
| `SMTP_HOST` | **Yes** | Zoho SMTP server, e.g. `smtppro.zoho.com` / `smtppro.zoho.in` / `smtppro.zoho.eu` |
| `SMTP_PORT` | No | `465` (SSL, default) or `587` (STARTTLS) |
| `SMTP_SECURE` | No | `true` for 465, `false` for 587; worked out from the port if empty |
| `SMTP_USER` | **Yes** | Zoho mailbox used to sign in, e.g. `info@quantumpath.digital`. Also the From address |
| `SMTP_PASS` | **Yes** | Zoho password or Application-Specific Password (server-only, never commit it) |
| `MAIL_FROM_NAME` | No | Sender name, default `QuantumPath Digital Solutions` |
| `CONTACT_TO_EMAIL` | No | Who receives every enquiry. Defaults to `wahith@quantumpath.digital` and `ajaykishore@quantumpath.digital` (`src/lib/site.ts`); setting it replaces them |
| `CONTACT_TO_SALES` | No | Inbox for "Start a new project" and "Book a free consultation"; extra copy on top of the main recipients |
| `CONTACT_TO_SUPPORT` | No | Inbox for "Support for an existing system"; extra copy on top of the main recipients |
| `CONTACT_TO_PARTNERSHIPS` | No | Inbox for "Partnership"; extra copy on top of the main recipients |
| `CONTACT_TO_CAREERS` | No | Inbox for "Careers"; extra copy on top of the main recipients |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | No | Cloudflare Turnstile spam check |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site URL (default `https://quantumpath.digital`) |

If `SMTP_HOST`, `SMTP_USER` or `SMTP_PASS` is missing, the form **does not pretend to succeed**: it returns a 503 and tells the visitor to email or call instead. The server log names the missing variables (never their values).

Spam protection: hidden honeypot field, minimum fill time, same-origin and JSON content-type checks, per-IP (5) and per-email (3) rate limits per 10 minutes, no links or control characters in name/company, at most 3 links in the message, and optional Turnstile. The rate limit is held in memory per server instance; for heavy traffic on serverless hosting, swap it for a shared store such as Upstash Redis.

## Search visibility (SEO)

Built in: unique titles, descriptions and canonical URLs per page; Open Graph/Twitter share cards;
Organization, WebSite, Service, BreadcrumbList and FAQPage structured data; `/sitemap.xml`, `/robots.txt`,
`/manifest.webmanifest` and `/llms.txt` (a plain-text summary for AI search tools).

After going live:

1. **Google Search Console**: add the property, choose *HTML tag*, put the code in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, verify, then submit `https://<your-domain>/sitemap.xml`.
2. **Bing Webmaster Tools**: same with `NEXT_PUBLIC_BING_SITE_VERIFICATION` (or import from Search Console).
3. **Google Business Profile**: create or claim it with the same name, phone and website as `src/lib/site.ts`.
4. **Analytics** (optional): set `NEXT_PUBLIC_GA_ID`. If you have EU/UK visitors, add a cookie-consent banner first.
5. Keep FAQ answers (`src/lib/faqs.ts`) and testimonials (`src/lib/testimonials.ts`) true; search engines penalise markup that doesn't match the page.

## Deploy on Vercel

1. **Zoho Mail:** sign in to Zoho Mail as `info@quantumpath.digital`. If two-factor authentication is on, create an *Application-Specific Password* (My Account → Security → App Passwords) and use it as `SMTP_PASS`. Make sure SMTP access is allowed for the mailbox (Zoho Mail → Settings → Mail Accounts → IMAP/POP/SMTP).
2. **Deliverability DNS:** at your domain registrar, confirm Zoho's SPF (`include:zoho.com`, or `zoho.in` / `zoho.eu`) and DKIM records for `quantumpath.digital` are in place (Zoho Mail Admin Console → Domains → Email configuration). Adding a DMARC record is recommended.
3. **Vercel:** push this folder to a GitHub repository and import it at vercel.com/new (framework: Next.js, no build settings to change). Alternatively run `npx vercel` in this folder.
4. In the Vercel project go to **Settings → Environment Variables** and add `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS` (plus any optional ones) for Production and Preview. Mark `SMTP_PASS` as *Sensitive*. Redeploy so the new values take effect.
5. **Domain:** in Vercel **Settings → Domains** add `quantumpath.digital` and `www.quantumpath.digital`, then update the DNS records your registrar needs as Vercel instructs.
6. **Test:** submit the contact form on the live site with an address you can read. Check that the notification reaches info@quantumpath.digital and the acknowledgement reaches you (check spam the first time). If nothing arrives, open the deployment's **Logs** in Vercel and look for `[contact]` lines: `EAUTH` means wrong user/password or SMTP not enabled; `ETIMEDOUT`/`ECONNECTION` usually means the wrong host or port.

## Editing content

- Service text, capabilities and the contact form's service list: `src/lib/services.ts`
- Cloud platform cards: `cloudPlatforms` in `src/lib/services.ts`
- Navigation, contact details, logo: `src/lib/site.ts`
- Colours and fonts: `@theme` block in `src/app/globals.css`

## Content notes

- No testimonials, client logos, statistics, awards or certification names were invented.
- Cloud providers are shown with text marks, not official logos, together with a trademark notice and a clear statement that QuantumPath is not presenting itself as an official partner. Add official partner badges only once that status is confirmed and the provider's brand guidelines allow it.

© 2026 QuantumPath Digital Solutions. All Rights Reserved.
