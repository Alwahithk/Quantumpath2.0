---
name: conversion-optimization
description: Conversion-focused content and UX for the QuantumPath website — calls to action, enquiry paths, page messaging, trust signals, the contact form and removing repetition. Use when writing or editing page copy, CTAs, hero messaging, service pages or the contact flow, or when asked to get more enquiries or leads from the site.
---

# Conversion optimisation

The site's single conversion goal is a **qualified enquiry** through `/contact` (form in `src/components/contact-form.tsx`). Every page should make the next step obvious without shouting.

## Messaging rules

1. **One message per section, once per site.** Before writing a heading or lead, search the codebase (`Grep`) for similar wording. No two pages may share a headline, lead paragraph or CTA title.
2. **Specific beats generic.** Say what is done, for whom, and the outcome: "Monitoring, patching and backups under an agreed scope" rather than "Comprehensive IT solutions".
3. **Visitor's problem first**, company second. Headlines answer "what do I get?"; About-style copy belongs on `/about`.
4. **Be truthful.** Never invent statistics, client names, testimonials, certifications, partner status or prices. If proof is needed, add a clearly marked placeholder and tell the user. Keep the cloud trademark/partner disclaimer.
5. **Plain language**, short sentences, British or American spelling used consistently (the site currently mixes; prefer the user's choice).

## CTA system

| Context | Primary | Link |
|---|---|---|
| General | "Discuss Your Project" | `consultationHref` |
| Service page | `service.cta` | `serviceEnquiryHref(service.enquiryOption)` (pre-selects the service) |
| Cloud | "Request a Cloud Consultation" | `consultationHref` |
| Managed support | "Ask about ongoing support" | `/contact?service=Managed%20IT%20Support#enquiry` |

- One primary CTA per viewport; secondary actions use `variant="secondary"` or `ghost`.
- `CtaSection` must get page-specific `title` and `lead` props.
- Deep links must use values from `enquiryOptions`, or the form will not pre-select them.

## Page structure checklist

- **Home:** clear hero → what we do (once) → ways to work with us → process → cloud → CTA.
- **Service page:** outcome headline → intro → capabilities and benefits → related services → service-specific CTA.
- **Contact:** short form, clear expectations ("Every enquiry is reviewed by our team"), real contact details when available (placeholders in `src/lib/site.ts`).

## Form best practice

- Keep required fields to the minimum; do not add fields without a clear use.
- Inline validation on blur and on submit; errors in plain language.
- Never pretend success — the API returns 503 when email delivery is not configured, and the UI must show that.
- Keep the spam protections (honeypot, timing, rate limit, optional Turnstile).

## Common mistakes

- Five different CTA labels for the same action on one page.
- A CTA that links to a page instead of the form when the visitor is ready to enquire.
- Long hero paragraphs (keep the lead to 1–2 sentences).
- Repeating the services list in several sections to "fill" the home page.

## Review procedure

1. Read each page top to bottom as a first-time visitor: can you say in 5 seconds what QuantumPath does and what to do next?
2. `Grep` for duplicated sentences across `src/app` and `src/components`.
3. Click every CTA and check that it lands on the correct form state.
4. Submit the form with valid and invalid data (in a local or test environment only).
