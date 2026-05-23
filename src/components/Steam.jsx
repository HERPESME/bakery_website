/**
 * Two soft steam wisps drifting upward — used above plausibly-hot products
 * (fresh bread, croissants, hot drinks). NEVER use over a cake or a cold
 * pastry; reads weird.
 *
 * Hidden on small screens so it doesn't crowd mobile cards.
 */
export default function Steam({
  className = '',
  size = 'md', // 'sm' | 'md' | 'lg'
}) {
  const dim = {
    sm: 'h-12 w-8',
    md: 'h-16 w-10',
    lg: 'h-20 w-14',
  }[size]

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 z-20 hidden -translate-x-1/2 sm:block ${dim} ${className}`}
      style={{ top: '-1.25rem' }}
    >
      <span
        className="steam-wisp motion-safe:animate-steam"
        style={{ filter: 'blur(6px)' }}
      />
      <span
        className="steam-wisp motion-safe:animate-steam"
        style={{ filter: 'blur(8px)', animationDelay: '2.2s' }}
      />
    </div>
  )
}
