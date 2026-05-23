import { useState } from 'react'
import Reveal from './Reveal.jsx'
import OverlayCard from './OverlayCard.jsx'
import SplitReveal from './SplitReveal.jsx'
import Underline from './Underline.jsx'
import BgArt from './BgArt.jsx'

const categories = ['Cake', 'Muffins', 'Croissant', 'Bread', 'Tart', 'Favorite']

const gallery = {
  Cake: [
    { img: 'cake-1.jpg', name: 'Pink Confetti Cake',     price: 320 },
    { img: 'cake-2.jpg', name: 'Chocolate Drip Cake',    price: 380 },
    { img: 'cake-3.jpg', name: 'Tea Cake Sampler',       price: 420 },
    { img: 'cake-4.jpg', name: 'Berry Cheesecake',       price: 360 },
    { img: 'cake-5.jpg', name: 'Red Velvet Slice',       price: 320 },
    { img: 'cake-6.jpg', name: 'Red Velvet Layer Cake',  price: 380 },
  ],
  Muffins: [
    { img: 'muffin-1.jpg', name: 'Hazelnut Truffle Cupcake',   price: 150 },
    { img: 'muffin-2.jpg', name: 'Strawberry Cream Cupcake',   price: 140 },
    { img: 'muffin-3.jpg', name: 'Cinnamon Streusel Muffin',   price: 110 },
    { img: 'muffin-4.jpg', name: 'Chocolate Walnut Muffin',    price: 120 },
    { img: 'muffin-5.jpg', name: 'Blueberry Muffin',           price: 100 },
    { img: 'muffin-6.jpg', name: 'Banana Walnut Muffin',       price: 110 },
  ],
  Croissant: [
    { img: 'croissant-1.jpg', name: 'Classic Butter Croissant', price: 130 },
    { img: 'croissant-2.jpg', name: 'Almond Croissant',         price: 180 },
    { img: 'croissant-3.jpg', name: 'Plain Croissant',          price: 120 },
    { img: 'croissant-4.jpg', name: 'Pain au Chocolat',         price: 160 },
    { img: 'croissant-5.jpg', name: 'Croissant Trio',           price: 350 },
    { img: 'croissant-6.jpg', name: 'Multigrain Croissant',     price: 150 },
  ],
  Bread: [
    { img: 'bread-1.jpg', name: 'Artisan Bread Basket',  price: 420 },
    { img: 'bread-2.jpg', name: 'Bakery Specialty Loaf', price: 240 },
    { img: 'bread-3.jpg', name: 'Sourdough Loaf',        price: 280 },
    { img: 'bread-4.jpg', name: 'Multigrain Loaf',       price: 220 },
    { img: 'bread-5.jpg', name: 'Classic Baguette',      price: 160 },
    { img: 'bread-6.jpg', name: 'Rosemary Focaccia',     price: 260 },
  ],
  Tart: [
    { img: 'tart-1.jpg', name: 'Lattice Apple Tart',     price: 280 },
    { img: 'tart-2.jpg', name: 'Lemon Meringue Tart',    price: 320 },
    { img: 'tart-3.jpg', name: 'Portuguese Egg Tart',    price: 140 },
    { img: 'tart-4.jpg', name: 'Berry Lemon Tart',       price: 340 },
    { img: 'tart-5.jpg', name: 'Custard Tart',           price: 190 },
    { img: 'tart-6.jpg', name: 'Pecan Tart',             price: 290 },
  ],
  Favorite: [
    { img: 'fav-1.jpg', name: 'French Macarons (6 pc)',  price: 350 },
    { img: 'fav-2.jpg', name: 'Signature Old Fashioned', price: 290 },
    { img: 'fav-3.jpg', name: 'Berry Garden Mocktail',   price: 180 },
    { img: 'fav-4.jpg', name: 'Cinnamon Roll',           price: 140 },
    { img: 'fav-5.jpg', name: 'Crème Brûlée',            price: 260 },
    { img: 'fav-6.jpg', name: 'Apple Turnover',          price: 130 },
  ],
}

// Categories where steam reads as plausible (fresh from the oven). Cakes,
// tarts, and chilled favourites stay still.
const HOT_CATEGORIES = new Set(['Croissant', 'Bread'])

export default function ExploreMore() {
  const [active, setActive] = useState('Cake')
  const items = gallery[active] || []
  const isHot = HOT_CATEGORIES.has(active)

  return (
    <section id="explore" className="relative overflow-hidden bg-brand-cream pb-20 pt-20">
      <BgArt src="bakery-doodles.png"    position="tr"          size="h-56 w-56" opacity="0.06" rotate="20deg" fade="soft" />
      <BgArt src="art-cake-stand.png"    position="mid-left"    size="h-64 w-64" opacity="0.10" rotate="-8deg" />
      <BgArt src="art-strawberry-cake.png" position="mid-right" size="h-60 w-60" opacity="0.10" rotate="10deg" />
      <BgArt src="art-paper-cup.png"     position="bottom-center" size="h-48 w-48" opacity="0.08" rotate="-4deg" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mb-8 flex flex-col items-center">
          <h2 className="text-center font-serif text-4xl italic md:text-5xl">
            <SplitReveal>Explore More</SplitReveal>
          </h2>
          <Underline className="mt-3 h-3 w-44 text-brand-orange/70" />
        </div>

        <Reveal delay={80}>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mb-10 flex flex-wrap justify-center gap-x-10 gap-y-4 border-b border-black/10 pb-4"
          >
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={`relative px-1 pb-4 pt-2 text-sm font-medium transition-colors duration-200 ${
                  active === c
                    ? 'text-brand-dark'
                    : 'text-brand-dark/50 hover:text-brand-dark'
                }`}
              >
                {c}
                <span
                  className={`absolute -bottom-[1px] left-1 right-1 h-[2px] origin-left bg-brand-dark transition-transform duration-300 ease-out ${
                    active === c ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </div>
        </Reveal>

        {/* Re-keyed by active so cards remount and fade-up on tab switch. */}
        <div
          key={active}
          className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5"
        >
          {items.map((item, i) => (
            <div
              key={item.img + i}
              className="motion-safe:animate-fadeUp"
              style={{ animationDelay: `${Math.min(i, 5) * 60}ms` }}
            >
              <OverlayCard
                name={item.name}
                price={item.price}
                img={item.img}
                hot={isHot}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
