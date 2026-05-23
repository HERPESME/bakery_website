import { useState } from 'react'

/**
 * Drop image files into /public/images/ using the names referenced by the
 * `src` prop (e.g. "hero-buns.png" -> /public/images/hero-buns.png).
 * Until the real file exists the placeholder block is shown.
 */
export default function Image({
  src,
  alt = '',
  className = '',
  wrapperClassName = '',
  placeholderLabel,
  variant = 'dark',
  eager = false,
}) {
  const [failed, setFailed] = useState(false)
  const url = src ? `/images/${src}` : null

  if (!url || failed) {
    return (
      <div
        className={`img-placeholder ${variant === 'light' ? 'light' : ''} ${wrapperClassName} ${className}`}
      >
        <span className="px-2 text-center">
          {placeholderLabel || alt || src || 'Image'}
        </span>
      </div>
    )
  }

  return (
    <div className={wrapperClassName}>
      <img
        src={url}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchpriority={eager ? 'high' : 'auto'}
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  )
}
