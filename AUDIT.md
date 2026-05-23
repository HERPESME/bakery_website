# Audit — Keithston Bakery website — 2026-05-04

Pre-sale audit of the static React/Vite/Tailwind marketing site at
`bakery_website/`. Scope: everything a paying client will notice in the
first 30 seconds, plus what will block the build from being delivered as
"done".

**Headline:** the site cannot be shown to a real bakery owner in its
current state. There are **6 hard blockers** (lorem ipsum, fake contact
info, dead links, and a 130 MB image folder) and **~20 high-leverage
polish items** that would push it from "demo" to "ready to sell". None
of the blockers are hard fixes.

---

## Tier 1 — Content correctness (BLOCKERS — fix before any demo)

| # | Where | Issue | Severity |
|---|---|---|---|
| C1 | `src/components/AboutUs.jsx:22-23` | Lorem-ipsum body copy ("Suspendisse ac rhoncus nisl, eu tempor urna…"). | **Blocker** |
| C2 | `src/components/PromoBanner.jsx:25-26` | Same lorem-ipsum copy as About. | **Blocker** |
| C3 | `src/components/Footer.jsx:78-80` | Address says *"South 13th street, New york America"* but contact email is `info@modrino.co.uk` — three different countries in one footer. Phone `(456) 789-12301` is a placeholder format. | **Blocker** |
| C4 | `src/components/Footer.jsx:120` | Copyright "© 2024 Bake House" — wrong year (today is 2026-05-04) and wrong business name ("Bake House" vs "Keithston" used everywhere else). | **Blocker** |
| C5 | `src/components/Footer.jsx:15-16` | Both "Recent News" cards have the **same date (June 14, 2024)** and **same title ("Puff pastry bliss.")**. Reads as broken/abandoned. | **Blocker** |
| C6 | `src/components/Navbar.jsx:4-9` | Nav links point to `#blog`, `#contact`, `#services` — only `#contact` exists (footer). `#blog` and `#services` lead nowhere. | **Blocker** |
| C7 | `src/components/Hero.jsx:30` | Primary CTA "Shop Now" links to `#products` — products section exists but has **no actual buy/order action**. The button promises a shop that isn't there. | Major |
| C8 | `src/components/Footer.jsx:47-66`, `InstagramStrip.jsx:35,55` | All social icons and "Follow Us" link to `href="#"`. No real account links. | Major |
| C9 | `index.html:7` | `<title>` is fine, but no `<meta name="description">`, no `og:*`, no `twitter:card` tags — sharing previews will be ugly. | Major |
| C10 | `index.html:5` | Favicon points to `/favicon.svg` which doesn't exist in `public/` (only `images/` is there). Fallback shows the default Vite icon. | Minor |

Currency and tone: prices are in **₹** (rupees), so the bakery is in
India — but the address says "New York America". Pick one and make
everything match.

---

## Tier 2 — Asset weight (CRITICAL performance hit)

The public-images folder is **130 MB** and the entire build (`dist/`) is
also 130 MB because every image is copied verbatim. A user opening this
page on 4G will wait 30+ seconds just for the hero, and could blow
through their data plan on a single visit.

Top offenders (`du -h`):

```
9.3M  tart-1.jpg
7.3M  muffin-3.jpg
6.5M  treat-1.jpg
6.5M  croissant-2.jpg     <-- byte-identical duplicate of croissant-1
6.5M  croissant-1.jpg
6.3M  news-1.jpg
5.7M  craft-3.jpg
5.3M  muffin-4.jpg
5.0M  product-1.png        <-- PNG used where JPG would do
4.9M  tart-3.jpg
4.7M  muffin-1.jpg
3.6M  product-2.png
3.0M  promo-bg.jpg
3.0M  product-3.png
1.5M  hero-bg.jpg
… 36 more files over 500 KB
```

