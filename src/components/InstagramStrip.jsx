import Image from './Image.jsx'
import Reveal from './Reveal.jsx'
import BgArt from './BgArt.jsx'

const posts = [
  { img: 'fav-3.jpg',       alt: 'Berry garden mocktail' },
  { img: 'tart-2.jpg',      alt: 'Lemon meringue tart' },
  { img: 'muffin-1.jpg',    alt: 'Hazelnut truffle cupcake' },
  { img: 'bread-1.jpg',     alt: 'Artisan bread basket' },
]

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22a3.7 3.7 0 01-.9 1.38 3.7 3.7 0 01-1.38.9c-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.17 8.8 2.16 12 2.16zm0-2.16C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.85 5.85 0 00-2.13 1.38A5.85 5.85 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.32.78.74 1.44 1.38 2.13.69.64 1.35 1.06 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.85 5.85 0 002.13-1.38 5.85 5.85 0 001.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.85 5.85 0 00-1.38-2.13A5.85 5.85 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1116 12a4 4 0 01-4 4zm6.4-11.85a1.44 1.44 0 11-1.44-1.44 1.44 1.44 0 011.44 1.44z" />
    </svg>
  )
}

export default function InstagramStrip() {
  return (
    <section className="relative overflow-hidden bg-brand-cream pb-20 pt-20">
      <BgArt src="art-strawberry-cake.png" position="mid-left"  size="h-56 w-56" opacity="0.10" rotate="-10deg" />
      <BgArt src="art-cake-stand.png"      position="mid-right" size="h-56 w-56" opacity="0.10" rotate="8deg" />
      <BgArt src="art-coffee-beans.png"    position="bottom-center" size="h-44 w-44" opacity="0.08" rotate="-4deg" />
      <BgArt src="bakery-doodles.png"      position="tr"        size="h-48 w-48" opacity="0.05" rotate="22deg" fade="soft" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <div className="mb-8 text-center">
            <p className="mb-2 font-script text-2xl text-brand-orange">
              Follow our journey
            </p>
            <h2 className="font-serif text-3xl italic md:text-4xl">
              @keithston
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {posts.map((p, i) => (
            <Reveal key={p.img + i} delay={i * 90}>
              <a
                href="https://instagram.com/keithston"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View on Instagram: ${p.alt}`}
                className="group relative block aspect-square overflow-hidden rounded-md"
              >
                <Image
                  src={p.img}
                  alt={p.alt}
                  placeholderLabel="@keithston"
                  wrapperClassName="absolute inset-0"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-brand-darker/0 text-white opacity-0 transition duration-300 group-hover:bg-brand-darker/55 group-hover:opacity-100">
                  <InstagramIcon />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://instagram.com/keithston"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-brand-dark/15 bg-white/60 px-6 py-3 text-sm font-medium text-brand-dark transition hover:border-brand-orange hover:text-brand-orange"
          >
            <InstagramIcon />
            Follow Us
          </a>
        </div>
      </div>
    </section>
  )
}
