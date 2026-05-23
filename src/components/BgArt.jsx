/**
 * Faint transparent-PNG backdrop ornament. Used to fill empty cream
 * sections with hand-drawn bakery atmosphere — same trick the bread-band
 * uses on FeaturedTreats and the doodle watermark uses on PromoBanner.
 *
 * Positioning rules:
 *   - All preset positions use POSITIVE offsets and stay fully inside
 *     the section. The art is never cropped by the section's
 *     overflow-hidden rectangle.
 *   - A soft radial mask is applied by default so the art fades into
 *     the cream at its own visual edges — no hard rectangular cuts.
 *   - Hidden on mobile by default so the cream stays clean on small
 *     screens where there's no gutter to host decoration.
 *
 * Drop new transparent PNGs into /public/images/ and pass the filename
 * via `src`. Keep opacity in the 0.06–0.14 range.
 */

// All position presets are inline styles so the rotate transform can be
// combined cleanly with any centring translate. Tailwind's translate
// utilities don't compose with arbitrary inline transforms.
const POSITIONS = {
  tl:           { top: '2rem',    left: '0.5rem' },
  tr:           { top: '2rem',    right: '0.5rem' },
  bl:           { bottom: '2rem', left: '0.5rem' },
  br:           { bottom: '2rem', right: '0.5rem' },
  'top-center':    { top: '2rem',    left: '50%', _t: 'translateX(-50%)' },
  'bottom-center': { bottom: '2rem', left: '50%', _t: 'translateX(-50%)' },
  center:          { top: '50%',     left: '50%', _t: 'translate(-50%, -50%)' },
  'mid-left':   { top: '50%', left: '0.5rem',  _t: 'translateY(-50%)' },
  'mid-right':  { top: '50%', right: '0.5rem', _t: 'translateY(-50%)' },
  'top-strip':    { top: 0,    left: 0, right: 0 },
  'bottom-strip': { bottom: 0, left: 0, right: 0 },
}

const RADIAL_MASK =
  'radial-gradient(ellipse at center, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 95%)'

export default function BgArt({
  src,
  className = '',
  position = 'br',
  size = 'h-64 w-64',
  opacity = '0.10',
  rotate = '0deg',
  multiply = true,
  // 'none' (default) — let the PNG's own transparent edges do the work.
  //   Use this for hand-drawn illustrations with natural irregular silhouettes.
  // 'soft' — radial fade. Use only for tightly-cropped tiles or repeating
  //   patterns that would otherwise show a hard rectangular cut.
  // 'edge:<top|bottom|left|right>' — directional fade for strip art.
  fade = 'none',
  hideOnMobile = true,
  desktopBleed = '0', // pixels of negative offset toward viewport edge on desktop
}) {
  const pos = POSITIONS[position] || POSITIONS.br
  const { _t: centerTranslate, ...positional } = pos

  // Combine centring translate with rotate so neither overrides the other.
  const transformParts = []
  if (centerTranslate) transformParts.push(centerTranslate)
  if (rotate && rotate !== '0deg') transformParts.push(`rotate(${rotate})`)

  // Mask resolution.
  let maskImage = null
  if (fade === 'soft') {
    maskImage = RADIAL_MASK
  } else if (fade && fade.startsWith('edge:')) {
    const dir = fade.slice('edge:'.length)
    maskImage = `linear-gradient(to ${dir}, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)`
  }

  const style = {
    ...positional,
    opacity,
    mixBlendMode: multiply ? 'multiply' : 'normal',
    ...(transformParts.length ? { transform: transformParts.join(' ') } : {}),
    ...(maskImage
      ? {
          WebkitMaskImage: maskImage,
          maskImage,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
        }
      : {}),
  }

  const mobileVis = hideOnMobile ? 'hidden md:block' : 'block'

  return (
    <img
      src={`/images/${src}`}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`pointer-events-none absolute z-0 select-none ${size} ${mobileVis} ${className}`}
      style={style}
    />
  )
}
