import Reveal from './Reveal.jsx'
import SplitReveal from './SplitReveal.jsx'
import BgArt from './BgArt.jsx'

export default function BakerFeature() {
  return (
    <section className="relative overflow-hidden bg-brand-cream py-16 md:py-20">
      <BgArt src="bakery-doodles.png"   position="tr"        size="h-48 w-48" opacity="0.05" rotate="18deg" fade="soft" />
      <BgArt src="art-coffee-beans.png" position="mid-right" size="h-56 w-56" opacity="0.10" rotate="6deg" />
      <BgArt src="art-paper-cup.png"    position="bl"        size="h-52 w-52" opacity="0.09" rotate="-8deg" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,_320px)_1fr] md:gap-14">
            <div className="relative mx-auto w-full max-w-[280px] md:max-w-none">
              {/* Soft warm halo so the warm-toned illustration doesn't sit
                  on flat cream. */}
              <div className="absolute inset-4 rounded-full bg-brand-orange/15 blur-2xl" />
              <img
                src="/images/baker.png"
                alt="The baker — Keithston"
                loading="eager"
                decoding="async"
                className="relative w-full object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.18)]"
              />
            </div>
            <div className="text-center md:text-left">
              <p className="mb-2 font-script text-2xl text-brand-orange md:text-3xl">
                Meet the baker
              </p>
              <h3 className="font-serif text-3xl italic leading-tight text-brand-dark md:text-4xl">
                <SplitReveal>Forty years at the oven.</SplitReveal>
                <br className="hidden sm:inline" />
                <SplitReveal startDelay={280}>Same hands. Same hour.</SplitReveal>
              </h3>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-brand-dark/70 md:mx-0 md:text-base">
                Master baker Sami arrives every day at 4:30&nbsp;AM. The
                starter is fed, the ovens come on, and by the time the door
                opens at seven the first batch is already cooling on the rack.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