| # | Issue | Severity | Action |
|---|---|---|---|
| P1 | **130 MB of images** shipped to the client. | **Blocker** | Re-encode to WebP at quality ~75. Target totals: hero 150-300 KB, gallery 80-150 KB, thumbnails 30-60 KB. |
| P2 | `croissant-1.jpg` and `croissant-2.jpg` are **byte-identical** (both 6,788,527 bytes). Likely the same source dropped in twice. | Major | Replace `croissant-2` with a different shot (almond croissant). |
| P3 | `product-1.png` through `product-3.png` are PNGs at 3-5 MB each. PNG is wrong for photographs of bread. | **Blocker** | Convert to JPG/WebP (will cut 90%+ of weight). |
| P4 | No `loading="lazy"` or `decoding="async"` on any image (`src/components/Image.jsx:34`). Below-the-fold images all load immediately. | Major | Add to `<img>` in `Image.jsx`. |
| P5 | No `width`/`height` on images → causes large layout shift as each picture loads. | Major | Add intrinsic dimensions or use `aspect-ratio` (Tailwind already gives this for grid items but not for hero/promo). |
| P6 | Hero image not preloaded. The largest above-the-fold asset is fetched after the JS bundle. | Minor | Add `<link rel="preload" as="image" href="/images/hero-bg.jpg">` in `index.html`. |
| P7 | No `srcset` for responsive images. Mobile users download desktop-sized files. | Major | Generate 3 widths per image (480/960/1440) and use `<img srcset>` or `<picture>`. |
| P8 | Google Fonts loaded with all weights for three families on every page. The 300/400/500/600/700 Inter range is overkill. | Minor | Trim to 400/600 for Inter, 700-italic for Playfair, 600 for Dancing Script. |

After fixing P1-P3 alone, total weight should drop from ~130 MB to under
4 MB.

---

## Tier 3 — Design & polish

| # | Where | Issue | Severity |
|---|---|---|---|
| D1 | `Hero.jsx` | Hero is a single static image with no motion — flat first impression. A bakery hero should feel alive (Ken Burns, steam, or a video loop). See `.claude/skills/scroll-and-video-backgrounds/SKILL.md`. | Major |
| D2 | `App.jsx:18-25` | Every section is wrapped in **one** `<Reveal>` so the whole section fades in as a single block. Cards in a grid should stagger. | Major |
| D3 | `TopProducts.jsx:38`, `ExploreMore.jsx:95`, etc. | Hover only does `scale-105`. The "info" button on product cards (`TopProducts.jsx:46-51`) does nothing when clicked. | Major |
| D4 | `OurCraft.jsx` | "Three things we never compromise on" + 3 cards is the strongest section conceptually but visually flattest. Prime spot for a sticky-scroll storytelling treatment. | Minor |
| D5 | `index.html` | Background of every section is `bg-white` (4× white sections in a row — TopProducts, PromoBanner, ExploreMore, AboutUs wrapper, FeaturedTreats, InstagramStrip). No rhythm. | Major |
| D6 | `tailwind.config.js` | The `brand-cream` color (`#F8F4EE`) is defined but only used in `OurCraft` and inside the promo card. Use it as the dominant page background to make the orange CTA pop. | Major |
| D7 | `PromoBanner.jsx` | The hardcoded heading color `text-[#7a3a1c]` (line 19) is an arbitrary brown that isn't part of the brand palette. Should use a token. | Minor |
| D8 | `Hero.jsx`, `AboutUs.jsx` | Both hero copy and About copy are left-aligned and centered respectively — neither has any decoration breaking up the text. A serif underline, a script accent, or a small icon row would lift these. | Minor |
| D9 | `ExploreMore.jsx:69-85` | Category tabs lose context when switched — no transition between tab states; it just snaps. A 200ms cross-fade reads premium for almost no work. | Minor |
| D10 | `InstagramStrip.jsx` | 4 thumbnails reused from elsewhere on the page — three of them are *literally* the same images already shown above. Looks lazy. Use 4 different images (or fewer, more striking ones). | Major |
| D11 | `Navbar.jsx:65-92` | Mobile menu is functional but the hamburger-to-X transition is instant. A 200ms rotate would feel modern. | Minor |
| D12 | `Footer.jsx:14-17` | "Recent News" section (1 image, 2 lines) is half-height of the other footer columns. Pads weirdly on desktop. Either grow it or drop it. | Minor |

---

## Tier 4 — Accessibility

