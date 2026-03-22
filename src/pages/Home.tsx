import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEASONS } from '../data/constants'
import { useBreakpoint } from '../hooks/useBreakpoint'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const navigate = useNavigate()
  const cardsRef = useRef<HTMLDivElement>(null)
  const { isMobile, isTablet } = useBreakpoint()

  useEffect(() => {
    if (!cardsRef.current) return
    const cards = cardsRef.current.children
    gsap.fromTo(cards,
      { opacity: 0, y: 48 },
      { opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: cardsRef.current, start: 'top 78%', once: true }
      }
    )
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* HERO */}
      <section style={{
        position: 'relative', zIndex: 1,
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: '20px', textAlign: 'center',
        padding: isMobile ? '80px 20px 40px' : isTablet ? '80px 40px 40px' : '64px 80px 0'
      }}>
        <motion.img
          src="/aliens/main_page/website_logo.png"
          alt="Ben 10"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0 }}
          onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0' }}
          style={{ height: isMobile ? '70px' : isTablet ? '90px' : '110px', objectFit: 'contain', mixBlendMode: 'multiply',
            filter: 'drop-shadow(0 0 30px rgba(142,220,0,0.4))' }}
        />
        <motion.h1
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: isMobile ? 'clamp(2rem, 8vw, 3rem)' : isTablet ? 'clamp(2.5rem, 6vw, 4rem)' : 'clamp(2.8rem, 6vw, 6.5rem)', fontWeight: 900,
            color: '#F5F7FA', lineHeight: 1.05, letterSpacing: '0.05em',
            textShadow: '0 0 80px rgba(142,220,0,0.2)'
          }}>
          BEN 10<br />
          <span style={{ color: '#8EDC00', fontSize: '0.55em', letterSpacing: '0.3em', fontWeight: 600 }}>
            UNIVERSE
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ fontFamily: 'Exo 2, sans-serif', fontSize: isMobile ? '0.85rem' : isTablet ? '1rem' : '1.2rem', color: '#B9C2C9', maxWidth: '500px' }}>
          Choose your season. Transform your world.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          style={{ display: 'flex', gap: isMobile ? '12px' : '16px', flexWrap: 'wrap', justifyContent: 'center', flexDirection: isMobile ? 'column' : 'row', width: isMobile ? '100%' : 'auto' }}>
          <button
            onClick={() => { const el = document.getElementById('seasons'); el?.scrollIntoView({ behavior: 'smooth' }) }}
            style={{
              fontFamily: 'Orbitron, sans-serif', fontSize: '0.72rem', letterSpacing: '0.18em',
              padding: '14px 36px', border: '1px solid #8EDC00', color: '#8EDC00',
              background: 'transparent', cursor: 'pointer', borderRadius: '2px',
              transition: 'all 0.2s', textTransform: 'uppercase', width: isMobile ? '100%' : 'auto'
            }}
            onMouseEnter={(e) => { const el = e.currentTarget; el.style.background = 'rgba(142,220,0,0.1)'; el.style.color = '#B7FF65' }}
            onMouseLeave={(e) => { const el = e.currentTarget; el.style.background = 'transparent'; el.style.color = '#8EDC00' }}
          >
            Explore Seasons
          </button>
          <button style={{
            fontFamily: 'Orbitron, sans-serif', fontSize: '0.72rem', letterSpacing: '0.18em',
            padding: '14px 36px', border: '1px solid #8EDC00', color: '#05070A',
            background: '#8EDC00', cursor: 'pointer', borderRadius: '2px',
            transition: 'all 0.2s', textTransform: 'uppercase', fontWeight: 600, width: isMobile ? '100%' : 'auto'
          }}
            onClick={() => navigate('/aliens')}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#B7FF65' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#8EDC00' }}
          >
            VIEW ALL ALIENS
          </button>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}
          style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(142,220,0,0.4)" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </motion.div>
      </section>

      {/* SEASON CARDS */}
      <section id="seasons" style={{ padding: isMobile ? '60px 20px' : isTablet ? '80px 40px' : '96px 80px', position: 'relative', zIndex: 1, background: 'rgba(5,7,10,0.7)' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.72rem', letterSpacing: '0.45em', color: '#8EDC00', textTransform: 'uppercase', marginBottom: '8px' }}>
            Choose Your Era
          </p>
          <p style={{ fontFamily: 'Exo 2, sans-serif', color: '#B9C2C9', fontSize: '1rem' }}>
            Four seasons. One legend.
          </p>
        </div>

        <div ref={cardsRef} style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
          gap: '24px', maxWidth: '1280px', margin: '0 auto'
        }}>
          {SEASONS.map((season) => (
            <div key={season.id}
              onClick={() => navigate(`/season/${season.id}`)}
              style={{
                position: 'relative', height: isMobile ? '320px' : isTablet ? '380px' : '480px', borderRadius: '12px',
                overflow: 'hidden', cursor: 'pointer',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                border: '1px solid rgba(142,220,0,0.08)',
                willChange: 'transform'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.03)'
                e.currentTarget.style.boxShadow = '0 0 36px rgba(142,220,0,0.22)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Poster bg */}
              <img src={season.posterImage} alt={season.label}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
                onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0' }}
              />
              {/* Gradient */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,7,10,0.97) 0%, rgba(5,7,10,0.5) 45%, rgba(5,7,10,0.1) 100%)', zIndex: 1 }} />

              {/* Text content */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', zIndex: 3, background: 'linear-gradient(to top, rgba(5,7,10,0.99) 60%, transparent)' }}>
                <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: isMobile ? '0.65rem' : '0.75rem', letterSpacing: '0.35em', color: '#8EDC00', textTransform: 'uppercase', marginBottom: '4px' }}>
                  {season.label}
                </p>
                <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: '0.78rem', color: '#B9C2C9', marginBottom: '14px' }}>
                  {season.years}
                </p>
                <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem', color: '#8EDC00', letterSpacing: '0.1em' }}>
                  EXPLORE →
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          section { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </motion.div>
  )
}
