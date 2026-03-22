import { motion } from 'framer-motion'
import { useVideoPlayback } from '../hooks/useVideoPlayback'
import { useBreakpoint } from '../hooks/useBreakpoint'

interface Props { videoSrc: string; title: string; subtitle: string }

const SpeakerOn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8EDC00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
  </svg>
)

const SpeakerOff = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8EDC00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
  </svg>
)

export default function VideoHero({ videoSrc, title, subtitle }: Props) {
  const { videoRef, isMuted, toggleMute } = useVideoPlayback()
  const { isMobile, isTablet } = useBreakpoint()

  return (
    <section style={{ position: 'relative', width: '100%', height: isMobile ? '60vh' : isTablet ? '75vh' : '100vh', overflow: 'hidden', zIndex: 1 }}>
      <video ref={videoRef} autoPlay muted loop playsInline preload="auto"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}>
        <source src={videoSrc} type="video/mp4" />
        <source src={videoSrc.replace('.mp4', '.webm')} type="video/webm" />
      </video>

      {/* Cinematic gradient overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,7,10,0.97) 0%, rgba(5,7,10,0.45) 40%, rgba(5,7,10,0.15) 70%, rgba(5,7,10,0.4) 100%)' }} />

      {/* Hero text */}
      <div style={{ position: 'absolute', bottom: isMobile ? '20%' : '28%', left: isMobile ? '20px' : isTablet ? '40px' : '80px', right: isMobile ? '20px' : isTablet ? '40px' : '80px', zIndex: 2 }}>
        <motion.h1
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: isMobile ? 'clamp(1.6rem, 6vw, 2.5rem)' : 'clamp(2.2rem, 5vw, 5rem)', fontWeight: 800,
            color: '#F5F7FA', lineHeight: 1.1, marginBottom: '14px',
            textShadow: '0 0 60px rgba(142,220,0,0.25)'
          }}>{title}</motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
          style={{ fontFamily: 'Exo 2, sans-serif', fontSize: isMobile ? '0.85rem' : '1.05rem', color: '#B9C2C9', maxWidth: '560px' }}
        >{subtitle}</motion.p>
      </div>

      {/* Mute toggle */}
      <button onClick={toggleMute} style={{
        position: 'absolute', bottom: isMobile ? '16px' : isTablet ? '24px' : '32px', right: isMobile ? '16px' : isTablet ? '40px' : '80px', zIndex: 10,
        width: isMobile ? '42px' : isTablet ? '44px' : '46px', height: isMobile ? '42px' : isTablet ? '44px' : '46px', borderRadius: '50%',
        background: 'rgba(5,7,10,0.7)', border: '1px solid rgba(142,220,0,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', transition: 'all 0.2s', outline: 'none'
      }}
        onMouseEnter={(e) => { const el = e.currentTarget; el.style.borderColor = 'rgba(142,220,0,0.8)'; el.style.background = 'rgba(142,220,0,0.12)' }}
        onMouseLeave={(e) => { const el = e.currentTarget; el.style.borderColor = 'rgba(142,220,0,0.3)'; el.style.background = 'rgba(5,7,10,0.7)' }}
      >
        {isMuted ? <SpeakerOff /> : <SpeakerOn />}
      </button>

      {/* Scroll indicator */}
      {!isMobile && (
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(142,220,0,0.45)" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </motion.div>
      )}
    </section>
  )
}
