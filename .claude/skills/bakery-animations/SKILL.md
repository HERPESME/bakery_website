---
name: bakery-animations
description: Use when adding motion to a bakery, café, or food-business frontend. Covers the specific animation vocabulary that reads as "warm, handmade, fresh" - steam rising, dough deflate, ingredient drift, Ken Burns hero, stagger reveals, and 3D card tilt. Avoid generic SaaS-y bouncy animations on food sites.
---

# Bakery Animations

Food sites live or die on **mood**. Generic JS bounciness ("bounce-in",
spring overshoot, neon glow) reads as cheap and tech-y on a bakery. The
animation vocabulary that reads as "warm, handmade, fresh" is small and
specific. Use these patterns.

## The vocabulary

### 1. Hero Ken Burns (slow camera move on background)
Slow, continuous translate+scale on the hero background image so the
hero is never static. Duration: 20-40s. Linear ease. Loop.

```jsx
<div className="absolute inset-0 overflow-hidden">
  <img
    src="/images/hero-bg.jpg"
    className="h-full w-full object-cover scale-105 animate-kenburns"
  />
</div>
```

```css
@keyframes kenburns {
  0%   { transform: scale(1.05) translate(0, 0); }
  50%  { transform: scale(1.12) translate(-1.5%, -1%); }
  100% { transform: scale(1.05) translate(0, 0); }
}
.animate-kenburns { animation: kenburns 28s ease-in-out infinite; }
```

### 2. Steam wisps (above hot bread / coffee in cards)
A `<svg>` of one or two soft white blurred ellipses, animated with a
slow upward translate and opacity fade. Two layers offset in time read
as wisps, not strobe.

```jsx
<div className="pointer-events-none absolute -top-2 left-1/2 h-16 w-10 -translate-x-1/2">
  <span className="block animate-steam opacity-0" style={{filter:'blur(6px)'}} />
  <span className="block animate-steam opacity-0" style={{animationDelay:'2s', filter:'blur(8px)'}} />
</div>
```

```css
@keyframes steam {
  0%   { transform: translateY(0) scaleX(1);   opacity: 0; }
  20%  { opacity: 0.55; }
  100% { transform: translateY(-110%) scaleX(1.6); opacity: 0; }
}
.animate-steam {
  display: block; width: 100%; height: 60%;
  background: radial-gradient(ellipse at center, rgba(255,255,255,.7), rgba(255,255,255,0) 60%);
  animation: steam 4.5s ease-out infinite;
}
```

Apply only to items that are **plausibly hot** (fresh bread, croissants,
coffee). Steam on a cake reads weird.

### 3. Stagger reveal (cards / grid items)
Reveal items in sequence with 80-120ms gaps. Already nicer than a single
`<Reveal>` wrapping the whole grid.

```jsx
{items.map((item, i) => (
  <Reveal key={item.id} delay={i * 90}>
    <Card item={item} />
  </Reveal>
))}
```

Cap the index used for delay (`Math.min(i, 6) * 90`) so the 7th+ card
doesn't sit invisible too long.

### 4. Image cross-fade on hover (product cards)
Two stacked images. Default shows the styled hero shot; hover fades to a
top-down or texture detail. Reads more "tactile" than scale-on-hover.

```jsx
<div className="group relative aspect-[4/3]">
  <img src={a} className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0" />
  <img src={b} className="absolute inset-0 h-full w-full object-cover" />
</div>
```

### 5. 3D tilt on featured cards
Subtle perspective tilt following the cursor, using `--mx`/`--my` CSS
vars set in JS. **Max 6° tilt** — anything more reads as gimmicky.

```jsx
function Tilt({children}) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - .5
    const y = (e.clientY - r.top) / r.height - .5
    e.currentTarget.style.setProperty('--rx', `${y * -6}deg`)
    e.currentTarget.style.setProperty('--ry', `${x * 6}deg`)
  }
  const reset = (e) => {
    e.currentTarget.style.setProperty('--rx','0deg')
    e.currentTarget.style.setProperty('--ry','0deg')
  }
  return (
    <div onMouseMove={onMove} onMouseLeave={reset}
      className="transition-transform duration-200 [transform:perspective(800px)_rotateX(var(--rx,0))_rotateY(var(--ry,0))]">
      {children}
    </div>
  )
}
```

### 6. Ingredient drift (floating flour / sesame / poppy seed particles)
A handful (≤ 12) of small `<span>` divs absolutely positioned, each
with a different `--dur` and `--delay`, drifting diagonally. Behind a
hero or "Our Craft" panel. Subtle: 4-7px circles, 30% opacity, 10-20s
durations.

Don't use a particle library — it's overkill and ruins the page weight
budget on a marketing site.

### 7. Marquee / ribbon (pricing strip, "fresh today" announcement)
CSS-only horizontal infinite scroll. Use sparingly — once per page max.

```css
@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
.marquee { animation: marquee 30s linear infinite; }
```

Duplicate the children once so the loop seam is invisible.

## Cross-cutting rules

1. **Respect `prefers-reduced-motion`.** Wrap every keyframe in
   `@media (prefers-reduced-motion: no-preference) { … }` or set
   animation to `none` inside the inverse query.
2. **No bouncy springs.** Use `ease-out`, `ease-in-out`, or a custom
   cubic-bezier with **no overshoot**.
3. **No animation longer than 700ms on entry.** Bored users scroll past.
4. **No animation on text below the fold longer than 400ms.**
5. **GPU-only properties.** Animate `transform` and `opacity`. Animating
   `width`, `height`, `top`, `left`, or `filter:blur` causes jank.
6. **Test on a mid-tier phone.** If you don't have one, throttle CPU 6x in
   DevTools.
7. **Disable animations on the navbar logo / header.** Persistent UI
   should feel solid.

## Anti-patterns

- ❌ Lottie/JSON animations for icons. Use SVG hover instead.
- ❌ Parallax on hero text. Background OK, foreground text never.
- ❌ Scroll-jacking ("smooth scroll" libraries that delay native scroll).
- ❌ Random rotation jitter to feel "handmade". Reads as broken CSS.
- ❌ Confetti or particle bursts on add-to-cart. This is a bakery, not a
  game.
- ❌ Animating every section reveal. After the third one, the user just
  wants the content.

## Pair with

- `bakery-ui-ux` — what to animate and why.
- `scroll-and-video-backgrounds` — for hero video and parallax.
- `frontend-design:frontend-design` — broader design quality bar.
