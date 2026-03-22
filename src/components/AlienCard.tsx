import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { AlienData } from '../data/types'
import { useBreakpoint } from '../hooks/useBreakpoint'

const STAT_COLORS: Record<string, string> = {
  ATK: '#E24B4A', STR: '#EF9F27', SPD: '#1D9E75', INT: '#378ADD'
}

interface AlienCardProps {
  alien: AlienData & { seasonBadges?: string[] }
  seasonBadges?: string[]
}

const BADGE_CONFIG: Record<string, { bg: string; color: string; border: string; label: string }> = {
  'classic': { bg: 'rgba(142,220,0,0.15)', color: 'rgba(142,220,0,0.9)', border: 'rgba(142,220,0,0.3)', label: 'CLASSIC' },
  'alien-force': { bg: 'rgba(0,191,255,0.12)', color: 'rgba(0,191,255,0.9)', border: 'rgba(0,191,255,0.3)', label: 'ALIEN FORCE' },
  'ultimate-alien': { bg: 'rgba(239,159,39,0.12)', color: 'rgba(239,159,39,0.9)', border: 'rgba(239,159,39,0.3)', label: 'ULTIMATE ALIEN' },
  'omniverse': { bg: 'rgba(127,119,221,0.12)', color: 'rgba(127,119,221,0.9)', border: 'rgba(127,119,221,0.3)', label: 'OMNIVERSE' },
}

