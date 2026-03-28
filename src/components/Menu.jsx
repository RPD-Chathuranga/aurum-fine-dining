import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { MENU_ITEMS, CATEGORIES } from '../data/menuData'
import MenuCard from './MenuCard'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const headerRef = useReveal()

  const filtered =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory)

  return (
    <section
      id="menu"
      style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg, #0d0b0e 0%, #070608 100%)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div
          ref={headerRef}
          className="reveal"
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span className="section-eyebrow">Culinary Excellence</span>
          <h2 className="section-title" style={{ marginBottom: '1.75rem' }}>
            Our <em style={{ color: '#d4a843', fontStyle: 'italic' }}>Menu</em>
          </h2>
          <div className="divider" style={{ width: '60px', margin: '0 auto 2.25rem' }} />

          {/* Category filters */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.65rem',
            }}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-btn${activeCategory === cat ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(265px, 1fr))',
            gap: '1.5rem',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'rgba(232,213,176,.3)' }}>
            <p style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }}>No items found.</p>
          </div>
        )}
      </div>
    </section>
  )
}
