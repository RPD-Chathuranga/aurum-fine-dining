import { RiInstagramLine, RiFacebookCircleLine, RiTwitterXLine, RiTiktokLine } from 'react-icons/ri'

const NAV_LINKS = ['About', 'Menu', 'Gallery', 'Testimonials', 'Reservations', 'Contact']

const SOCIALS = [
  { icon: RiInstagramLine, label: 'Instagram', href: 'https://instagram.com/ministryofcrab' },
  { icon: RiFacebookCircleLine, label: 'Facebook', href: 'https://facebook.com/ministryofcrab' },
  { icon: RiTwitterXLine, label: 'Twitter / X', href: '#' },
  { icon: RiTiktokLine, label: 'TikTok', href: '#' },
]

function scrollTo(id) {
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer
      style={{
        background: '#070608',
        borderTop: '1px solid rgba(184,134,11,.1)',
        padding: '4rem 2rem 2.5rem',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Top grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '3rem',
            marginBottom: '3rem',
          }}
        >
          {/* Brand */}
          <div>
            <div
              className="gold-text"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '2rem',
                fontWeight: 300,
                letterSpacing: '0.22em',
                marginBottom: '0.35rem',
              }}
            >
              AURUM
            </div>
            <div
              style={{
                fontSize: '0.55rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'rgba(184,134,11,.7)', // Increased opacity for visibility
                marginBottom: '1.25rem',
              }}
            >
              Fine Dining — Est. 2018
            </div>
            <p
              style={{
                fontSize: '0.73rem',
                color: 'rgba(232,213,176,.65)', // Increased opacity for readability
                lineHeight: 1.85,
                maxWidth: '260px',
                fontWeight :300,
              }}
            >
              Where every meal is a journey, every plate a canvas, and every guest a cherished story.
            </p>
            {/* Socials */}
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.5rem' }}>
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '34px',
                    height: '34px',
                    border: '1px solid rgba(184,134,11,.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(184,134,11,.4)',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#b8860b'
                    e.currentTarget.style.color = '#d4a843'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(184,134,11,.2)'
                    e.currentTarget.style.color = 'rgba(184,134,11,.4)'
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p
              style={{
                fontSize: '0.58rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(184,134,11,.45)',
                marginBottom: '1.25rem',
              }}
            >
              Navigation
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  className="nav-link"
                  style={{ 
                    fontSize: '0.7rem', 
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    color: 'rgba(232,213,176,.5)',
                    transition: 'color 0.3s'
                  }}
                  onClick={() => scrollTo(link)}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#d4a843')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(232,213,176,.5)')}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p
              style={{
                fontSize: '0.58rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(184,134,11,.45)',
                marginBottom: '1.25rem',
              }}
            >
              Contact
            </p>
            <div
              style={{
                fontSize: '0.73rem',
                color: 'rgba(232,213,176,.6)',
                lineHeight: 2,
              }}
            >
              <p>Old Dutch Hospital Bank of Ceylon Mawatha</p>
              <p>Colombo, Sri Lanka 00100</p>
              <p style={{ marginTop: '0.5rem' }}>+94 11 234 2020</p>
              <p>reservations@ministryofcrab.com</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <p
              style={{
                fontSize: '0.58rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(184,134,11,.45)',
                marginBottom: '1.25rem',
              }}
            >
              Hours
            </p>
            <div
              style={{
                fontSize: '0.73rem',
                color: 'rgba(232,213,176,.6)',
                lineHeight: 2,
              }}
            >
              <p>Tue – Fri: 12:00 – 14:30</p>
              <p style={{ paddingLeft: '3.5rem' }}>19:00 – 22:30</p>
              <p>Saturday: 19:00 – 23:00</p>
              <p>Sun & Mon: Closed</p>
            </div>
          </div>
        </div>

        <div className="divider" style={{ 
          height: '1px', 
          background: 'rgba(184,134,11,.1)', 
          marginBottom: '1.75rem' 
        }} />

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <p
            style={{
              fontSize: '0.58rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'rgba(232,213,176,.3)',
              opacity: "1"
            }}
          >
            © {new Date().getFullYear()} Aurum Fine Dining. All rights reserved.
          </p>
          <p
            style={{
              fontSize: '0.58rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color:"rgba(212, 168, 67, 0.7)",
            }}
          >
            A Digital Experience by <span style={{ color: '#d4a843', fontWeight: 600, marginLeft: '4px' }}>PlantWeb Solutions</span>
          </p>
        </div>
      </div>
    </footer>
  )
}