export default function AlienCard(props: AlienCardProps) {
  const { alien } = props
  const [form, setForm] = useState<'base' | 'ultimate'>('base')
  const { isMobile, isTablet } = useBreakpoint()

  const isUltimate = form === 'ultimate'
  const currentImage = isUltimate && alien.ultimateImage ? alien.ultimateImage : alien.image
  const currentName = isUltimate ? `Ultimate ${alien.name}` : alien.name

  const ultimateContent = alien.ultimateForm

  const activeContent = (form === 'ultimate' && ultimateContent)
    ? {
        cinematicDesc: ultimateContent.cinematicDesc,
        description:   ultimateContent.description,
        powers:        ultimateContent.powers,
        weakness:      ultimateContent.weakness,
        dialogue:      ultimateContent.dialogue,
        attackPower:   ultimateContent.attackPower,
        strength:      ultimateContent.strength,
        speed:         ultimateContent.speed,
        intelligence:  ultimateContent.intelligence,
      }
    : {
        cinematicDesc: alien.cinematicDesc,
        description:   alien.description,
        powers:        alien.powers,
        weakness:      alien.weakness,
        dialogue:      alien.dialogue,
        attackPower:   alien.attackPower,
        strength:      alien.strength,
        speed:         alien.speed,
        intelligence:  alien.intelligence,
      }

  const stats = [
    { label: 'ATK', value: activeContent.attackPower },
    { label: 'STR', value: activeContent.strength },
    { label: 'SPD', value: activeContent.speed },
    { label: 'INT', value: activeContent.intelligence },
  ]

  const badges = props.seasonBadges || alien.seasonBadges || [alien.season]

  return (
    <motion.div
      whileHover={{ scale: 1.03, borderColor: 'rgba(142,220,0,0.35)' }}
      transition={{ duration: 0.2 }}
      style={{
        background: 'rgba(8,17,10,0.88)', borderRadius: isMobile ? '12px' : '16px',
        border: '1px solid rgba(142,220,0,0.12)', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
        transition: 'box-shadow 0.2s',
        willChange: 'transform',
        position: 'relative',
        height: '100%',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 28px rgba(142,220,0,0.12), 0 4px 24px rgba(0,0,0,0.4)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)')}
    >
      {/* Ultimate toggle */}
      {alien.hasUltimate && (
        <div style={{ display: 'flex', borderBottom: '1px solid rgba(142,220,0,0.1)' }}>
          {(['base', 'ultimate'] as const).map((f) => (
            <button key={f} onClick={() => setForm(f)}
              style={{
                flex: 1, padding: '9px 0', border: 'none', cursor: 'pointer',
                fontFamily: 'Orbitron, sans-serif', fontSize: '0.6rem',
                letterSpacing: '0.2em', textTransform: 'uppercase',
                background: form === f ? 'rgba(142,220,0,0.12)' : 'transparent',
                color: form === f ? '#8EDC00' : '#B9C2C9',
                borderBottom: form === f ? '2px solid #8EDC00' : '2px solid transparent',
                transition: 'all 0.2s'
              }}>
              {f}
            </button>
          ))}
        </div>
      )}

      {/* Image */}
      <div style={{ height: isMobile ? '180px' : isTablet ? '190px' : '220px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: isMobile ? '12px 12px 0' : '16px 16px 0', overflow: 'hidden', background: 'transparent' }}>
        <AnimatePresence mode="wait">
          <motion.img key={currentImage}
            src={currentImage}
            alt={currentName}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.3 }}
            loading="lazy"
            onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0' }}
            style={{ maxHeight: '100%', maxWidth: '100%', width: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 0 12px rgba(142,220,0,0.2))' }}
          />
        </AnimatePresence>
      </div>

      {/* Content */}
      <div style={{ padding: isMobile ? '10px' : '14px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: isMobile ? '6px' : '8px' }}>
        {/* Season Badges */}
        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '10px', marginBottom: '4px' }}>
          {badges.map((s: string) => {
            const bc = BADGE_CONFIG[s]
            if (!bc) return null
            return (
              <span key={s} style={{
                fontFamily: 'Orbitron, sans-serif', fontSize: '0.48rem',
                padding: '1px 6px',
                letterSpacing: '0.08em',
                borderRadius: '8px',
                background: bc.bg,
                color: bc.color,
                border: `0.5px solid ${bc.border}`,
              }}>
                {bc.label}
              </span>
            )
          })}
        </div>

        <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.6rem', letterSpacing: '0.18em', color: 'rgba(142,220,0,0.65)', textTransform: 'uppercase' }}>
          {activeContent.cinematicDesc}
        </p>
        <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: isMobile ? '0.85rem' : isTablet ? '0.95rem' : '1rem', fontWeight: 700, color: '#F5F7FA', lineHeight: 1.2 }}>
          {currentName}
        </h3>
        <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: isMobile ? '0.7rem' : '0.78rem', color: '#8EDC00' }}>
          {alien.species} · {alien.homePlanet}
        </p>
        <p style={{
          fontFamily: 'Exo 2, sans-serif', fontSize: isMobile ? '0.7rem' : '0.76rem', color: '#B9C2C9',
          lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box',
          WebkitLineClamp: 3, WebkitBoxOrient: 'vertical'
        }}>{activeContent.description}</p>

        {/* Powers */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '8px' }}>
          {activeContent.powers.slice(0, 3).map((p) => (
            <span key={p} style={{
              fontFamily: 'Exo 2, sans-serif', fontSize: '0.68rem',
              background: 'rgba(142,220,0,0.07)', border: '0.5px solid rgba(142,220,0,0.22)',
              color: '#8EDC00', padding: '2px 9px', borderRadius: '20px'
            }}>{p}</span>
          ))}
          {activeContent.powers.length > 3 && (
            <span style={{
              fontFamily: 'Exo 2, sans-serif', fontSize: '0.68rem',
              background: 'rgba(142,220,0,0.07)', border: '0.5px solid rgba(142,220,0,0.22)',
              color: '#8EDC00', padding: '2px 9px', borderRadius: '20px'
            }}>+{activeContent.powers.length - 3} more</span>
          )}
        </div>

        {/* Dialogue */}
        <div style={{ position: 'relative', marginTop: '8px', borderLeft: '2px solid rgba(142,220,0,0.25)', paddingLeft: '10px' }}>
          <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: '0.75rem', fontStyle: 'italic', color: 'rgba(245,247,250,0.55)' }}>
            "{activeContent.dialogue}"
          </p>
        </div>

        {/* Weakness */}
        <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: '0.72rem', color: '#B9C2C9' }}>
          <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.55rem', color: 'rgba(226,75,74,0.8)', letterSpacing: '0.2em', marginRight: '6px' }}>
            WEAKNESS
          </span>
          {activeContent.weakness}
        </p>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(142,220,0,0.08)', margin: '4px 0' }} />

        {/* Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: 'auto' }}>
          {stats.map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: isMobile ? '0.5rem' : '0.55rem', letterSpacing: '0.1em', color: '#B9C2C9', width: '24px', flexShrink: 0 }}>{label}</span>
              <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.07)', borderRadius: '2px', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value * 10}%` }}
                  transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                  style={{ height: '100%', background: STAT_COLORS[label], borderRadius: '2px' }}
                />
              </div>
              <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: isMobile ? '0.5rem' : '0.55rem', color: '#F5F7FA', width: '14px', textAlign: 'right', flexShrink: 0 }}>{value}</span>
            </div>
          ))}
        </div>

        {!isMobile && (
          <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: '0.68rem', color: 'rgba(185,194,201,0.4)', marginTop: '4px' }}>
            First: {alien.firstAppearance}
          </p>
        )}
      </div>
    </motion.div>
  )
}
