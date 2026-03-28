export default function Loading() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#070608',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          className="gold-text"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '3.5rem',
            fontWeight: 300,
            letterSpacing: '0.25em',
          }}
        >
          AURUM
        </div>
        <div
          style={{
            fontSize: '0.55rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(184,134,11,.45)',
            marginTop: '0.35rem',
          }}
        >
          Fine Dining
        </div>
      </div>

      <div className="loading-ring" />

      <p
        style={{
          fontSize: '0.6rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'rgba(184,134,11,.4)',
        }}
      >
        Preparing your experience
      </p>
    </div>
  )
}
