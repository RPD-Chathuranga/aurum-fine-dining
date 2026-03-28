import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiShoppingBagLine, RiMenuLine, RiCloseLine } from 'react-icons/ri'
import { useScrolled } from '../hooks/useScrolled'
import { useCart } from '../context/CartContext'

const NAV_LINKS = ['About', 'Menu', 'Gallery', 'Testimonials', 'Reservations', 'Contact']

function scrollTo(id) {
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const scrolled = useScrolled(60)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { count, setCartOpen } = useCart()

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: scrolled ? '0.9rem 2.5rem' : '1.5rem 2.5rem',
          background: scrolled ? 'rgba(13,11,14,.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(184,134,11,.12)' : 'none',
          transition: 'padding 0.4s ease, background 0.4s ease, border-color 0.4s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo('hero')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
        >
          <div
            className="gold-text"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.8rem',
              fontWeight: 300,
              letterSpacing: '0.22em',
              lineHeight: 1,
            }}
          >
            AURUM
          </div>
          <div
            style={{
              fontSize: '0.48rem',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: 'rgba(184,134,11,.45)',
              marginTop: '0.15rem',
              fontWeight:"800",
            }}
          >
            Fine Dining
          </div>
        </button>

        {/* Desktop links */}
        <div
          className="hidden md:flex"
          style={{ gap: '2.5rem', alignItems: 'center',fontSize:"3.5rem",fontWeight:"700" }}
        >
          {NAV_LINKS.map((link) => (
            <button key={link} className="nav-link" onClick={() => scrollTo(link)}>
              {link}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'rgba(232,213,176,.8)',
              display: 'flex',
              alignItems: 'center',
            }}
            aria-label="Open cart"
          >
            <RiShoppingBagLine size={20} />
            {count > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-7px',
                  right: '-7px',
                  background: '#b8860b',
                  color: '#070608',
                  width: '17px',
                  height: '17px',
                  borderRadius: '50%',
                  fontSize: '0.58rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {count}
              </span>
            )}
          </button>

          {/* Book CTA – desktop */}
          <button
            className="btn-gold hidden md:block"
            onClick={() => scrollTo('Reservations')}
            style={{ padding: '0.65rem 1.4rem', fontSize: '0.62rem' }}
          >
            Book a Table
          </button>

          {/* Hamburger – mobile */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(232,213,176,.8)' }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999,
              background: 'rgba(7,6,8,.98)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2rem',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="nav-link"
                style={{ fontSize: '0.85rem', letterSpacing: '0.22em' }}
                onClick={() => { scrollTo(link); setMobileOpen(false) }}
              >
                {link}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.06 }}
              className="btn-gold"
              style={{ marginTop: '1rem' }}
              onClick={() => { scrollTo('Reservations'); setMobileOpen(false) }}
            >
              Book a Table
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
