# Mobile Audit — Keithston Bakery — 2026-05-04

Walkthrough of the site at iPhone SE (375 × 667) and iPhone 14 (390 × 844)
widths, focused on the things that *actually* hurt mobile UX rather than
generic mobile checklists.

**Headline:** the site is *responsive* (it doesn't break at any width) but
it is **not yet mobile-polished**. The biggest single issue is iOS Safari
auto-zooming every form field because the inputs are below 16px — every
tap on the contact form will zoom the viewport. Plus several tap targets
sit at 28-36px when Apple HIG / Google MAGT both require ≥44px.

## Tier 1 — mobile UX blockers (fix before any phone demo)

| # | Where | Issue | Why it hurts |
|---|---|---|---|
| M1 | `ContactForm.jsx:178,189,202,219` — all 4 fields | Inputs use `text-sm` (14px). iOS Safari **auto-zooms** the viewport on focus when input font-size < 16px. | Every tap on Name/Email/Subject/Message zooms the page. User has to manually pinch out after each field. |
| M2 | `Navbar.jsx:88-112` — hamburger button | The button wraps an `h-7 w-7` SVG (28px) with **no padding** around it. Effective touch target ≈ 28×28 px. | Apple HIG and Google's Material guidelines require **≥44×44 px**. Tappers will miss. |
| M3 | `TopProducts.jsx:46-51` — product info button | `h-7 w-7` round button = 28px tap target. Also it currently doesn't do anything when tapped. | Below 44px AND a dead control — worst-of-both. |
| M4 | `Navbar.jsx:138` — mobile menu links | `py-2 text-sm` → ~36px total height per link. | Below 44px; users tap between links accidentally. |

## Tier 2 — major mobile issues

| # | Where | Issue |
|---|---|---|
| M5 | `ContactForm.jsx` form fields | `py-2.5` + `text-sm` produces ~38-40px total height. Borderline tap target even after fixing M1. |
| M6 | `ExploreMore.jsx:80` — category tabs | `pb-3` with only bottom padding ≈ 32px tall. Six tabs in a wrap-row are easy to mistap on mobile. |
| M7 | `InstagramStrip.jsx:65-71` — "Follow Us" CTA | `px-5 py-2.5 text-sm` ≈ 38px. |
| M8 | `PageHeader.jsx:20` | `pt-32` (128px) on mobile pushes the page title too far down on a 667px-tall iPhone SE — ~30% of header is whitespace. |
| M9 | `Hero.jsx:104` | `min-h-[680px]` is fixed; on a 568px-tall device the hero forces vertical scroll past 100vh. (Rare device class but possible.) |
| M10 | `Footer.jsx` — phone/email/address links | Inline `<a>` text-sm tap targets — ~20px tall each. Hard to hit accurately. |
| M11 | `ContactForm.jsx:148` — Map iframe | `h-56` (224px) — small on tall phones. Should grow to ≥320px. |

## Tier 3 — minor / polish

| # | Issue |
|---|---|
| M12 | No skip-to-content link for keyboard users on mobile (Tab from address bar lands in the navbar nest). |
| M13 | Promo banner heading `text-4xl md:text-5xl` at 36px on a small phone leaves the right side of "20% Off Your First Order" tight against the gradient overlay edge. |
| M14 | Hero CTA "See the Menu" + "Our Craft →" stacks fine, but at 375px the second link wraps under tightly. Could use a small gap-y. |
| M15 | `<select>` field on mobile uses native picker (good), but the chevron isn't styled — looks plain compared to `<input>`. |
| M16 | Form labels don't increase tap-area for the input itself — clicking a label *does* focus the field thanks to `htmlFor`/`id` (correct), but visually the label feels disconnected because there's no `cursor-pointer`. |

## Tier 4 — what's *already* mobile-good

To not over-engineer the fix list, here's what I'm not changing:

- Navigation: `Navbar` already has hamburger, focus trap, Esc-to-close, and ARIA wired up.
- Layout: every grid uses `grid-cols-1`/`sm:`/`md:` correctly; no horizontal overflow at any width.
- Typography: hero `text-5xl` (48px) on mobile is correct — large enough to read but doesn't push the CTA below the fold on a 568px phone.
- Image weights: 130 MB → 15 MB pass already done; lazy-loading on; mobile data-friendly.
- Hero video: pauses off-screen via `IntersectionObserver`; reduced-motion bypassed entirely; all 4 clips silent + `playsInline`. 11 MB total but `preload="metadata"` so only the first ~50 KB of the active clip downloads upfront.
- ContactForm: stacks 1-column on mobile correctly; map renders inline below the contact card on small screens.
- Footer: 3-column grid stacks vertically on mobile cleanly.

## Summary

- Tier 1 (blockers): **4** — all are 1-line CSS fixes.
- Tier 2 (major): **7**
- Tier 3 (polish): **5**

Total fix budget: **~30 minutes** to do Tier 1 + Tier 2.
