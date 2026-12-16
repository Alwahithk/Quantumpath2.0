---
name: visual-quality-assurance
description: Final visual QA pass for the QuantumPath website in a real browser — screenshots at several widths, alignment, spacing, typography, brand and logo usage, broken states and cross-page consistency. Use before telling the user a UI change is done, after any redesign or restyle, or when asked to check, review or polish how the site looks.
---

# Visual quality assurance

Code that builds is not the same as a page that looks right. Always look at it.

## Setup

```bash
npm run build
npx next start -p 3100   # port 3000 may already be taken on this machine
```

Open `http://localhost:3100` in the built-in browser pane. Use `resize_window` to set widths and reset to `desktop` when finished. Stop only servers you started.

## Pages to check

`/`, `/services`, one service page (e.g. `/services/cloud-infrastructure-management`), `/cloud-solutions`, `/why-quantumpath`, `/about`, `/contact`, a 404 (`/does-not-exist`).

Before screenshots on long pages, force scroll reveals visible:
`document.querySelectorAll('.reveal').forEach(e=>e.classList.add('reveal-animate'))`

## Checklist (per page, at 375, 768, 1280 and 1440)

**Layout**
- [ ] Content aligns to the `.container-qp` edges; nothing sticks out or is clipped.
- [ ] No horizontal scroll; no overlapping elements (especially hero orbit labels).
- [ ] Section spacing follows the design-system scale; no cramped or oversized gaps.
- [ ] Card heights in a row are equal; buttons in cards align to the bottom.

**Typography**
- [ ] Headings don't leave a single orphan word on the last line where avoidable (use `text-balance`).
- [ ] No text over 75 characters per line in body copy.
- [ ] Consistent capitalisation (sentence case headings, uppercase eyebrows).

**Brand**
- [ ] Logo: correct orbit mark (two blue orbits, navy nucleus, particle with gap ring), wordmark "Quantum" navy / "Path" blue, "DIGITAL SOLUTIONS" tracked. On navy the nucleus is white and the gap matches the background.
- [ ] Logo never stretched, recoloured or placed on a busy background; clear space at least the nucleus diameter.
- [ ] Colours come from tokens; blue used sparingly.

**States**
- [ ] Hover, focus-visible and active states on buttons, links, cards and menu items.
- [ ] Mega menu and mobile menu open and close cleanly.
- [ ] Contact form: empty submit (errors), and the "not configured" message when email isn't set up.
- [ ] Reduced motion: nothing animates and all content is visible.

**Content**
- [ ] No duplicated headings or paragraphs across pages.
- [ ] No placeholder text visible except deliberate "To be confirmed" contact details.
- [ ] Console has no errors (`read_console_messages` with `onlyErrors`).

## Reporting

For each issue give the page, width, a short description and the fix. Fix what you can, re-screenshot the same view to confirm, and tell the user plainly what was checked and what was not (e.g. Safari or real devices not tested).
