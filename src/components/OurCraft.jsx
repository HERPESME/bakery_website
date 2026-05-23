import Image from './Image.jsx'
import Reveal from './Reveal.jsx'
import SplitReveal from './SplitReveal.jsx'
import Underline from './Underline.jsx'
import BgArt from './BgArt.jsx'

// Closing cards on the /craft page. The "big three" rules (slow rise,
// lamination, stone-milled flour) live in <CraftStory>; these are the
// other things the bakery is committed to.
const cards = [
  {
    img: 'craft-1.jpg',
    title: 'Handcrafted Daily',
    text: 'Every loaf shaped by hand at sunrise — no shortcuts, no machines.',
  },
  {
    img: 'craft-2.jpg',
    title: 'Premium Ingredients',
    text: 'Farm eggs, sweet cream butter, single-origin chocolate.',
  },
  {
    img: 'craft-3.jpg',
    title: 'A Cozy Café',
    text: 'Pull up a chair, grab a coffee, stay a while.',
  },
  {
    img: 'fav-2.jpg',
    title: 'Bake of the Day',
    text: 'A new feature every morning. Saturday brioche. Sunday everything-bagel.',
  },
]

export default function OurCraft() {
  return (
    <section id="craft" className="relative overflow-hidden bg-brand-cream py-20">
      <BgArt src="bakery-doodles.png"   position="tl"        size="h-48 w-48" opacity="0.05" rotate="-10deg" fade="soft" />
      <BgArt src="art-paper-cup.png"    position="mid-left"  size="h-52 w-52" opacity="0.09" rotate="-6deg" />
      <BgArt src="art-strawberry-cake.png" position="mid-right" size="h-52 w-52" opacity="0.09" rotate="8deg" />
      <BgArt src="bread-band.webp"      position="bottom-strip" size="h-32 w-full" opacity="0.05" fade="edge:bottom" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mb-12 flex flex-col items-center text-center">
          <p className="mb-2 font-script text-2xl text-brand-orange md:text-3xl">
            And, while we&rsquo;re at it
          </p>
          <h2 className="font-serif text-4xl italic md:text-5xl">
            <SplitReveal>Four more promises.</SplitReveal>
          </h2>
          <Underline className="mt-3 h-3 w-48 text-brand-orange/70" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={Math.min(i, 3) * 90}>
              <div className="group h-full overflow-hidden rounded-lg bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <Image
                  src={c.img}
                  alt={c.title}
                  placeholderLabel={c.title}
                  wrapperClassName="aspect-[4/3] w-full overflow-hidden"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-5">
                  <h3 className="mb-2 font-serif text-xl italic text-brand-dark">
                    {c.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-brand-dark/70">
                    {c.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
