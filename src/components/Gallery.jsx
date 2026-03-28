import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiCloseLine, RiZoomInLine } from 'react-icons/ri'
import { useReveal } from '../hooks/useReveal'
import { GALLERY_ITEMS } from '../data/menuData'

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)
  const headerRef = useReveal()

  return (
    <section id="gallery" style={{ padding: '8rem 2rem', background: '#070608' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-eyebrow">Behind the Scenes</span>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            The <em style={{ color: '#d4a843', fontStyle: 'italic' }}>Experience</em>
          </h2>
          <div className="divider" style={{ width: '60px', margin: '0 auto' }} />
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridAutoRows: '240px',
            gap: '0.75rem',
          }}
        >
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              className="gallery-item"
              onClick={() => setLightbox(item)}
              style={{
                gridColumn: item.span === 2 ? 'span 2' : 'span 1',
                cursor: 'pointer',
              }}
            >
              <img src={item.img} alt={item.label} />
              <div className="gallery-overlay">
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      border: '1px solid rgba(212,168,67,.55)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 0.75rem',
                      color: '#d4a843',
                    }}
                  >
                    <RiZoomInLine size={18} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.6rem',
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      color: 'rgba(232,213,176,.8)',
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="lightbox"
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}
            >
              <img
                src={lightbox.img}
                alt={lightbox.label}
                style={{
                  maxWidth: '90vw',
                  maxHeight: '82vh',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
              <div
                style={{
                  textAlign: 'center',
                  marginTop: '1rem',
                  fontSize: '0.62rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'rgba(232,213,176,.5)',
                }}
              >
                {lightbox.label}
              </div>
              <button
                onClick={() => setLightbox(null)}
                style={{
                  position: 'absolute',
                  top: '-2.5rem',
                  right: 0,
                  background: 'none',
                  border: 'none',
                  color: 'rgba(232,213,176,.5)',
                  cursor: 'pointer',
                  display: 'flex',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#d4a843')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(232,213,176,.5)')}
              >
                <RiCloseLine size={26} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
