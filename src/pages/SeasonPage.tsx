import { useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import VideoHero from '../components/VideoHero'
import AlienCard from '../components/AlienCard'
import { SEASONS } from '../data/constants'
import { classicAliens } from '../data/seasons/classic'
import { alienForceAliens } from '../data/seasons/alien-force'
import { ultimateAlienAliens } from '../data/seasons/ultimate-alien'
import { omniverseAliens } from '../data/seasons/omniverse'
import type { AlienData } from '../data/types'
import { useBreakpoint } from '../hooks/useBreakpoint'

gsap.registerPlugin(ScrollTrigger)

const seasonAliens: Record<string, AlienData[]> = {
  'classic': classicAliens,
  'alien-force': alienForceAliens,
  'ultimate-alien': ultimateAlienAliens,
  'omniverse': omniverseAliens,
}

export default function SeasonPage() {
  const { seasonId } = useParams<{ seasonId: string }>()
  const navigate = useNavigate()
  const archiveRef = useRef<HTMLDivElement>(null)
  const { isMobile, isTablet } = useBreakpoint()

  const config = SEASONS.find(s => s.id === seasonId)
  const aliens = seasonId ? seasonAliens[seasonId] || [] : []

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [seasonId])

  useEffect(() => {
    if (!archiveRef.current) return
    const cards = archiveRef.current.children
    gsap.fromTo(cards,
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: archiveRef.current, start: 'top 80%', once: true }
      }
    )
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [seasonId])

  if (!config) {
    navigate('/')
    return null
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>

      {/* SECTION 1 — VIDEO HERO */}
      <VideoHero key={config.videoSrc} videoSrc={config.videoSrc} title={config.heroTitle} subtitle={config.heroSubtitle} />

      {/* SECTION 2 — BEN PROFILE */}
      <section style={{ padding: isMobile ? '60px 20px' : isTablet ? '80px 40px' : '96px 80px', position: 'relative', zIndex: 1, background: 'rgba(8,17,10,0.72)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '42% 58%', gap: isMobile || isTablet ? '32px' : '64px', alignItems: 'center' }}>
          {/* Ben image */}
          <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: 'easeOut' }}>
            <img src={config.benImage} alt={config.benTitle}
              style={{ width: '100%', maxHeight: isMobile ? '280px' : isTablet ? '360px' : '520px', objectFit: 'contain', objectPosition: 'bottom',
                filter: 'drop-shadow(0 0 28px rgba(142,220,0,0.2))' }}
              onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0' }}
            />
          </motion.div>

          {/* Content */}
          <motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            style={{ padding: isMobile ? '24px 20px' : '0' }}>
            <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem', letterSpacing: '0.4em', color: '#8EDC00', marginBottom: '10px', textTransform: 'uppercase' }}>The Hero</p>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: isMobile ? '1.3rem' : 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 700, color: '#F5F7FA', marginBottom: '36px', lineHeight: 1.2 }}>
              {config.benTitle}
            </h2>

            {[
              { label: 'ORIGIN', text: config.benOrigin },
              { label: 'EVOLUTION', text: config.benEvolution },
              { label: 'PERSONALITY', text: config.benPersonality },
              { label: 'VILLAINS DEFEATED', text: config.benVillains },
            ].map(({ label, text }) => (
              <div key={label} style={{ borderLeft: '2px solid #8EDC00', paddingLeft: '20px', marginBottom: '24px' }}>
                <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.6rem', letterSpacing: '0.3em', color: '#8EDC00', marginBottom: '6px', textTransform: 'uppercase' }}>{label}</p>
                <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: '0.88rem', color: '#B9C2C9', lineHeight: 1.75 }}>{text}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — OMNITRIX / WATCH */}
      <section style={{ padding: isMobile ? '60px 20px' : isTablet ? '80px 40px' : '96px 80px', position: 'relative', zIndex: 1, background: 'rgba(5,7,10,0.75)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '55% 45%', gap: isMobile ? '24px' : '64px', alignItems: 'center' }}>
          {/* Content left */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            style={{ width: '100%', order: 0 }}>
            <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem', letterSpacing: '0.4em', color: '#8EDC00', marginBottom: '10px', textTransform: 'uppercase' }}>The Omnitrix</p>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 700, color: '#F5F7FA', marginBottom: '16px' }}>
              {config.watchName}
            </h2>
            <div style={{ display: 'inline-block', background: 'rgba(142,220,0,0.08)', border: '1px solid rgba(142,220,0,0.25)', color: '#8EDC00', fontFamily: 'Orbitron, sans-serif', fontSize: '0.7rem', letterSpacing: '0.1em', padding: '6px 18px', borderRadius: '20px', marginBottom: '32px' }}>
              {config.alienCount} ALIENS ACCESSIBLE
            </div>

            {[
              { label: 'HISTORY', text: `The ${config.watchName} represents the pinnacle of Galvan technology. Designed to allow any species to access alien DNA for transformation.` },
              { label: 'MECHANISM', text: 'Slap the dial to transform. Hold for 10 seconds to revert. The watch automatically times out after extended use to prevent DNA lock.' },
              { label: 'EVOLUTION', text: `In the ${config.label} era, the watch${seasonId === 'classic' ? ' first bonds to Ben, unlocking 10 base alien forms' : seasonId === 'alien-force' ? ' is replaced with a more powerful version featuring a new alien roster' : seasonId === 'ultimate-alien' ? ' evolves into the Ultimatrix, capable of pushing aliens to their evolutionary peak' : ' is rebuilt from scratch with over 60 accessible alien forms'}.` },
            ].map(({ label, text }) => (
              <div key={label} style={{ borderLeft: '2px solid #8EDC00', paddingLeft: '20px', marginBottom: '22px' }}>
                <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.6rem', letterSpacing: '0.3em', color: '#8EDC00', marginBottom: '6px' }}>{label}</p>
                <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: '0.88rem', color: '#B9C2C9', lineHeight: 1.7 }}>{text}</p>
              </div>
            ))}
          </motion.div>

          {/* Watch image right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }}
            style={{ display: 'flex', justifyContent: 'center', perspective: '1000px', width: '100%', order: isMobile || isTablet ? -1 : 0 }}
          >
            <motion.img
              src={config.watchImage}
              alt={config.watchName}
              whileHover={{ rotateY: 15, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0' }}
              animate={{ y: [0, -12, 0] }}
              style={{
                maxWidth: isMobile ? '180px' : isTablet ? '280px' : '340px', width: '100%', objectFit: 'contain', margin: '0 auto',
                filter: 'drop-shadow(0 0 40px rgba(142,220,0,0.35))',
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 — ALIEN ARCHIVE */}
      <section style={{ padding: isMobile ? '60px 20px' : isTablet ? '80px 40px' : '96px 80px', position: 'relative', zIndex: 1, background: 'rgba(5,7,10,0.75)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.72rem', letterSpacing: '0.45em', color: '#8EDC00', textTransform: 'uppercase', marginBottom: '8px' }}>
              Alien Archive
            </p>
            <p style={{ fontFamily: 'Exo 2, sans-serif', color: '#B9C2C9', fontSize: '1rem' }}>
              {aliens.length} Transformations Available
            </p>
          </div>

          <div ref={archiveRef} style={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : isTablet ? 'repeat(3, 1fr)' : 'repeat(auto-fill, minmax(260px, 1fr))', 
            gap: isMobile ? '10px' : isTablet ? '16px' : '24px',
            gridAutoRows: '1fr',
            alignItems: 'stretch'
          }}>
            {aliens.map((alien) => (
              <AlienCard key={alien.name} alien={alien} />
            ))}
          </div>
        </div>
      </section>

      <style>{``}</style>
    </motion.div>
  )
}
