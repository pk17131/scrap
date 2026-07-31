import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Recycle, Phone } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/rates', label: 'Rate List' },
  { to: '/book', label: 'Book Pickup' },
  { to: '/track', label: 'Track Pickup' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow ${
        scrolled ? 'shadow-[0_1px_0_rgba(30,36,31,0.08)]' : ''
      } bg-paper/90 backdrop-blur-sm`}
    >
      <nav className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg text-primary" onClick={() => setOpen(false)}>
          <span className="w-8 h-8 rounded-full bg-primary text-brass flex items-center justify-center">
            <Recycle size={18} strokeWidth={2.5} />
          </span>
          ScrapYaar
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium rounded transition-colors ${
                  isActive ? 'text-primary' : 'text-ink/70 hover:text-ink'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+916203979069" className="flex items-center gap-1.5 text-sm text-ink/70 hover:text-ink">
            <Phone size={15} /> 6203979069
          </a>
          <Link
            to="/book"
            className="bg-rust hover:bg-rust-dark text-white text-sm font-semibold px-4 py-2 rounded transition-colors"
          >
            Book Pickup
          </Link>
        </div>

        <button
          className="md:hidden p-2 -mr-2 text-ink"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-ink/10 bg-paper px-5 pb-5 pt-2">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-2 py-3 text-base font-medium border-b border-ink/5 ${
                    isActive ? 'text-primary' : 'text-ink/80'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
          <Link
            to="/book"
            onClick={() => setOpen(false)}
            className="mt-4 block text-center bg-rust text-white font-semibold px-4 py-3 rounded"
          >
            Book Pickup
          </Link>
        </div>
      )}
    </header>
  )
}
