import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RiCloseLine, RiDeleteBinLine, RiSubtractLine, RiAddLine } from 'react-icons/ri'
import { useCart } from '../context/CartContext'

function CheckoutForm({ onBack }) {
  const { items, total, clearCart, setCartOpen } = useCart()
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [sent, setSent] = useState(false)

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }))

  const handleWhatsApp = () => {
    if (!form.name || !form.phone || !form.address) {
      alert('Please fill in all fields.')
      return
    }
    const lines = items
      .map((i) => `• ${i.name} ×${i.qty} — €${(i.price * i.qty).toFixed(2)}`)
      .join('\n')
    const msg = [
      `*AURUM Fine Dining — Order Request*`,
      ``,
      `👤 *Name:* ${form.name}`,
      `📞 *Phone:* ${form.phone}`,
      `📍 *Address:* ${form.address}`,
      ``,
      `*Order Details:*`,
      lines,
      ``,
      `*Total: €${total.toFixed(2)}*`,
      ``,
      `Thank you — we'll confirm shortly.`,
    ].join('\n')
    window.open(`https://wa.me/+33123456789?text=${encodeURIComponent(msg)}`, '_blank')
    setSent(true)
    clearCart()
  }

  if (sent) {
    return (
      <div style={{ textAlign: 'center', padding: '2.5rem 0' }}>
        <div style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>✅</div>
        <div
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '1.6rem',
            color: '#d4a843',
            marginBottom: '0.5rem',
          }}
        >
          Order Sent!
        </div>
        <p style={{ fontSize: '0.75rem', color: 'rgba(232,213,176,.45)', lineHeight: 1.8 }}>
          We've received your order on WhatsApp and will confirm shortly.
        </p>
        <button
          className="btn-outline"
          style={{ marginTop: '2rem', width: '100%' }}
          onClick={() => setCartOpen(false)}
        >
          Close
        </button>
      </div>
    )
  }

  return (
    <div style={{ paddingTop: '1.5rem' }}>
      <div className="divider" style={{ marginBottom: '1.5rem' }} />
      <span
        className="section-eyebrow"
        style={{ display: 'block', marginBottom: '1.25rem' }}
      >
        Delivery Details
      </span>

      <input
        className="form-input"
        type="text"
        placeholder="Your name"
        value={form.name}
        onChange={set('name')}
        style={{ marginBottom: '0.75rem' }}
      />
      <input
        className="form-input"
        type="tel"
        placeholder="Phone number"
        value={form.phone}
        onChange={set('phone')}
        style={{ marginBottom: '0.75rem' }}
      />
      <textarea
        className="form-input"
        placeholder="Delivery address"
        rows={3}
        value={form.address}
        onChange={set('address')}
        style={{ resize: 'vertical', marginBottom: '1.5rem' }}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          padding: '1rem',
          border: '1px solid rgba(184,134,11,.15)',
          background: 'rgba(184,134,11,.04)',
        }}
      >
        <span
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(232,213,176,.45)',
          }}
        >
          Total
        </span>
        <span
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '1.8rem',
            color: '#d4a843',
            fontWeight: 300,
          }}
        >
          €{total.toFixed(2)}
        </span>
      </div>

      <button
        onClick={handleWhatsApp}
        style={{
          width: '100%',
          background: '#25d366',
          border: 'none',
          color: '#fff',
          padding: '0.9rem',
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          marginBottom: '0.75rem',
        }}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Order via WhatsApp
      </button>

      <button
        onClick={onBack}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          color: 'rgba(232,213,176,.35)',
          fontSize: '0.62rem',
          letterSpacing: '0.1em',
          cursor: 'pointer',
          fontFamily: 'Montserrat, sans-serif',
        }}
      >
        ← Back to Cart
      </button>
    </div>
  )
}

