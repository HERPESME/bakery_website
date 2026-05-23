/**
 * One clean hand-drawn-feeling SVG curve, used beneath section H2s to tie
 * the typography back to the bakery's illustration style (baker portrait,
 * doodle watermark, bread band). Inherits colour via `currentColor` so
 * a parent `text-brand-orange/70` controls tone.
 */
export default function Underline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M 6 8 C 36 2, 72 12, 110 7 S 178 2, 214 8" />
    </svg>
  )
}
