---
name: bakery-ui-ux
description: Use when designing or auditing the layout, palette, typography, and copy of a bakery, café, or food-business marketing site. Covers what makes a bakery site feel warm and premium versus generic, and the specific sections a bakery site needs that a SaaS template will miss.
---

# Bakery UI/UX

Bakery sites have a near-universal job-to-be-done: convince a hungry
visitor in 30 seconds that this place is real, nearby, fresh, and
worth a visit or order. This skill captures the design vocabulary
that does that, and the section list a bakery template tends to miss.

## Core moves

### 1. Palette
- **Anchor on warmth.** Cream/off-white background, dark roast brown
  for body text (not pure black), terracotta or burnt orange as
  accent. Avoid pure white surfaces — they read clinical.
- **Single accent color.** Use one warm color (orange/terracotta/red)
  for CTAs, prices, hover states. Don't introduce a second accent.
- **Gold/cream for premium touches** — script headings, dividers, hover
  glow. Use sparingly so it doesn't go full wedding-cake.
- **Test contrast.** Cream-on-cream is the trap. Body text on cream
  must hit 4.5:1.

### 2. Typography
- Three families max: a display serif (italic for headlines), a body
  sans-serif, and **optionally** a script for accents like "Fresh
  Today" or category labels. Keithston already uses Playfair Display
  + Inter + Dancing Script — don't add a fourth.
- Italic display serif at 2-4× body size carries the entire visual
  identity. Don't water it down with weight 400 — use 700 italic.
- Script font is decorative only. Never for body, never for prices,
  never for navigation.
- Don't use script for product names — readability dies.

### 3. Imagery
- Bakery photography is the product. Budget for great photos before
  fancy code. A grid of mediocre shots is the #1 killer of bakery
  sites.
- Mix three shot types: hero/styled (lifestyle, hands, atmosphere),
  product (clean background, top-down or three-quarter), and process
  (kneading, oven, flour). The "Our Craft" section uses process; "Top
  Products" uses product; the hero uses lifestyle.
- **Crop tight.** A loaf of bread filling 90% of the frame beats one
  small loaf on a giant table.
- Warm color grade. Cool blue tones in food photography read as
  spoiled.

### 4. Sections a bakery site MUST have
A bakery selling locally needs all of these. If any are missing, the
site is incomplete:

1. **Hero** with the business name, tagline, and a clear primary CTA
   (Order / Visit / Menu).
2. **What we sell** — visual menu sampler with prices.
3. **Our story / craft** — 1-3 short cards on what makes you different.
4. **Where & when** — address, opening hours, map embed or directions
   link. **Non-negotiable for a local business.**
5. **How to order** — in-store, phone, delivery integration, or own
   checkout. State it clearly.
6. **Social proof** — Instagram strip, Google reviews, or a quote.
7. **Footer** with phone, email, address, opening hours (again),
   and social.

Sections a bakery site usually doesn't need: feature comparison
tables, multi-tier pricing, "trusted by" logo wall, FAQ accordion
(unless allergens / large orders).

### 5. Copy
- **Concrete beats abstract.** "Stone-milled flour, farm eggs, sweet
  cream butter" beats "premium ingredients".
- **Active first-person voice.** "We bake every loaf at sunrise" beats
  "Our loaves are baked at sunrise".
- **Numbers.** "120 loaves a day, gone by 2pm" is more persuasive
  than "fresh daily".
- **No corporate filler.** Skip "passionate", "curated", "artisanal" —
  they signal that you have no real differentiator.
- Replace any lorem ipsum with **placeholder copy that actually
  fits the section's job** if real copy isn't ready, so the layout
  doesn't lie about its proportions.

### 6. Pricing & currency
- Price every product visible in galleries. A bakery site without
  prices reads as a portfolio, not a shop.
- Currency must match the audience. ₹/INR for India, no exceptions.
- Round consistently. Mixing ₹95 and ₹100 looks inconsistent — pick a
  rounding rule.

### 7. CTAs
- Primary CTA on hero must do something. "Shop Now" with no shop is a
  trust killer. If there's no online shop, change it to "View Menu" /
  "Find Us" / "Order on WhatsApp".
- Secondary CTA on hero is optional; if used, make it a text link, not
  a second button.
- CTAs scrolled into in-page anchors only work if those anchors exist.
  Audit them.

### 8. Mobile is the primary canvas
- Most local-business traffic is mobile. Design at 375px first.
- Hero text must be readable, CTA tappable (44px min), and the address
  a tap-to-call/tap-for-directions link.
- Bottom-fixed "Order" / "Call" bar is a common pattern that works
  well for bakeries and converts higher than a static button.

## Anti-patterns

- ❌ Stock photos that don't match the actual menu. Visitors will
  notice when they walk in.
- ❌ Carousels that auto-advance. Users miss them. Use a grid.
- ❌ "Hero slider" with 3-5 slides. Pick one strong image.
- ❌ Modal pop-up newsletter signup on first paint.
- ❌ Cookie banner taking 30% of the screen.
- ❌ Massive logo in the navbar. 32-48px tall is plenty.
- ❌ Centred-everything layouts past the hero. Eyes need varied
  rhythm.
- ❌ Generic "Welcome to our website" headlines.

## Quick gut-check questions

When auditing or designing, ask:
1. If I had 10 seconds, would I know what this place sells, where
   it is, and how to get some?
2. Could a competitor's logo replace this one without changing
   anything else? If yes, the brand is too generic.
3. Does the Instagram grid look better than this site? If yes, the
   site needs work — that's the realistic comparison bar.

## Pair with

- `bakery-animations` — motion vocabulary for these sections.
- `scroll-and-video-backgrounds` — hero treatments.
- `frontend-design:frontend-design` — broader visual quality bar.
- `frontend-audit` — pre-handoff checklist.
