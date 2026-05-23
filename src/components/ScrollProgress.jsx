import { useEffect, useRef } from 'react'

/**
 * Thin 2px bar at the top of the viewport that fills horizontally as the
 * user scrolls. Provides an ambient sense of "this page has length and
 * I'm progressing through it" without a heavy chrome element.
 *
 * Updates DOM directly via requestAnimationFrame on scroll — never goes
 * through React state, so it stays buttery at 60fps.
 */
export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const el = barRef.current
    if (!el) return

    let raf = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.transform = `scaleX(${pct})`
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-brand-orange will-change-transform"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}
