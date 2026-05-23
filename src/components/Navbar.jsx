import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Image from './Image.jsx'

const links = [
  { label: 'Home',      to: '/' },
  { label: 'Menu',      to: '/menu' },
  { label: 'Our Craft', to: '/craft' },
  { label: 'Contact',   to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: Esc to close, focus first link on open, return focus on close.
  useEffect(() => {
    if (!open) return
    const firstLink = menuRef.current?.querySelector('a')
    firstLink?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const baseLink = 'text-sm font-medium transition-colors'
  const idleLink = scrolled
    ? 'text-brand-dark/80 hover:text-brand-orange'
    : 'text-white/90 hover:text-brand-gold'
  const activeLink = scrolled ? 'text-brand-orange' : 'text-brand-gold'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
        scrolled ? 'bg-brand-cream/95 shadow-sm backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between px-6 transition-all duration-300 md:px-10 ${
          scrolled ? 'py-3' : 'py-5 md:py-6'
        }`}
      >
        <Link to="/" className="flex items-center gap-2" aria-label="Keithston Bakery — home">
          <Image
            src="logo.png"
            alt="Keithston"
            placeholderLabel="Logo"
            className={`w-auto transition-all duration-300 ${scrolled ? 'h-9' : 'h-12'}`}
            wrapperClassName={`transition-all duration-300 ${scrolled ? 'h-9 w-24' : 'h-12 w-32'}`}
            eager
          />
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `relative ${baseLink} ${isActive ? activeLink : idleLink}`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 right-0 h-[2px] origin-left bg-current transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          ref={toggleRef}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="-m-2 p-2 md:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke={scrolled ? '#1A1614' : 'white'}
            strokeWidth="2"
            strokeLinecap="round"
            className="h-7 w-7"
          >
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="md:hidden">
          <nav
            ref={menuRef}
            aria-label="Mobile"
            className={`mx-6 mt-2 rounded-xl p-4 backdrop-blur ${
              scrolled ? 'bg-brand-cream shadow-md' : 'bg-brand-darker/95'
            }`}
          >
            {links.map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block py-3 text-sm font-medium ${
                    isActive
                      ? scrolled ? 'text-brand-orange' : 'text-brand-gold'
                      : scrolled
                          ? 'text-brand-dark hover:text-brand-orange'
                          : 'text-white/90 hover:text-brand-gold'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