export default function Cart() {
  const { items, removeItem, updateQty, total, cartOpen, setCartOpen } = useCart()
  const [checkout, setCheckout] = useState(false)

  // Reset checkout state when cart closes
  const handleClose = () => {
    setCartOpen(false)
    setTimeout(() => setCheckout(false), 350)
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1999,
              background: 'rgba(7,6,8,.65)',
              backdropFilter: 'blur(4px)',
            }}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              zIndex: 2000,
              width: 'min(420px, 100vw)',
              background: '#141116',
              borderLeft: '1px solid rgba(184,134,11,.15)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '1.5rem',
                borderBottom: '1px solid rgba(184,134,11,.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.5rem',
                    fontWeight: 300,
                    color: '#e8d5b0',
                  }}
                >
                  Your Order
                </div>
                <div
                  style={{
                    fontSize: '0.58rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(184,134,11,.5)',
                    marginTop: '0.1rem',
                  }}
                >
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </div>
              </div>
              <button
                onClick={handleClose}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'rgba(232,213,176,.4)',
                  display: 'flex',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#d4a843')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(232,213,176,.4)')}
              >
                <RiCloseLine size={22} />
              </button>
            </div>

            {/* Scrollable body */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.5rem' }}>
              {items.length === 0 ? (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '4rem 0',
                    color: 'rgba(232,213,176,.25)',
                  }}
                >
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🍽</div>
                  <p style={{ fontSize: '0.78rem', letterSpacing: '0.1em' }}>
                    Your cart is empty
                  </p>
                </div>
              ) : (
                <>
                  {/* Items */}
                  {items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        gap: '1rem',
                        padding: '1rem 0',
                        borderBottom: '1px solid rgba(255,255,255,.04)',
                      }}
                    >
                      <img
                        src={item.img}
                        alt={item.name}
                        style={{
                          width: '64px',
                          height: '64px',
                          objectFit: 'cover',
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontFamily: 'Cormorant Garamond, serif',
                            fontSize: '1rem',
                            color: '#e8d5b0',
                            marginBottom: '0.2rem',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.name}
                        </div>
                        <div
                          style={{
                            color: '#d4a843',
                            fontSize: '0.82rem',
                            marginBottom: '0.6rem',
                          }}
                        >
                          €{item.price}
                        </div>
                        <div
                          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            style={{
                              width: '26px',
                              height: '26px',
                              background: 'rgba(184,134,11,.1)',
                              border: '1px solid rgba(184,134,11,.25)',
                              color: '#d4a843',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <RiSubtractLine size={12} />
                          </button>
                          <span
                            style={{
                              width: '24px',
                              textAlign: 'center',
                              fontSize: '0.82rem',
                              color: '#e8d5b0',
                            }}
                          >
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            style={{
                              width: '26px',
                              height: '26px',
                              background: 'rgba(184,134,11,.1)',
                              border: '1px solid rgba(184,134,11,.25)',
                              color: '#d4a843',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <RiAddLine size={12} />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            style={{
                              marginLeft: 'auto',
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              color: 'rgba(232,213,176,.25)',
                              display: 'flex',
                              transition: 'color 0.2s',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = '#c0392b')}
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.color = 'rgba(232,213,176,.25)')
                            }
                          >
                            <RiDeleteBinLine size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Proceed / Checkout */}
                  {!checkout ? (
                    <div style={{ paddingTop: '1.5rem' }}>
                      <div className="divider" style={{ marginBottom: '1.5rem' }} />
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '1.5rem',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.65rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: 'rgba(232,213,176,.4)',
                          }}
                        >
                          Total
                        </span>
                        <span
                          style={{
                            fontFamily: 'Cormorant Garamond, serif',
                            fontSize: '1.9rem',
                            color: '#d4a843',
                            fontWeight: 300,
                          }}
                        >
                          €{total.toFixed(2)}
                        </span>
                      </div>
                      <button
                        className="btn-gold"
                        style={{ width: '100%', textAlign: 'center' }}
                        onClick={() => setCheckout(true)}
                      >
                        Proceed to Checkout
                      </button>
                    </div>
                  ) : (
                    <CheckoutForm onBack={() => setCheckout(false)} />
                  )}
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
