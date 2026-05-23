import Image from './Image.jsx'
import Steam from './Steam.jsx'
import { useCountUp } from '../hooks/useCountUp.js'
import { useOpenProduct } from './ProductModalProvider.jsx'

function InfoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Reusable photo card with bottom-overlaid price + name. Used across Top
 * Products, Explore More, and Featured Treats so the menu reads as one
 * coherent product family.
 *
 * Props:
 *   name, price, img — required
 *   aspect — defaults to 'aspect-square'; pass 'aspect-[4/3]' for wider tiles
 *   hot — render rising steam wisps above the card (use on bread/croissants
 *         only; reads wrong on cakes/cold items)
 */
export default function OverlayCard({
  name,
  price,
  img,
  aspect = 'aspect-square',
  hot = false,
  description,
  allergens,
  kind,
}) {
  const [priceRef, displayPrice] = useCountUp(price, { duration: 700 })
  const open = useOpenProduct()

  const handleClick = () => {
    if (open) open({ name, price, img, description, allergens, kind })
  }

  return (
    <div className="group relative">
      {hot && <Steam />}

      <button
        type="button"
        onClick={handleClick}
        aria-label={`Open ${name} details`}
        className="block w-full text-left relative overflow-hidden rounded-md bg-brand-dark shadow-sm ring-1 ring-transparent transition duration-300 group-hover:ring-brand-orange/40 group-hover:shadow-lg group-hover:shadow-brand-orange/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange">
        <Image
          src={img}
          alt={name}
          placeholderLabel={name}
          wrapperClassName={`${aspect} w-full`}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
        />
        {/* Stronger gradient when card is hovered — text gets clearer. */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-darker/90 via-brand-darker/30 to-transparent transition-opacity duration-300 group-hover:from-brand-darker/95" />

        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="mb-1 flex items-center justify-between text-white">
            <span
              ref={priceRef}
              className="inline-block text-lg font-semibold drop-shadow transition-transform duration-300 group-hover:-translate-y-0.5 md:text-xl"
            >
              ₹{displayPrice}
            </span>
            <span
              aria-hidden="true"
              className="relative grid h-10 w-10 place-items-center rounded-full border border-white/40 text-white transition duration-300 group-hover:border-white group-hover:bg-white/15"
            >
              {/* Info icon (default) — fades + rotates out on hover */}
              <span className="absolute inset-0 grid place-items-center transition duration-300 group-hover:rotate-90 group-hover:opacity-0">
                <InfoIcon />
              </span>
              {/* Arrow (hover) — fades + rotates in */}
              <span className="absolute inset-0 grid place-items-center -rotate-90 opacity-0 transition duration-300 group-hover:rotate-0 group-hover:opacity-100">
                <ArrowIcon />
              </span>
            </span>
          </div>
          <p className="text-sm font-medium leading-tight text-white drop-shadow">
            {name}
          </p>
        </div>
      </button>
    </div>
  )
}
