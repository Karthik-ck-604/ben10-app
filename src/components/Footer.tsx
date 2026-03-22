export default function Footer() {
  const isMobile = window.innerWidth < 768

  return (
    <footer style={{
      position: 'relative',
      zIndex: 2,
      width: '100%',
      background: 'rgba(5,7,10,0.95)',
      borderTop: '0.5px solid rgba(142,220,0,0.1)',
      padding: isMobile ? '24px 20px' : '32px 80px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '12px',
    }}>
      {/* Top divider glow line */}
      <div style={{
        position: 'absolute',
        top: 0, left: '10%', right: '10%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(142,220,0,0.4), transparent)',
      }} />

      {/* Created by */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        <span style={{
          fontFamily: 'Orbitron, monospace',
          fontSize: '0.55rem',
          letterSpacing: '0.4em',
          color: 'rgba(142,220,0,0.35)',
          textTransform: 'uppercase',
        }}>
          Created by
        </span>
        <span style={{
          fontFamily: 'Orbitron, monospace',
          fontSize: '0.85rem',
          fontWeight: 700,
          letterSpacing: '0.2em',
          color: '#8EDC00',
          textShadow: '0 0 12px rgba(142,220,0,0.5)',
        }}>
          CK
        </span>
        <span style={{
          fontSize: '0.9rem',
        }}>
        </span>
      </div>

      {/* Copyright */}
      <p style={{
        fontFamily: 'Orbitron, monospace',
        fontSize: '0.5rem',
        letterSpacing: '0.25em',
        color: 'rgba(142,220,0,0.25)',
        textTransform: 'uppercase',
      }}>
        © 2026 CK — All Rights Reserved
      </p>

      {/* Ben 10 Disclaimer */}
      <p style={{
        fontFamily: 'Exo 2, sans-serif',
        fontSize: '0.65rem',
        color: 'rgba(185,194,201,0.25)',
        textAlign: 'center',
        maxWidth: '600px',
        lineHeight: 1.6,
        letterSpacing: '0.02em',
      }}>
        Ben 10 and all related characters are trademarks of Cartoon Network.
        This is a fan-made project.
      </p>

      {/* Bottom Omnitrix symbol */}
      <div style={{
        marginTop: '4px',
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        border: '1px solid rgba(142,220,0,0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          width: '100%',
          height: '10px',
          borderRadius: '50%',
          background: 'rgba(142,220,0,0.12)',
          border: '0.5px solid rgba(142,220,0,0.25)',
        }} />
      </div>
    </footer>
  )
}
