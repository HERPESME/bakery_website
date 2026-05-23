import { useEffect, useState } from 'react'

/**
 * Slim ribbon surfacing today's featured bake. The content lives in
 * /public/data/bake-of-the-day.json — the bakery edits that file (or pushes
 * it via a tiny CMS / FTP / dropbox sync) and the change goes live on the
 * next page load. No deploy or build needed.
 *
 * The ribbon pushes the navbar's hover behaviour to start at 60+24=84px
 * scroll instead of 60 — close enough that we don't bother adjusting.
 */
export default function BakeOfTheDay() {
  const [data, setData] = useState(null)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    fetch('/data/bake-of-the-day.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j && j.enabled !== false) setData(j)
      })
      .catch(() => {
        /* silent — ribbon just doesn't appear */
      })

    // Persist dismissal for the session so the ribbon doesn't keep nagging.
    if (sessionStorage.getItem('bake-of-day-dismissed') === '1') {
      setDismissed(true)
    }
  }, [])

  if (!data || dismissed) return null

  const onClose = () => {
    setDismissed(true)
    sessionStorage.setItem('bake-of-day-dismissed', '1')
  }

  return (
    <div className="relative z-40 bg-brand-darker text-white">
      <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-6 py-2.5 text-sm md:px-10">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 flex-none animate-pulse rounded-full bg-brand-orange"
        />
        <p className="min-w-0 flex-1 truncate">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-gold">
            {data.label || "Today's bake"}
          </span>
          <span className="mx-2 hidden text-white/30 sm:inline">·</span>
          <span className="font-serif italic">{data.name}</span>
          {data.note && (
            <span className="ml-2 hidden text-white/65 md:inline">— {data.note}</span>
          )}
        </p>
        {data.href && (
          <a
            href={data.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden flex-none rounded-md border border-white/20 px-3 py-1 text-xs font-medium text-white transition hover:border-brand-gold hover:text-brand-gold sm:inline-block"
          >
            Reserve →
          </a>
        )}
        <button
          aria-label="Dismiss"
          onClick={onClose}
          className="grid h-7 w-7 flex-none place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-3.5 w-3.5"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  )
}
