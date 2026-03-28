import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handle = () => setOffset(window.scrollY)
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <section
      id="hero"
      style={{ position: 'relative', height: '100vh', minHeight: '640px', overflow: 'hidden' }}
    >
      
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateY(${offset * 0.32}px)`,
          willChange: 'transform',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=1800&q=80"
          alt="Aurum Restaurant"
          style={{ width: '100%', height: '115%', objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className="overlay-dark" style={{ position: 'absolute', inset: 0 }} />
      </div>

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 1.5rem',
        }}
      >
        <motion.span
          className="section-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Est. 2018 — Paris
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(3.2rem, 9vw, 7rem)',
            fontWeight: 300,
            lineHeight: 1.06,
            letterSpacing: '0.04em',
            marginTop: '0.5rem',
          }}
        >
          <span className="gold-text">The Art</span>
          <br />
          <span style={{ color: 'rgba(232,213,176,.92)' }}>of Fine Dining</span>
        </motion.h1>

        <motion.div
          className="divider"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          style={{ width: '72px', margin: '2rem auto' }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          style={{
            fontSize: 'clamp(0.75rem, 1.2vw, 0.88rem)',
            letterSpacing: '0.08em',
            color: 'rgba(232,213,176,.58)',
            maxWidth: '400px',
            lineHeight: 1.9,
          }}
        >
          Where culinary mastery meets timeless elegance. Every plate tells a story of passion,
          precision and provenance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          style={{
            display: 'flex',
            gap: '1rem',
            marginTop: '2.5rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <button className="btn-gold" onClick={() => scrollTo('menu')}>
            View Menu
          </button>
          <button className="btn-outline" onClick={() => scrollTo('menu')}>
            Order Now
          </button>
          <button className="btn-outline" onClick={() => scrollTo('reservations')}>
            Book Table
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('about')}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <span
          style={{
            fontSize: '0.52rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'rgba(184,134,11,.45)',
          }}
        >
          Scroll
        </span>
        <div
          className="animate-shimmer"
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(#b8860b, transparent)',
          }}
        />
      </button>
    </section>
  )
}
