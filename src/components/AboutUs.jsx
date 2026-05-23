import Image from './Image.jsx'
import SplitReveal from './SplitReveal.jsx'

export default function AboutUs() {
  return (
    <section id="about" className="bg-brand-cream py-20">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="relative overflow-hidden rounded-lg bg-brand-darker">
          <Image
            src="about-bg.jpg"
            alt="Flour and bread"
            placeholderLabel="About — flour, wheat, breads"
            wrapperClassName="absolute inset-0"
            className="h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-darker/70 via-brand-darker/50 to-brand-darker/70" />

          <div className="relative flex min-h-[340px] flex-col items-center justify-center px-6 py-16 text-center">
            <h3 className="font-serif text-4xl italic text-white md:text-5xl">
              <SplitReveal>About us</SplitReveal>
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 md:text-base">
              We've been baking on 100 Feet Road for nine years — sourdough
              starters, butter croissants, and slow-fermented loaves shaped
              by hand at sunrise. Walk in for a coffee, leave with the bread.
            </p>
            <a
              href="#contact-form"
              className="mt-7 rounded-md bg-brand-orange px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-orangeHover"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