| # | Issue | Severity |
|---|---|---|
| A1 | Mobile menu (`Navbar.jsx:95-118`) doesn't trap focus, doesn't close on Esc, and doesn't return focus to the toggle on close. | Major |
| A2 | Decorative SVG icons (social icons in `Footer.jsx`, the `InstagramIcon` in `InstagramStrip.jsx`, the `InfoIcon` in `TopProducts.jsx`) have no `aria-hidden="true"` and no accessible name on their parent links. Screen readers announce them as junk. | Major |
| A3 | `Footer.jsx:3-12`: social-icon links have **no accessible name** at all (no `aria-label`, no text content). | **Blocker for accessibility audits** |
| A4 | `Hero.jsx:23-27`: `h1` is the only heading, but is at line 23 *after* a script-font `<p>` ("Delicious Cafe"). Visually the script *looks* like a heading — consider whether semantic structure matches. | Minor |
| A5 | `ExploreMore.jsx:69-85`: tab pattern uses `<button>` + `onClick` but no `role="tab"`, `aria-selected`, or `aria-controls`. Screen-reader users get no tab affordance. | Minor |
| A6 | Body text on the dark hero (`white/85`) is fine, but `text-brand-dark/70` on `bg-brand-cream` (used in `OurCraft.jsx:50`) is borderline — needs contrast check. | Minor |
| A7 | No `<html lang="en">` issue is fine here (it is set at `index.html:2`). Good. | — |
| A8 | No skip-to-content link. Keyboard users have to tab through the whole nav every time. | Minor |

---

## Tier 5 — SEO & sharing

| # | Issue | Severity |
|---|---|---|
| S1 | No `<meta name="description">`. | Major |
| S2 | No Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`). Sharing on WhatsApp/Slack/Facebook will show a blank preview. | Major |
| S3 | No Twitter card tags. | Minor |
| S4 | No `application/ld+json` schema. For a local business, **`LocalBusiness` / `Bakery` JSON-LD is the single biggest SEO lever** — Google uses it for the knowledge panel and "near me" results. | Major |
| S5 | No `robots.txt`, no `sitemap.xml`. | Minor |
| S6 | Default Vite favicon (file is missing per C10). | Minor |
| S7 | Single-page site — no `/menu`, `/about`, `/contact` routes. Limits Google's ability to surface different intents. Acceptable for a "v1" but mention in handoff. | Minor |

---

## Tier 6 — Conversion / business value (this is what the bakery actually cares about)

The current site **fails the 10-second test**: a visitor cannot answer
"what does this bakery sell, where is it, and how do I get some?" without
scrolling and even then several answers are missing.

| # | Issue | Severity |
|---|---|---|
| B1 | **No address/map.** A bakery is local. There is no address, no map embed, no "directions" link anywhere prominent. Footer address is fake. | **Blocker for sale** |
| B2 | **No opening hours.** | **Blocker for sale** |
| B3 | **No order action.** "Shop Now" suggests a shop that doesn't exist. No phone number to call, no WhatsApp, no Swiggy/Zomato/UberEats integration. | **Blocker for sale** |
| B4 | **No real social proof.** The Instagram strip uses recycled product images, not real Instagram posts. No reviews, no testimonials, no Google rating. | Major |
| B5 | No "menu" page or downloadable PDF menu. Many small bakeries lean on a PDF; either build a menu page or expose one. | Major |
| B6 | No allergen / ingredient info on products — important for a bakery (gluten, dairy, eggs, nuts). | Minor |
| B7 | No newsletter signup, no email capture. Repeat business is ~70% of bakery revenue. | Minor |
| B8 | No mobile bottom-fixed "Call / Order" bar — biggest single conversion lift available for a local-business mobile site. | Minor |

---

## Tier 7 — Production build

`npm run build` was run previously (artifacts exist in `dist/`). The
`dist/` folder is 130 MB because Vite copies `public/` verbatim — **fixing
the image weights also fixes the deploy size**. No build errors observed,
but a fresh build wasn't re-run as part of this audit. Run before any
demo.

---

## Summary

- **Blockers (must fix before showing the client): 6**
  - C1, C2 — Lorem ipsum copy (AboutUs, PromoBanner)
  - C3 — Fake contact info (US address + UK email + IN currency)
  - C4 — Wrong copyright year and wrong business name
  - C5 — Duplicate news cards
  - C6 — Dead nav links
  - P1, P3 — 130 MB of images (will not load on real-world connections)
  - A3 — Social icons with no accessible name

- **Major (must fix before selling): ~14**
- **Minor: ~12**

- **Estimated effort to demo-ready: 1 day** (most blockers are copy/asset edits, not engineering).
- **Estimated effort to sell-ready: 3-5 days.**

---

## Recommended order of fixes (use the `get-shit-done-planner` framing)

### Now (½ day, zero risk, zero new deps)
1. Replace lorem-ipsum copy in `AboutUs.jsx` and `PromoBanner.jsx` with real-or-realistic placeholder copy. (C1, C2)
2. Update `Footer.jsx` — real bakery name, real address (or honest "TBD"), real email, real phone, **2026** copyright, single business name everywhere. (C3, C4)
3. Replace duplicate news cards or remove the "Recent News" column entirely. (C5)
4. Remove `#blog` and `#services` from the nav, or rename them to real anchors that exist on the page (e.g. "Menu" → `#explore`, "About" → `#about`). (C6)
5. Replace `href="#"` social links with real URLs or remove the icons entirely. (C8, A3)
6. Add `<meta name="description">` and Open Graph tags. (S1, S2)
7. Add a real favicon. (C10)

