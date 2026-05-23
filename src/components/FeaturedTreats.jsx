import Reveal from './Reveal.jsx'
import OverlayCard from './OverlayCard.jsx'
import SplitReveal from './SplitReveal.jsx'
import Underline from './Underline.jsx'
import BgArt from './BgArt.jsx'

const treats = [
  { id: 1, name: 'Buttery Croissant',          price: 120, img: 'treat-1.jpg', hot: true },
  { id: 2, name: 'Sprinkle Doughnuts',         price: 150, img: 'treat-2.jpg' },
  { id: 3, name: 'Caramel Brownie à la Mode',  price: 240, img: 'treat-3.jpg' },
]

export default function FeaturedTreats() {
  return (
    <section
      id="featured"
      className="relative overflow-hidden bg-brand-cream pb-32 pt-20"
    >
      {/* Layered atmosphere — strawberry cake mid-left, paper cup mid-right,
          plus the existing bread band along the bottom. */}
      <BgArt src="art-strawberry-cake.png" position="mid-left"  size="h-60 w-60" opacity="0.09" rotate="-6deg" />
      <BgArt src="art-paper-cup.png"       position="tr"        size="h-56 w-56" opacity="0.09" rotate="8deg" />
      <BgArt src="bakery-doodles.png"      position="tl"        size="h-56 w-56" opacity="0.05" rotate="-12deg" fade="soft" />

      {/* Hand-drawn bread band — sits behind the cards, anchored to the
          bottom of the section, dissolves into white via a top mask so it
          blends rather than ends in a hard line. */}
      <img
        src="/images/bread-band.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-auto w-full select-none opacity-[0.09] mix-blend-multiply"
        style={{
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(to top, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mb-12 flex flex-col items-center">
          <h2 className="text-center font-serif text-4xl italic md:text-5xl">
            <SplitReveal>Featured Treats</SplitReveal>
          </h2>
          <Underline className="mt-3 h-3 w-44 text-brand-orange/70" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {treats.map((t, i) => (
            <Reveal key={t.id} delay={i * 110}>
              <OverlayCard
                name={t.name}
                price={t.price}
                img={t.img}
                aspect="aspect-[4/3]"
                hot={t.hot}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
