---
name: frontend-audit
description: Use when reviewing a marketing or e-commerce frontend before client handoff, demo, or sale. Produces a categorised findings report covering content, performance, design, accessibility, SEO, and conversion - not generic checklists, but the specific issues a paying client will notice in the first 30 seconds.
---

# Frontend Audit (pre-sale / pre-demo)

Marketing sites are sold on perceived quality. This skill is a checklist
for the **specific failures** that destroy perceived quality on a static
React/Vite/Tailwind marketing site, ordered by what a buyer notices first.

## How to use

Walk the page top-to-bottom in a real browser at desktop and mobile
widths. For each section, run the checks below. Record findings in
`AUDIT.md` at the project root using the report template at the bottom.

Don't combine audit and fixing in one pass. Audit → categorise → plan →
fix. The `get-shit-done-planner` skill does the categorisation step.

## Tier 1 — content correctness (a buyer spots in 10 seconds)

- [ ] No lorem ipsum / placeholder copy anywhere.
- [ ] Real business name used consistently (header, title, footer).
- [ ] Real address, phone, email — and they match across header/footer/contact.
- [ ] Currency symbol matches the market (₹ vs $ vs £).
- [ ] Copyright year is **this** year.
- [ ] Dates on news/blog items are recent and not all identical.
- [ ] Every nav link goes somewhere real (no `href="#"` or anchors to nonexistent IDs).
- [ ] Every social icon links to a real account or is removed.
- [ ] Email format and country fields match (e.g. `.co.uk` paired with "New York" is broken).
- [ ] Page `<title>` and meta description describe **this** business.

## Tier 2 — asset weight (browsers reveal this in seconds)

- [ ] Total page weight under 3 MB on first load (`du -sh dist/`).
- [ ] No single image over 300 KB unless it is the hero, and even then prefer < 500 KB.
- [ ] All raster images served as compressed JPG or WebP, not PNG, unless transparency is needed.
- [ ] Below-the-fold images use `loading="lazy"` and `decoding="async"`.
- [ ] Hero image preloaded (`<link rel="preload" as="image">`) or inlined.
- [ ] Image `width` and `height` attributes set to prevent CLS.
- [ ] Fonts subset and `font-display: swap` (or preconnect set, as a minimum).

Quick check: `find public -type f \( -iname "*.jpg" -o -iname "*.png" \) -size +500k -exec du -h {} \; | sort -hr`

## Tier 3 — design & polish

- [ ] Hero has clear value prop visible above the fold at 1366×768 and at iPhone SE width.
- [ ] Primary CTA stands out from secondary CTA (color or weight contrast).
- [ ] Type hierarchy is consistent across sections (don't mix h2 sizes).
- [ ] Section rhythm is intentional — alternating background colors or generous whitespace.
- [ ] Cards use a consistent aspect ratio per section.
- [ ] Hover states exist on every interactive element.
- [ ] No janky scroll, no layout shift on image load.
- [ ] Dark/cream/orange brand colors are applied to brand surfaces, not random elements.
- [ ] Animations have purpose (drawing attention) — not motion for motion's sake.
- [ ] Reveal-on-scroll animations stagger; nothing reveals as one big blob.

## Tier 4 — accessibility

- [ ] Every `<img>` has meaningful `alt` (or empty `alt=""` for decorative).
- [ ] Decorative SVG icons have `aria-hidden="true"`.
- [ ] Focus-visible outline preserved on all interactive elements.
- [ ] Mobile menu trap focus and close on Esc.
- [ ] Color contrast ≥ 4.5:1 for body text, 3:1 for large text.
- [ ] No critical info conveyed by color alone.
- [ ] Headings nest correctly (`h1` → `h2` → `h3`, no skips).

## Tier 5 — SEO & sharing

- [ ] `<meta name="description">` written.
- [ ] Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`.
- [ ] Twitter card tags.
- [ ] Favicon set (and not the Vite default).
- [ ] Lang attribute on `<html>`.
- [ ] Structured data (LocalBusiness/Bakery JSON-LD) for local discovery.
- [ ] `robots.txt` and `sitemap.xml` if public.

## Tier 6 — conversion / business value

- [ ] User can answer: *what does this business sell, where, how to buy?* without scrolling.
- [ ] At least one path to a real action: phone, email, order, map.
- [ ] Map embed or address with directions link.
- [ ] Opening hours visible somewhere.
- [ ] Reviews or testimonials present (social proof).
- [ ] Order or delivery integration if relevant (Swiggy/Zomato/Uber Eats/own checkout).
- [ ] Newsletter signup if growth-relevant.

## Tier 7 — production build

- [ ] `npm run build` completes with no errors or warnings.
- [ ] `npm run preview` renders identically to dev.
- [ ] No console errors on load or interaction.
- [ ] Lighthouse: Performance ≥ 80, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95 (mobile).

## Report template

```markdown
# Audit — <project> — <date>

## Tier 1 — content correctness
**Findings:**
- <FILE:LINE> — <issue> — severity: blocker|major|minor

## Tier 2 — asset weight
…

## Summary
- Blockers: <n>
- Major: <n>
- Minor: <n>
- Estimated effort to demo-ready: <S/M/L>

## Recommended order of fixes
1. …
```

## Anti-patterns

- **Don't** lecture on best practices the project already follows. Audit
  the **gaps**.
- **Don't** invent issues to pad the report. Ten real findings beat fifty
  imagined ones.
- **Don't** mix solutions into the audit ("…and we should also rebuild
  this in Next.js"). The audit names problems; the planner picks fixes.
- **Don't** suggest a CMS / SSR / framework migration for a 6-section
  static site. Match the recommendation to the scope.
