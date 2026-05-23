import Reveal from './Reveal.jsx'
import OverlayCard from './OverlayCard.jsx'
import SplitReveal from './SplitReveal.jsx'
import Underline from './Underline.jsx'
import BgArt from './BgArt.jsx'

const lead = {
  id: 1,
  name: 'Country Loaf',
  price: 220,
  img: 'product-1.jpg',
  kicker: 'Loaf of the week',
  blurb: 'Three flours, 36-hour cold rise, one cut, deep-bake. Crackles when you slice it. Two-hundred-and-twenty rupees, nine years running.',
}

const rest = [
  { id: 2, name: 'Sliced Multigrain',  price: 180, img: 'product-2.jpg' },
  { id: 3, name: 'Artisan Bread Trio', price: 450, img: 'product-3.jpg' },
  { id: 4, name: 'Whole Grain Bread',  price: 190, img: 'product-4.jpg' },
  { id: 5, name: 'Sourdough Loaf',     price: 260, img: 'product-5.jpg' },
  { id: 6, name: 'Sesame Bagel',       price: 95,  img: 'product-6.jpg' },
]

function LeadCard({ p }) {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-brand-dark shadow-md ring-1 ring-transparent transition duration-300 hover:ring-brand-orange/40 hover:shadow-xl hover:shadow-brand-orange/10">
      <div className="grid items-stretch md:grid-cols-[1.35fr_1fr]">
        {/* Photo */}
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[420px]">
          <img
            src={`/images/${p.img}`}
            alt={p.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          />
          {/* Magazine label across the photo */}
          <div className="absolute left-5 top-5 inline-block rounded-full bg-brand-orange px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-md">
            {p.kicker}
          </div>
        </div>

        {/* Editorial caption block */}
        <div className="relative flex flex-col justify-between gap-6 bg-brand-darker p-7 text-white md:p-10">
          {/* Decorative number in the corner */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-3 font-serif text-[6rem] italic leading-none text-white/10 md:text-[8rem]"
          >
            01
          </span>
          <div className="relative">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-gold">
              Bread / 220 rupees
            </p>
            <h3 className="mb-4 font-serif text-3xl italic leading-tight md:text-4xl">
              {p.name}
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-white/80 md:text-base">
              {p.blurb}
            </p>
          </div>
          <a
            href="#products"
            className="relative inline-flex w-fit items-center gap-2 rounded-md border border-white/30 px-5 py-2.5 text-sm font-medium text-white transition hover:border-brand-gold hover:text-brand-gold"
          >
            Order this loaf
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default function TopProducts() {
  return (
    <section id="products" className="relative overflow-hidden bg-brand-cream py-20">
      {/* Layered atmosphere: doodle pattern in opposing corners + a brown
          coffee-and-beans sketch mid-left and a cake stand mid-right.
          Each piece soft-radial-masked so the cream never shows a hard
          rectangular crop. */}
      <BgArt src="bakery-doodles.png"     position="tl"        size="h-64 w-64"   opacity="0.06" rotate="-8deg" fade="soft" />
      <BgArt src="bakery-doodles.png"     position="br"        size="h-72 w-72"   opacity="0.05" rotate="14deg" fade="soft" />
      <BgArt src="art-coffee-beans.png"   position="mid-left"  size="h-56 w-56"   opacity="0.10" rotate="-6deg" />
      <BgArt src="art-cake-stand.png"     position="mid-right" size="h-64 w-64"   opacity="0.09" rotate="6deg" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mb-12 flex flex-col items-center">
          <h2 className="text-center font-serif text-4xl italic md:text-5xl">
            <SplitReveal>Top Products</SplitReveal>
          </h2>
          <Underline className="mt-3 h-3 w-44 text-brand-orange/70" />
        </div>

        {/* Editorial lead card spans the full row */}
        <Reveal>
          <div className="mb-6">
            <LeadCard p={lead} />
          </div>
        </Reveal>

        {/* Remaining 5 products — uniform grid, all bread so all get steam */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={Math.min(i, 4) * 90}>
              <OverlayCard
                name={p.name}
                price={p.price}
                img={p.img}
                aspect="aspect-[4/3]"
                hot
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
