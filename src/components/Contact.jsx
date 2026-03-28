import { useReveal } from '../hooks/useReveal'
import {
  RiMapPin2Line,
  RiTimeLine,
  RiPhoneLine,
  RiMailLine,
  RiInstagramLine,
  RiFacebookCircleLine,
  RiTwitterXLine,
  RiTiktokLine,
} from 'react-icons/ri'

const HOURS = [
  { days: 'Tuesday – Sunday', hours: '12:00 – 15:30 / 18:00 – 23:00' },
  { days: 'Monday', hours: 'Closed' },
]

const SOCIALS = [
  { icon: RiInstagramLine, label: 'Instagram', href: 'https://instagram.com/ministryofcrab' },
  { icon: RiFacebookCircleLine, label: 'Facebook', href: 'https://facebook.com/ministryofcrab' },
  { icon: RiTwitterXLine, label: 'Twitter', href: '#' },
  { icon: RiTiktokLine, label: 'TikTok', href: '#' },
]

export default function Contact() {
  const headerRef = useReveal()
  const leftRef = useReveal()
  const rightRef = useReveal()

  return (
    <section id="contact" style={{ padding: '8rem 2rem', background: '#070608' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-eyebrow">Find Us</span>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            Get in <em style={{ color: '#d4a843', fontStyle: 'italic' }}>Touch</em>
          </h2>
          <div className="divider" style={{ width: '60px', margin: '0 auto' }} />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '4rem',
            alignItems: 'start',
          }}
        >
          {/* Left – info */}
          <div ref={leftRef} className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {/* Address */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <RiMapPin2Line size={15} color="#b8860b" />
                <span className="section-eyebrow" style={{ margin: 0 }}>Address</span>
              </div>
              <p
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.2rem',
                  color: '#e8d5b0',
                  lineHeight: 1.75,
                  fontWeight: 300,
                }}
              >
                Old Dutch Hospital
                <br />
                Bank of Ceylon Mawatha, Colombo 00100
              </p>
            </div>

            {/* Hours */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
                <RiTimeLine size={15} color="#b8860b" />
                <span className="section-eyebrow" style={{ margin: 0 }}>Opening Hours</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {HOURS.map(({ days, hours }) => (
                  <div
                    key={days}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingBottom: '0.55rem',
                      borderBottom: '1px solid rgba(255,255,255,.04)',
                      gap: '1rem',
                    }}
                  >
                    <span style={{ fontSize: '0.72rem', color: 'rgba(232,213,176,.45)' }}>{days}</span>
                    <span style={{ fontSize: '0.72rem', color: '#d4a843', whiteSpace: 'nowrap' }}>{hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact details */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
                <RiPhoneLine size={15} color="#b8860b" />
                <span className="section-eyebrow" style={{ margin: 0 }}>Contact</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <a
                  href="tel:+94112342020"
                  style={{
                    fontSize: '0.78rem',
                    color: 'rgba(232,213,176,.5)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#d4a843')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(232,213,176,.5)')}
                >
                  <RiPhoneLine size={13} /> +94 11 234 2020
                </a>
                <a
                  href="mailto:reservations@ministryofcrab.com"
                  style={{
                    fontSize: '0.78rem',
                    color: 'rgba(232,213,176,.5)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#d4a843')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(232,213,176,.5)')}
                >
                  <RiMailLine size={13} /> reservations@ministryofcrab.com
                </a>
              </div>
            </div>

            {/* Socials */}
            <div>
              <span className="section-eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>Follow Us</span>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {SOCIALS.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: '38px',
                      height: '38px',
                      border: '1px solid rgba(184,134,11,.28)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'rgba(184,134,11,.55)',
                      textDecoration: 'none',
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#b8860b'
                      e.currentTarget.style.color = '#d4a843'
                      e.currentTarget.style.background = 'rgba(184,134,11,.1)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(184,134,11,.28)'
                      e.currentTarget.style.color = 'rgba(184,134,11,.55)'
                      e.currentTarget.style.background = 'transparent'
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right – map */}
          <div ref={rightRef} className="reveal" style={{ transitionDelay: '0.15s' }}>
            <div
              style={{
                width: '100%',
                height: '420px',
                border: '1px solid rgba(184,134,11,.15)',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <iframe
                title="Aurum Location – Colombo"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.612803875501!2d79.8413242750371!3d6.933520093066341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25925b36f077d%3A0x4b03dbf8db84c4e7!2sDutch%20Hospital%20-%20Shopping%20Precinct!5e0!3m2!1sen!2slk!4v1710500000000!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  display: 'block',
                  filter: 'invert(.9) hue-rotate(185deg) saturate(.45) brightness(.85)',
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '0.65rem 1rem',
                  background: 'rgba(13,11,14,.92)',
                  borderTop: '1px solid rgba(184,134,11,.12)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <RiMapPin2Line size={13} color="#b8860b" />
                <span
                  style={{
                    fontSize: '0.62rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(184,134,11,.6)',
                  }}
                >
                  Old Dutch Hospital, Colombo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}