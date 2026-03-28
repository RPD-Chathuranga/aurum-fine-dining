import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri'
import { useReveal } from '../hooks/useReveal'
import { TESTIMONIALS } from '../data/menuData'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const headerRef = useReveal()

  const go = useCallback(
    (next) => {
      setDirection(next > index ? 1 : -1)
      setIndex(next)
    },
    [index]
  )

  const prev = () => go(index === 0 ? TESTIMONIALS.length - 1 : index - 1)
  const next = () => go(index === TESTIMONIALS.length - 1 ? 0 : index + 1)

  // Auto-advance
  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [index])

  const t = TESTIMONIALS[index]

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
  }

  return (
    <section
      id="testimonials"
      style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg,#070608,#0d0b0e)',
      }}
    >
      <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ marginBottom: '4rem' }}>
          <span className="section-eyebrow">Guest Voices</span>
          <h2 className="section-title">
            What They <em style={{ color: '#d4a843', fontStyle: 'italic' }}>Say</em>
          </h2>
        </div>

        {/* Card */}
        <div
          className="testimonial-card"
          style={{ padding: 'clamp(2rem,5vw,3.5rem)', position: 'relative', overflow: 'hidden' }}
        >
          {/* Decorative quote */}
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: '6rem',
              lineHeight: 1,
              color: 'rgba(184,134,11,.1)',
              position: 'absolute',
              top: '1rem',
              left: '1.5rem',
              userSelect: 'none',
            }}
          >
            "
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              <p
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(1.05rem,2.2vw,1.3rem)',
                  fontWeight: 300,
                  fontStyle: 'italic',
                  lineHeight: 1.85,
                  color: 'rgba(232,213,176,.82)',
                  marginBottom: '2rem',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                {t.text}
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '3px', marginBottom: '1.25rem' }}>
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} style={{ color: '#d4a843', fontSize: '0.95rem' }}>★</span>
                ))}
              </div>

              <div
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.1rem',
                  color: '#d4a843',
                }}
              >
                {t.name}
              </div>
              <div
                style={{
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(232,213,176,.35)',
                  marginTop: '0.25rem',
                }}
              >
                {t.role}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.5rem',
            marginTop: '2rem',
          }}
        >
          <button
            onClick={prev}
            style={{
              background: 'none',
              border: '1px solid rgba(184,134,11,.25)',
              color: 'rgba(184,134,11,.6)',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#b8860b'
              e.currentTarget.style.color = '#d4a843'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(184,134,11,.25)'
              e.currentTarget.style.color = 'rgba(184,134,11,.6)'
            }}
          >
            <RiArrowLeftLine size={16} />
          </button>

          {/* Dots */}
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                style={{
                  width: i === index ? '28px' : '7px',
                  height: '7px',
                  borderRadius: '4px',
                  background: i === index ? '#b8860b' : 'rgba(184,134,11,.22)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.35s ease',
                  padding: 0,
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            style={{
              background: 'none',
              border: '1px solid rgba(184,134,11,.25)',
              color: 'rgba(184,134,11,.6)',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#b8860b'
              e.currentTarget.style.color = '#d4a843'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(184,134,11,.25)'
              e.currentTarget.style.color = 'rgba(184,134,11,.6)'
            }}
          >
            <RiArrowRightLine size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
