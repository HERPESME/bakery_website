import { useEffect } from 'react'

/**
 * Lightweight product detail modal. Opens on OverlayCard arrow click —
 * shows a larger photo, the full blurb, allergen flags, and a real CTA
 * that pre-fills a WhatsApp message to the bakery.
 *
 * Modal-of-one — only one open at a time, controlled from a parent that
 * holds the selected product in state. Esc / backdrop click both close.
 */
export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  const wa = `https://wa.me/918045671230?text=${encodeURIComponent(
    `Hi Keithston! I'd like to order: ${product.name} (₹${product.price}).`,
  )}`

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 motion-safe:animate-fadeUp"
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-brand-darker/70 backdrop-blur-sm"
      />
      <div className="relative grid w-full max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl md:grid-cols-2">
        <div className="relative aspect-[4/5] md:aspect-auto">
          <img
            src={`/images/${product.img}`}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col p-6 md:p-8">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-orange">
            {product.kind || 'Today at Keithston'}
          </p>
          <h3 className="mb-1 font-serif text-3xl italic text-brand-dark md:text-4xl">
            {product.name}
          </h3>
          <p className="mb-5 font-semibold text-brand-orange">
            ₹{product.price}
          </p>
          <p className="mb-5 text-sm leading-relaxed text-brand-dark/80 md:text-base">
            {product.description ||
              `${product.name} — baked fresh today. Walk in by 2 PM for the best of the batch, or order ahead on WhatsApp.`}
          </p>

          {product.allergens && product.allergens.length > 0 && (
            <div className="mb-5">
              <p className="mb-1.5 text-xs uppercase tracking-[0.18em] text-brand-dark/55">
                Contains
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {product.allergens.map((a) => (
                  <li
                    key={a}
                    className="rounded-full bg-brand-cream px-2.5 py-1 text-xs text-brand-dark/75"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-orange/20 transition hover:bg-brand-orangeHover"
            >
              Order on WhatsApp
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="tel:+918045671230"
              className="text-sm font-medium text-brand-dark/75 hover:text-brand-orange"
            >
              Or call +91 80 4567 1230
            </a>
          </div>
        </div>

        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-brand-dark backdrop-blur-sm transition hover:bg-white"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-4 w-4"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  )
}
