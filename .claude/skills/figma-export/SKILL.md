---
name: figma-export
description: Use when exporting the live React/Vite site to Figma — produces self-contained static HTML files for every main page with videos replaced by their poster images, all CSS inlined as a single stylesheet, and every image copied to a flat folder. The output is designed for Figma's html.to.design plugin or any Figma HTML-import workflow. Pair with a screenshot-diff verify pass to confirm the export matches the live site before handing off.
---

# Figma Export

A two-script pipeline that captures every main page of the running site
as a static HTML file Figma can ingest, then verifies each export
matches the live page.

## When to use

- Designer needs the latest layout in Figma to iterate on visuals.
- Stakeholder wants a flat snapshot of every page.
- Before a redesign — capture the current state for reference.
- After any sizeable visual change to the live site, refresh the Figma
  copy so the design file doesn't go stale.

## What it produces

A `figma-export/` directory at the project root containing:

```
figma-export/
├── home.html
├── menu.html
├── craft.html
├── contact.html
├── style.css        # single combined stylesheet
└── images/          # every photo & illustration the pages reference
```

All four pages are self-contained — no external CDN dependencies, no
JavaScript, no video. Open any one of them directly in a browser and
the page renders identically (modulo motion) to the live site. That's
exactly what Figma's HTML import expects.

## How to run

**Pre-requisites:**
- Vite dev server running on http://localhost:5174 (`npm run dev`)
- Chrome installed at `/Applications/Google Chrome.app/`
- `puppeteer-core` already in `devDependencies`

**Export:**

```bash
node scripts/figma-export.mjs
```

The script:

1. Hits every route in order (`/`, `/menu`, `/craft`, `/contact`).
2. **Scrolls top → bottom → top** so every `IntersectionObserver`-driven
   `<Reveal>` and `<SplitReveal>` fires. Sections below the fold are
   `opacity: 0` until you scroll to them; without this step Figma sees
   them as invisible and skips them.
3. **Replaces every `<video>` with an `<img>`** pointing at the
   `poster` attribute. Figma can't render video, so the poster is the
   cleanest substitute and matches what a first-paint visitor sees.
4. **Strips `<script>` tags** and Vite's HMR injection markers.
5. **Rewrites image paths** from absolute (`/images/foo.jpg`) to
   relative (`./images/foo.jpg`) so the folder is portable.
6. **Bundles every linked stylesheet** (Vite emits a hashed CSS file
   in dev) into a single `style.css` and points each HTML file at it.
7. **Copies the entire `public/images/`** to `figma-export/images/`.

## Verifying the export

After running the export, run the verify pass:

```bash
node scripts/figma-export-verify.mjs
```

It takes a full-page screenshot of:
1. The live dev page at `http://localhost:5174/<route>`
2. The exported `figma-export/<route>.html` opened via `file://`

Both at 1440×900, then writes them side-by-side to
`/tmp/figma-export-verify/` so you can eyeball the diff. The script
also reports the screenshot byte-size delta — large deltas
(>15% difference) usually mean a Reveal didn't fire, an image path
broke, or the CSS bundle drifted.

## Importing to Figma

1. **html.to.design plugin** (recommended, free tier handles this size)
   - Open the plugin in Figma → "Import from file"
   - Zip the `figma-export/` folder, drop the zip in
   - The plugin recreates each page as a frame in the current Figma file.

2. **Builder.io's Figma plugin** — paste the URL of a hosted version
   of any `*.html` file (e.g. host on Netlify drag-drop) into the plugin.

3. **Manual reference** — open each HTML in a browser, screenshot at
   spec'd dimensions, drop those into Figma as image references.

## Anti-patterns

| Don't | Why |
|---|---|
| Export from `dist/index.html` directly | It's the empty React shell — actual page content isn't rendered until JavaScript runs. Always use Puppeteer to capture post-hydration DOM. |
| Keep `<video>` in the export | Figma can't render video. The export script replaces every `<video>` with its `poster` image — preserves the visual without the playback. |
| Skip the scroll-trigger pass | IntersectionObserver-driven reveals stay at `opacity: 0` until they enter the viewport. The exporter scrolls top→bottom→top to fire every reveal before capture. |
| Assume `mask-image` / `mix-blend-mode` survive | Figma's HTML parsers approximate modern CSS. Some atmosphere (the bread-band mask, the doodle watermark blend) will be flatter in the imported version. That's a Figma limitation — not the export's fault. |
| Run while the dev server has errors visible | The exporter captures *whatever is on the page* — so an HMR error overlay would end up in your Figma file. Verify the dev server is clean before exporting. |
| Re-run on every minor change | The export is a snapshot, not a sync. Run it at meaningful checkpoints (end of a sprint, before a designer review) — don't burn time refreshing it after every commit. |

## Troubleshooting

- **Blank page in export**: the dev server died mid-export. Restart `npm run dev`, re-run.
- **Missing images in Figma**: `images/` folder didn't make it into the zip. The plugin needs the whole tree, not just the HTML.
- **Layout looks wrong**: a Reveal didn't fire. Increase the scroll-pass delay in `scripts/figma-export.mjs` (the `await new Promise(r => setTimeout(r, 1000))` line).
- **Big visual drift between live and export**: re-run with a clean `npm run dev` (no HMR errors), then re-verify.

## Pair with

- `frontend-audit` — run an audit *before* exporting so the snapshot
  captures a known-good state.
- `verification-before-completion` (superpowers) — verify the export
  visually with the screenshot-diff pass before declaring it shippable.
