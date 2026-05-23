import { useEffect, useRef, useState } from 'react'

/**
 * Counts a number from 0 → target over `duration` ms when the returned
 * ref enters the viewport. Fires once. Honours prefers-reduced-motion
 * (skips the animation, jumps straight to the target).
 */
export function useCountUp(target, { duration = 700 } = {}) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  const fired = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setValue(target)
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || fired.current) return
        fired.current = true
        const start = performance.now()
        let raf = 0
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration)
          // ease-out cubic
          const eased = 1 - Math.pow(1 - t, 3)
          setValue(Math.round(target * eased))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        io.disconnect()
        return () => cancelAnimationFrame(raf)
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [target, duration])

  return [ref, value]
}
