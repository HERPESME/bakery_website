import { Fragment } from 'react'
import { useInView } from '../hooks/useInView.js'

/**
 * Splits a string into per-word spans and reveals them in sequence when
 * the container scrolls into view. Use on section headings to make each
 * one feel *composed* rather than fading in as a single block.
 *
 * Each word translates up by ~0.4em and fades from 0 → 1 with a 60ms
 * stagger by default. Honours prefers-reduced-motion (the hook only
 * fires once and the words simply appear).
 *
 * Usage:
 *   <h2><SplitReveal>Top Products</SplitReveal></h2>
 *
 * For multi-line headings, use one SplitReveal per line and chain
 * `startDelay` so words flow continuously across the line break:
 *   <SplitReveal>Sweet Treats,</SplitReveal>
 *   <br />
 *   <SplitReveal startDelay={120}>Perfect Eats</SplitReveal>
 */
export default function SplitReveal({
  children,
  className = '',
  stagger = 60,
  duration = 650,
  startDelay = 0,
}) {
  const [ref, inView] = useInView()
  const words =
    typeof children === 'string'
      ? children.split(/\s+/).filter(Boolean)
      : []

  if (words.length === 0) {
    return <span className={className}>{children}</span>
  }

  return (
    <span ref={ref} className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span
            className="inline-block will-change-[transform,opacity]"
            style={{
              transition: `opacity ${duration}ms ease-out, transform ${duration}ms cubic-bezier(0.2, 0.8, 0.2, 1)`,
              transitionDelay: `${startDelay + i * stagger}ms`,
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(0.45em)',
            }}
          >
            {w}
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}
