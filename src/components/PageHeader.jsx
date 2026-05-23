import Image from './Image.jsx'
import SplitReveal from './SplitReveal.jsx'

export default function PageHeader({
  title,
  kicker,
  subtitle,
  bgImage = 'about-bg.jpg',
}) {
  return (
    <section className="relative min-h-[360px] overflow-hidden bg-brand-darker md:min-h-[420px]">
      <Image
        src={bgImage}
        alt=""
        wrapperClassName="absolute inset-0"
        className="h-full w-full object-cover motion-safe:animate-kenburns"
        eager
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-darker/80 via-brand-darker/55 to-brand-darker/80" />

      <div className="relative mx-auto flex min-h-[360px] max-w-[1200px] flex-col items-center justify-center px-6 pt-28 pb-12 text-center md:min-h-[420px] md:px-10 md:pt-32 md:pb-16">
        {kicker && (
          <p className="mb-3 font-script text-2xl text-brand-gold md:text-3xl">
            {kicker}
          </p>
        )}
        <h1 className="font-serif text-5xl italic leading-[1.05] text-white md:text-6xl">
          <SplitReveal>{title}</SplitReveal>
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
