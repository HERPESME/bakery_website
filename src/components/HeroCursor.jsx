import { useEffect, useRef } from 'react'

/**
 * A soft golden blob that lerps after the cursor — only inside its parent
 * element (mount as a child of the hero section). Disabled on touch devices
 * and when the user prefers reduced motion. Updates the DOM directly via
 * requestAnimationFrame; React state is never involved, so this stays
 * buttery even at high pointer speeds.
 */
export default function HeroCursor() {
  const blobRef = useRef(null)

  useEffect(() => {
    const blob = blobRef.current
    if (!blob) return

    // Skip on touch / reduced-motion.
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const parent = blob.parentElement
    if (!parent) return

    let target = { x: -300, y: -300 }
    let current = { x: -300, y: -300 }
    let visible = false
    let raf = 0

    const onMove = (e) => {
      const rect = parent.getBoundingClientRect()
      target = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const onEnter = () => {
      visible = true
      blob.style.opacity = '1'
    }
    const onLeave = () => {
      visible = false
      blob.style.opacity = '0'
    }

    const tick = () => {
      // Lerp toward target with a soft 0.12 factor — feels weighted, not snappy.
      current.x += (target.x - current.x) * 0.12
      current.y += (target.y - current.y) * 0.12
      blob.style.transform = `translate(${current.x - 90}px, ${current.y - 90}px)`
      raf = requestAnimationFrame(tick)
    }

    parent.addEventListener('pointermove', onMove)
    parent.addEventListener('pointerenter', onEnter)
    parent.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      parent.removeEventListener('pointermove', onMove)
      parent.removeEventListener('pointerenter', onEnter)
      parent.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={blobRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-[5] h-44 w-44 rounded-full bg-brand-gold/30 opacity-0 blur-3xl transition-opacity duration-500 will-change-transform"
      style={{ transform: 'translate(-300px, -300px)', mixBlendMode: 'screen' }}
    />
  )
}
