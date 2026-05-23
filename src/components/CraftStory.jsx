import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import SplitReveal from './SplitReveal.jsx'
import Underline from './Underline.jsx'
import BgArt from './BgArt.jsx'

const steps = [
  {
    kicker: '01 / Slow rise',
    title: '36 hours of fermentation.',
    body: "Our sourdough starters live in jars at the back of the bakery, fed twice a day by hand. The dough rests in the cold for 36 hours before baking — the slow ferment is what gives the loaves their tang and a crust that crackles when you cut it.",
    img: '/images/bread-3.jpg',
  },
  {
    kicker: '02 / By hand',
    title: 'Twenty-seven layers of butter.',
    body: 'Every croissant is folded by hand at four in the morning. Cold French butter is sheeted between layers of dough — three folds, three rests, three folds again. The result is twenty-seven distinct layers, each one paper-thin.',
    img: '/images/croissant-3.jpg',
  },
  {
    kicker: '03 / From the hills',
    title: 'Flour from a stone mill in Coorg.',
    body: 'We source our flour from a mill four hours south of the city. It arrives once a week, still warm from the millstones. Stone-milling is slow and old-fashioned — but it leaves the bran and the germ intact, and you can taste the difference.',
    img: '/images/bread-1.jpg',
  },
]

export default function CraftStory() {
  const [active, setActive] = useState(0)
  const panelRefs = useRef([])

  // Whichever text panel is currently in the centre band of the viewport
  // is the "active" one — its image fades in on the sticky visual.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = panelRefs.current.indexOf(e.target)
            if (i !== -1) setActive(i)
          }
        }
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 },
    )
    panelRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    // overflow-clip (NOT overflow-hidden) — clips the BgArt at the section
    // edge without establishing a scroll container, so the sticky pinned
    // visual on the left column keeps working. overflow-hidden here would
    // kill position:sticky on every descendant.
    <section className="relative overflow-clip bg-brand-cream py-20 md:py-28">
      <BgArt src="bakery-doodles.png"      position="tl"        size="h-56 w-56" opacity="0.06" rotate="-15deg" fade="soft" />
      <BgArt src="art-cake-stand.png"      position="mid-left"  size="h-60 w-60" opacity="0.09" rotate="-6deg" />
      <BgArt src="art-strawberry-cake.png" position="mid-right" size="h-56 w-56" opacity="0.09" rotate="10deg" />
      <BgArt src="art-coffee-beans.png"    position="bottom-center" size="h-44 w-44" opacity="0.08" rotate="-4deg" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mb-12 flex flex-col items-center text-center md:mb-16">
          <p className="mb-2 font-script text-2xl text-brand-orange md:text-3xl">
            How it&rsquo;s done
          </p>
          <h2 className="font-serif text-4xl italic text-brand-dark md:text-5xl">
            <SplitReveal>Three rules of the bakery.</SplitReveal>
          </h2>
          <Underline className="mt-3 h-3 w-56 text-brand-orange/70" />
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          {/* Pinned visual column — sticky so it stays put while the right
              column scrolls past. On mobile (no md), drops to natural flow. */}
          <div className="md:relative">
            <div className="md:sticky md:top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-xl ring-1 ring-black/5">
                {steps.map((s, i) => (
                  <img
                    key={s.img}
                    src={s.img}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ease-out ${
                      i === active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-darker/35 via-transparent to-transparent" />

                {/* Step pips — the active one stretches to a bar. */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2">
                  {steps.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full bg-white transition-all duration-500 ${
                        i === active ? 'w-10 opacity-100' : 'w-1.5 opacity-55'
                      }`}
                    />
                  ))}
                </div>

                {/* Step kicker overlaid on the visual */}
                <div className="absolute left-6 top-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/85">
                    {steps[active].kicker}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling text panels */}
          <div className="space-y-[40vh] py-[12vh] md:py-[18vh]">
            {steps.map((s, i) => (
              <article
                key={i}
                ref={(el) => (panelRefs.current[i] = el)}
                className="max-w-md"
              >
                <Reveal>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-orange">
                    {s.kicker}
                  </p>
                  <h3 className="mb-5 font-serif text-3xl italic leading-tight text-brand-dark md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-brand-dark/75 md:text-base">
                    {s.body}
                  </p>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
