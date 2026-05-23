import { useInView } from '../hooks/useInView.js'

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 700,
  className = '',
  as: Tag = 'div',
}) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      className={`will-change-[transform,opacity] ${className}`}
      style={{
        transition: `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : `translateY(${y}px)`,
      }}
    >
      {children}
    </Tag>
  )
}
