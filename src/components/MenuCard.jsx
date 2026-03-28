import { useState } from 'react'
import { motion } from 'framer-motion'
import { RiAddLine, RiCheckLine } from 'react-icons/ri'
import { useCart } from '../context/CartContext'

export default function MenuCard({ item }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  // Fallback function for broken images
  const handleImgError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80'
  }

  return (
    <motion.div
      className="menu-card"
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      style={{ 
        overflow: 'hidden',
        background: 'rgba(255, 255, 255, 0.02)', // Subtle lift
        borderRadius: '4px' 
      }}
    >
      {/* Image Section */}
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden', background: '#1a1a1a' }}>
        <img
          src={item.img}
          alt={item.name}
          onError={handleImgError} // TRIGGERS IF LINK IS BROKEN
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        
        {/* Price Badge */}
        <div
          style={{
            position: 'absolute',
            top: '0.75rem',
            right: '0.75rem',
            background: 'rgba(7,6,8,.85)',
            padding: '0.4rem 0.8rem',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(212,168,67,.3)',
            zIndex: 2
          }}
        >
          <span
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.1rem',
              color: '#d4a843',
              fontWeight: 500,
            }}
          >
            ${item.price}
          </span>
        </div>

        {/* Category Badge */}
        <div
          style={{
            position: 'absolute',
            top: '0.75rem',
            left: '0.75rem',
            background: 'rgba(184,134,11,.15)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(184,134,11,.25)',
            padding: '0.2rem 0.6rem',
            zIndex: 2
          }}
        >
          <span
            style={{
              fontSize: '0.55rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(212,168,67,.9)',
            }}
          >
            {item.category}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div style={{ padding: '1.5rem' }}>
        <h3
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '1.3rem',
            fontWeight: 400,
            color: '#e8d5b0',
            marginBottom: '0.5rem',
          }}
        >
          {item.name}
        </h3>
        <p
          style={{
            fontSize: '0.75rem',
            color: 'rgba(232,213,176,.5)',
            lineHeight: 1.6,
            marginBottom: '1.5rem',
            minHeight: '2.4rem' // Keeps cards aligned
          }}
        >
          {item.desc}
        </p>

        <button
          onClick={handleAdd}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            background: added ? 'rgba(184,134,11,.15)' : 'transparent',
            border: `1px solid ${added ? '#d4a843' : 'rgba(212,168,67,.3)'}`,
            color: added ? '#d4a843' : '#e8d5b0',
            padding: '0.75rem',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            fontFamily: 'Montserrat, sans-serif',
          }}
        >
          {added ? <RiCheckLine size={16} /> : <RiAddLine size={16} />}
          {added ? 'Selection Added' : 'Reserve to Cart'}
        </button>
      </div>
    </motion.div>
  )
}