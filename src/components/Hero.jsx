import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Image from './Image.jsx'
import SplitReveal from './SplitReveal.jsx'
import HeroCursor from './HeroCursor.jsx'

// Hero loop — Pexels (free for commercial use, no attribution required):
//   1. Bread rising in oven — Carlos Buitrago (5261345)
//   2. Kneading dough — Pressmaster (3209831)
//   3. Golden-crust pastries — Rodrigo Garcin (13078815)
//   4. Pouring coffee — Pixabay (855391)
const VIDEOS = [
  '/videos/hero-1.mp4',
  '/videos/hero-2.mp4',
  '/videos/hero-3.mp4',
  '/videos/hero-4.mp4',
]
const N = VIDEOS.length
const FADE_MS = 1200

function HeroMedia() {
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(0)
  const refs = useRef([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) setEnabled(true)
  }, [])

  // Drive the active clip: rewind, play; pause the rest.
  useEffect(() => {
    if (!enabled) return
    refs.current.forEach((v, i) => {
      if (!v) return
      if (i === active) {
        v.currentTime = 0
        v.play().catch(() => {})
      } else {
        v.pause()
      }
    })
  }, [active, enabled])

  // Pause all clips when the hero scrolls off-screen.
  useEffect(() => {
    if (!enabled) return
    const el = refs.current[active]
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {})
        else refs.current.forEach((v) => v?.pause())
      },
      { threshold: 0.1 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [active, enabled])

  return (
    <>
      {/* Static poster — instant first paint, also the reduced-motion fallback. */}
      <Image
        src="hero-bg.jpg"
        alt="Fresh bakery hero"
        placeholderLabel="Hero background — buns on wood board"
        wrapperClassName="absolute inset-0"
        className="h-full w-full object-cover motion-safe:animate-kenburns"
        eager
      />
      {enabled &&
        VIDEOS.map((src, i) => {
          const isActive = i === active
          const isNext = i === (active + 1) % N
          return (
            <video
              key={src}
              ref={(el) => (refs.current[i] = el)}
              muted
              playsInline
              // Pre-buffer current + next only; the rest stay metadata-only.
              preload={isActive || isNext ? 'auto' : 'metadata'}
              poster="/images/hero-bg.jpg"
              onEnded={() => setActive((j) => (j + 1) % N)}
              style={{ transitionDuration: `${FADE_MS}ms` }}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <source src={src} type="video/mp4" />
            </video>
          )
        })}
    </>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[560px] md:min-h-[680px] overflow-hidden bg-brand-darker"
    >
      <HeroMedia />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-darker/85 via-brand-darker/55 to-transparent" />
      <HeroCursor />

      <div className="relative mx-auto flex min-h-[560px] md:min-h-[680px] max-w-[1200px] items-center px-6 pt-28 md:px-10 md:pt-32">
        <div className="max-w-xl">
          <p className="mb-3 font-script text-2xl text-brand-gold md:text-3xl">
            Delicious Cafe
          </p>
          <h1 className="font-serif text-5xl italic leading-[1.05] text-white md:text-6xl lg:text-7xl">
            <SplitReveal>Sweet Treats,</SplitReveal>
            <br />
            <SplitReveal startDelay={140}>Perfect Eats</SplitReveal>
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/menu"
              className="rounded-md bg-brand-orange px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-black/30 transition hover:bg-brand-orangeHover"
            >
              See the Menu
            </Link>
            <Link
              to="/craft"
              className="px-3 py-3 text-sm font-semibold text-white transition hover:text-brand-gold"
            >
              Our Craft →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
