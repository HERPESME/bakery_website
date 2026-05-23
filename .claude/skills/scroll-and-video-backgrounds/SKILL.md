---
name: scroll-and-video-backgrounds
description: Use when adding hero video backgrounds, parallax effects, sticky scroll storytelling, or scroll-progress driven reveals to a marketing site. Covers production-ready patterns that don't murder mobile performance, and when NOT to use scroll effects on a small static site.
---

# Scroll & Video Backgrounds

These are the highest-perceived-quality treatments on a marketing
site — and the easiest to get wrong. This skill covers the patterns
that ship without destroying mobile performance.

## Decision: do you actually need this?

Use this checklist before adding any scroll effect:

- Is the site under ~5 sections? Then a single hero video and
  Ken-Burns is enough. Skip scrolljacking.
- Is most traffic mobile? Then no autoplay video bg over 2MB, no
  parallax (it judders on iOS), no scroll-snap.
- Is there a real product video that adds info? Use it. Otherwise
  static image + Ken-Burns is usually better than mediocre stock
  video.
- Will the client edit this in 6 months? Keep effects in CSS, not in
  a JS library — easier to hand off.

## 1. Hero video background

The default that works:

```jsx
<section className="relative h-[88vh] min-h-[640px] overflow-hidden bg-brand-darker">
  <video
    autoPlay muted loop playsInline preload="metadata"
    poster="/images/hero-bg.jpg"
    className="absolute inset-0 h-full w-full object-cover"
  >
    <source src="/videos/hero.webm" type="video/webm" />
    <source src="/videos/hero.mp4"  type="video/mp4" />
  </video>
  <div className="absolute inset-0 bg-gradient-to-r from-brand-darker/80 via-brand-darker/45 to-transparent" />
  {/* hero copy */}
</section>
```

**Hard rules:**
- `muted playsInline autoPlay loop` — all four. Without `muted` and
  `playsInline`, iOS won't autoplay.
- `poster` set to the previous static hero image so users see
  something during the video buffer.
- `preload="metadata"` (not `auto`). Don't pre-download the whole
  video before the user has scrolled.
- Provide WebM (VP9) **and** MP4 (H.264). WebM is 30-40% smaller for
  Chrome/Firefox; iOS Safari needs MP4.
- **Target ≤ 2.5 MB total** for a 10-15 second loop at 1280×720,
  ~1.5 Mbps. Encode tighter for mobile via `<source media="(max-width: 768px)" …>`.
- Always overlay a gradient. Raw video kills text contrast.
- Pause the video off-screen with an IntersectionObserver to save
  battery on long pages.
- Replace the video with the poster image when
  `prefers-reduced-motion: reduce`.

```jsx
const ref = useRef(null)
useEffect(() => {
  const v = ref.current; if (!v) return
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) v.play().catch(()=>{})
    else v.pause()
  }, { threshold: 0.1 })
  io.observe(v)
  return () => io.disconnect()
}, [])
```

### Encoding cheatsheet (ffmpeg)
```bash
# H.264 mp4 — universal
ffmpeg -i in.mov -vf "scale=1280:-2,fps=24" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart out.mp4
# VP9 webm — smaller
ffmpeg -i in.mov -vf "scale=1280:-2,fps=24" -c:v libvpx-vp9 -crf 36 -b:v 0 -an out.webm
```

`-an` strips audio (nobody wants audio on a hero loop, plus saves bytes).

## 2. Parallax (background scrolls slower than content)

The cheap-and-correct way is **CSS transform** driven by a single
scroll listener using `requestAnimationFrame`. Don't use libraries
for this on a small site.

```jsx
function useParallax(speed = 0.4) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const offset = (window.innerHeight - r.top) * speed
        el.style.transform = `translate3d(0, ${offset * -0.1}px, 0)`
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [speed])
  return ref
}
```

**Hard rules:**
- Only parallax background images and decorative shapes. **Never
  text.** Parallaxed text causes nausea and accessibility issues.
- Disable on mobile (`window.matchMedia('(max-width:768px)').matches`).
  iOS Safari address-bar collapse makes parallax judder.
- Disable when `prefers-reduced-motion: reduce`.
- Keep speed factors between 0.1 and 0.4. Higher reads as broken.

## 3. Sticky scroll storytelling

Pin a panel while content scrolls past. Pure CSS via `position: sticky`.

```html
<section class="relative grid md:grid-cols-2">
  <div class="md:sticky md:top-0 md:h-screen">
    <!-- pinned visual -->
  </div>
  <div class="space-y-[60vh] py-[20vh]">
    <article>step 1…</article>
    <article>step 2…</article>
    <article>step 3…</article>
  </div>
</section>
```

Fits "Our Craft" perfectly: pin a video of dough being kneaded while
three explanation cards scroll past.

**Hard rules:**
- Sticky parent must not have `overflow: hidden` anywhere up the tree.
- Test the height math at multiple viewport sizes.
- Provide a fallback layout for `<md` screens (drop the sticky, stack
  normally).

## 4. Scroll-driven reveal with progress

The current `Reveal` component flips a boolean. For richer effects
use a *progress* observer (0 → 1 across the element) and drive
opacity, scale, or `--progress` CSS var.

```jsx
function useScrollProgress() {
  const ref = useRef(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const onScroll = () => {
      const r = el.getBoundingClientRect()
      const total = window.innerHeight + r.height
      const seen = window.innerHeight - r.top
      setP(Math.max(0, Math.min(1, seen / total)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return [ref, p]
}
```

Use sparingly. One scroll-progress section per page is plenty.

## 5. Scroll-snap (full-page sections)

`scroll-snap-type: y mandatory` is great for product showcases but
**terrible** for marketing sites with mixed content. Don't use unless
every section is the same height and the user expects step-through.

If used:
```css
html { scroll-snap-type: y mandatory; }
section { scroll-snap-align: start; min-height: 100vh; }
```

And **always** allow normal scroll on mobile (`scroll-snap-type: none`
under a small media query) — snapping fights mobile gestures.

## Anti-patterns

- ❌ Lenis / Locomotive Scroll on a 6-section site. Adds 30+ KB,
  breaks browser scroll, hurts SEO crawlers, ruins anchor-link UX.
- ❌ Video over 5 MB. Kills mobile data plans.
- ❌ Audio on hero video. Always.
- ❌ Multiple parallax layers on one page (you'll fight z-index forever).
- ❌ Parallax on the navbar / persistent header.
- ❌ Animating `background-attachment: fixed` for parallax on iOS — it
  doesn't work, falls back to static.
- ❌ Forgetting the poster image. Users see a black box during buffer.

## Pair with

- `bakery-animations` — for what to put in motion.
- `bakery-ui-ux` — to know which sections deserve a heavy treatment
  and which should stay quiet.
- `frontend-audit` — verify the page-weight budget after adding video.
