import SplitReveal from './SplitReveal.jsx'

export default function PromoBanner() {
  return (
    <section className="bg-brand-cream pb-20">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#f3e7d4] via-brand-cream to-[#ecdcc1] shadow-sm ring-1 ring-brand-orange/10">
          {/* Doodle watermark — large, off-centre, faint. Reads "bakery" without
              shouting. Positioned so the headline column has clean negative
              space. */}
          <img
            src="/images/bakery-doodles.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-12 h-[150%] w-auto max-w-none opacity-[0.13] md:-right-8 md:opacity-[0.18]"
          />

          {/* Subtle warm radial glow behind the headline — gives the panel
              dimension without an actual photo. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-0 h-full w-[60%] bg-[radial-gradient(ellipse_at_center,_rgba(194,80,43,0.18),_transparent_70%)]"
          />

          <div className="relative grid items-center gap-6 px-8 py-14 md:grid-cols-2 md:px-16 md:py-20">
            <div className="max-w-md">
              <p className="mb-3 font-script text-2xl text-brand-orange md:text-3xl">
                For first-timers
              </p>
              <h3 className="font-serif text-4xl italic leading-tight text-[#7a3a1c] md:text-5xl">
                <SplitReveal>20% off your</SplitReveal>
                <br />
                <SplitReveal startDelay={180}>first order</SplitReveal>
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-brand-dark/80 md:text-base">
                Use code{' '}
                <span className="rounded bg-brand-orange/10 px-2 py-0.5 font-mono text-[0.95em] font-semibold tracking-wide text-brand-orange">
                  FRESH20
                </span>{' '}
                at checkout. One order, no minimum — applies to everything
                except cakes by special order.
              </p>
              <a
                href="#products"
                className="mt-7 inline-block rounded-md bg-brand-orange px-7 py-3 text-sm font-semibold text-white shadow-md shadow-brand-orange/20 transition hover:bg-brand-orangeHover"
              >
                Browse the menu
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
