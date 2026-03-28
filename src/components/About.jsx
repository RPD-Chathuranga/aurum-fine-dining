import { useReveal } from '../hooks/useReveal'

const STATS = [
  { value: '3 Michelin Stars', label: 'Recognition of excellence' },
  { value: '#1 in Europe', label: 'Fine Dining Awards 2024' },
  { value: '42 Covers', label: 'Intimate dining' },
  { value: '8 Chefs', label: 'Dedicated artisans' },
]

export default function About() {
  const imgRef = useReveal()
  const textRef = useReveal()

  return (
    <section
      id="about"
      style={{
        padding: '8rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '5rem',
          alignItems: 'center',
        }}
      >
        {/* Image */}
        <div ref={imgRef} className="reveal" style={{ position: 'relative' }}>
          <img
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=700&q=80"
            alt="Executive Chef"
            style={{ width: '100%', height: '520px', objectFit: 'cover', display: 'block' }}
          />
          {/* Badge */}
          <div
            style={{
              position: 'absolute',
              bottom: '-1.5rem',
              right: '-1.5rem',
              background: 'linear-gradient(135deg,#b8860b,#d4a843)',
              padding: '1.5rem 2rem',
            }}
          >
            <div
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '2.2rem',
                fontWeight: 300,
                color: '#070608',
                lineHeight: 1,
              }}
            >
              15+
            </div>
            <div
              style={{
                fontSize: '0.58rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'rgba(7,6,8,.65)',
                marginTop: '0.25rem',
              }}
            >
              Years of Excellence
            </div>
          </div>
        </div>

        {/* Text */}
        <div ref={textRef} className="reveal" style={{ transitionDelay: '0.18s' }}>
          <span className="section-eyebrow">Our Story</span>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            Crafted with
            <br />
            <em style={{ color: '#d4a843', fontStyle: 'italic' }}>Passion</em> &amp; Purpose
          </h2>

          <div className="divider" style={{ width: '60px', marginBottom: '1.75rem' }} />

          <p
            style={{
              lineHeight: 1.9,
              color: 'rgba(232,213,176,.58)',
              fontSize: '0.82rem',
              marginBottom: '1.25rem',
            }}
          >
            Aurum was born from a singular vision: to create a dining experience that transcends the
            ordinary. Founded in 2018 by Executive Chef Luc Beaumont, our kitchen marries classical
            French technique with the finest seasonal ingredients from artisan producers across Europe.
          </p>
          <p
            style={{
              lineHeight: 1.9,
              color: 'rgba(232,213,176,.58)',
              fontSize: '0.82rem',
              marginBottom: '2.25rem',
            }}
          >
            Every dish on our menu is a testament to our commitment to excellence — from hand-selected
            A5 wagyu flown weekly from Kagoshima, to heritage vegetables grown exclusively for us in
            the Loire Valley.
          </p>

          {/* Stats */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              marginBottom: '2.25rem',
            }}
          >
            {STATS.map(({ value, label }) => (
              <div
                key={value}
                style={{
                  padding: '1.1rem 1.25rem',
                  border: '1px solid rgba(184,134,11,.15)',
                  background: 'rgba(255,255,255,.018)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.3rem',
                    color: '#d4a843',
                    fontWeight: 300,
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontSize: '0.6rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'rgba(232,213,176,.35)',
                    marginTop: '0.2rem',
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>

          <button
            className="btn-gold"
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Our Menu
          </button>
        </div>
      </div>
    </section>
  )
}
