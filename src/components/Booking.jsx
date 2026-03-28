import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const TIME_SLOTS = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']
const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8]

const today = new Date().toISOString().split('T')[0]

export default function Booking() {
  const headerRef = useReveal()
  const formRef = useReveal()

  const [form, setForm] = useState({
    name: '',
    date: '',
    time: '',
    guests: '2',
    requests: '',
  })
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => {
    setForm((p) => ({ ...p, [key]: e.target.value }))
    setErrors((p) => ({ ...p, [key]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!form.date) e.date = 'Please select a date'
    if (!form.time) e.time = 'Please select a time'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) setSuccess(true)
  }

  const reset = () => {
    setForm({ name: '', date: '', time: '', guests: '2', requests: '' })
    setErrors({})
    setSuccess(false)
  }

  return (
    <section
      id="reservations"
      style={{
        padding: '8rem 2rem',
        background: '#0d0b0e',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle background texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(ellipse at 50% 0%, rgba(184,134,11,.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '680px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-eyebrow">Reserve Your Table</span>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            Book a <em style={{ color: '#d4a843', fontStyle: 'italic' }}>Reservation</em>
          </h2>
          <div className="divider" style={{ width: '60px', margin: '0 auto' }} />
        </div>

        {/* Form / Success */}
        <div ref={formRef} className="reveal" style={{ transitionDelay: '0.15s' }}>
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  textAlign: 'center',
                  padding: '3.5rem 2rem',
                  border: '1px solid rgba(184,134,11,.3)',
                  background: 'rgba(184,134,11,.04)',
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1.25rem' }}>🥂</div>
                <div
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '2rem',
                    color: '#d4a843',
                    fontWeight: 300,
                    marginBottom: '0.75rem',
                  }}
                >
                  Reservation Confirmed
                </div>
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: 'rgba(232,213,176,.5)',
                    lineHeight: 1.85,
                    marginBottom: '2rem',
                  }}
                >
                  Thank you, <strong style={{ color: '#e8d5b0' }}>{form.name}</strong>. Your table
                  for <strong style={{ color: '#e8d5b0' }}>{form.guests}</strong> guest
                  {Number(form.guests) > 1 ? 's' : ''} on{' '}
                  <strong style={{ color: '#e8d5b0' }}>{form.date}</strong> at{' '}
                  <strong style={{ color: '#e8d5b0' }}>{form.time}</strong> has been reserved. We
                  look forward to welcoming you.
                </p>
                <button className="btn-outline" onClick={reset}>
                  Make Another Reservation
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                style={{ display: 'grid', gap: '1rem' }}
              >
                {/* Row 1 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <input
                      className="form-input"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={set('name')}
                    />
                    {errors.name && (
                      <p style={{ fontSize: '0.62rem', color: '#c0392b', marginTop: '0.3rem' }}>
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <select className="form-input" value={form.guests} onChange={set('guests')}>
                    {GUEST_OPTIONS.map((n) => (
                      <option key={n} value={n}>
                        {n} Guest{n > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Row 2 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <input
                      className="form-input"
                      type="date"
                      value={form.date}
                      min={today}
                      onChange={set('date')}
                    />
                    {errors.date && (
                      <p style={{ fontSize: '0.62rem', color: '#c0392b', marginTop: '0.3rem' }}>
                        {errors.date}
                      </p>
                    )}
                  </div>
                  <div>
                    <select className="form-input" value={form.time} onChange={set('time')}>
                      <option value="">Select Time</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p style={{ fontSize: '0.62rem', color: '#c0392b', marginTop: '0.3rem' }}>
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                {/* Special requests */}
                <textarea
                  className="form-input"
                  placeholder="Special requests, dietary requirements, occasions…"
                  rows={3}
                  value={form.requests}
                  onChange={set('requests')}
                  style={{ resize: 'vertical' }}
                />

                <button
                  type="submit"
                  className="btn-gold"
                  style={{ width: '100%', textAlign: 'center', marginTop: '0.5rem' }}
                >
                  Confirm Reservation
                </button>

                <p
                  style={{
                    textAlign: 'center',
                    fontSize: '0.6rem',
                    letterSpacing: '0.1em',
                    color: 'rgba(232,213,176,.25)',
                    marginTop: '0.25rem',
                  }}
                >
                  We'll send a confirmation via email within 24 hours
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
