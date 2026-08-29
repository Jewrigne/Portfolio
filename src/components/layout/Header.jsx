import { useState } from 'react'
import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'
import { m, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { label: 'Accueil', to: '/' },
    { label: 'Projets', to: '/#projets' },
    { label: 'Formation', to: '/formation' },
  ]

  const handleHomeClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-4 z-50 px-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 px-4 md:px-6 py-3 rounded-full bg-surface/60 backdrop-blur-xl border border-surface-hover/60 shadow-lg shadow-black/20">
        <Link to="/" onClick={handleHomeClick} className="text-text-primary font-bold text-lg pl-2">
          Cheikh Ahmadou Bamba
        </Link>

        {/* Navigation desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={link.to === '/' ? handleHomeClick : undefined}
              className="text-text-secondary font-medium hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button href="/#contact" variant="primary">
            Me contacter
          </Button>
        </div>

        {/* Bouton burger, visible uniquement sur mobile */}
        <button
          className="md:hidden text-text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Menu mobile deplié, dans son propre panneau verre */}
      <AnimatePresence>
  {menuOpen && (
    <m.nav
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="md:hidden max-w-5xl mx-auto mt-2 flex flex-col gap-4 px-6 py-6 rounded-3xl bg-surface/80 backdrop-blur-xl border border-surface-hover/60 shadow-lg overflow-hidden"
    >
      {navLinks.map((link) => (
        <Link
          key={link.label}
          to={link.to}
          onClick={(e) => {
            setMenuOpen(false)
            if (link.to === '/') handleHomeClick(e)
          }}
          className="text-text-secondary font-medium hover:text-accent transition-colors"
        >
          {link.label}
        </Link>
      ))}
      <div className="flex items-center gap-3 pt-2">
        <ThemeToggle />
        <Button href="/#contact" variant="primary">
          Me contacter
        </Button>
      </div>
    </m.nav>
  )}
</AnimatePresence>
    </header>
  )
}

export default Header