### Now (½ day, the performance pass — biggest single quality lift)
8. Re-encode all images: convert PNG → JPG/WebP, target ≤ 200 KB each, run `cwebp -q 75` or `magick … -quality 78 -strip`. Replace `croissant-2.jpg` with a different image. (P1, P2, P3)
9. Add `loading="lazy"` and `decoding="async"` in `src/components/Image.jsx`, plus `width`/`height` (or aspect-ratio wrappers everywhere it's missing). (P4, P5)
10. Add `<link rel="preload" as="image">` for the hero. (P6)

### Next (1-2 days, the polish that makes it feel premium)
11. Replace the static hero with a **subtle Ken Burns** animation, or a 10-15s muted video loop with poster fallback. See `.claude/skills/scroll-and-video-backgrounds/SKILL.md`. (D1)
12. Stagger reveal of cards in `TopProducts`, `ExploreMore`, `OurCraft`, `FeaturedTreats` (90 ms gaps, capped at 6× index). (D2)
13. Switch global page background from `bg-white` to `bg-brand-cream` and let the orange CTAs pop. Section rhythm: cream → cream-darker → photo → cream. (D5, D6)
14. Add address + opening hours + map (Google Maps embed or static map image with directions link). (B1, B2)
15. Replace "Shop Now" with a real action: `tel:` link, WhatsApp link, or Swiggy/Zomato button — whatever the bakery actually wants. (B3)
16. Replace InstagramStrip placeholder thumbnails with 4 real, distinct images. (D10)

### Later (parking lot — discuss with client before doing)
17. Add a `Bakery` JSON-LD block. (S4)
18. Mobile bottom-fixed "Call / Order" bar. (B8)
19. Build a proper Menu page (multi-page routing). (S7, B5)
20. Newsletter signup. (B7)
21. Allergen badges on products. (B6)
22. Sticky-scroll storytelling treatment for "Our Craft". (D4)
23. Functional product info modal for the `InfoIcon` button. (D3)
24. Mobile-menu focus trap + Esc-to-close. (A1)
25. ARIA-correct tabs in `ExploreMore`. (A5)

---

## What I'd say to the client

> "The structure and aesthetic are good — type pairing, palette, and
> section flow all hold up. Before this is a sellable build, three
> things have to happen: (1) real copy and contact details replace the
> placeholders in About, Promo, and Footer; (2) the image folder gets
> compressed from 130 MB to under 4 MB so the site actually loads on a
> phone; (3) the calls-to-action point at something real — a phone, a
> WhatsApp, or a delivery integration. With those three, you have a
> demo. Add a hero video loop, real address+hours, and Instagram
> integration on top of that and you have a sellable v1."
