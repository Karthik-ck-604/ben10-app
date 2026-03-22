import { useState, useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'
import AlienCard from '../components/AlienCard'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { classicAliens } from '../data/seasons/classic'
import { alienForceAliens } from '../data/seasons/alien-force'
import { ultimateAlienAliens } from '../data/seasons/ultimate-alien'
import { omniverseAliens } from '../data/seasons/omniverse'


import type { AlienData } from '../data/types'

interface MergedAlien extends AlienData {
  seasonBadges?: string[]
}

const ULTIMATE_PREFIXED = [
  'ultimate_big_chill', 'ultimate_cannonbolt',
  'ultimate_echo_echo', 'ultimate_humungousaur',
  'ultimate_spidermonkey', 'ultimate_swampfire',
  'ultimate_way_big', 'ultimate_wildmutt'
]

// Names of 8 shared aliens
const SHARED_ALIENS = [
  'big chill', 'swampfire', 'humungousaur',
  'spidermonkey', 'echo echo', 'wildmutt',
  'cannonbolt', 'way big'
]

// Step 1: Get clean ultimate alien list
// (remove ultimate_ prefixed image entries)
const cleanUltimateAliens = ultimateAlienAliens.filter(a =>
  !ULTIMATE_PREFIXED.some(u => 
    a.image.toLowerCase().includes(u)
  )
)

// Step 2: Get the ultimate alien version of the 8 shared aliens
// These have hasUltimate: true and ultimateForm data
const ultimateVersions = cleanUltimateAliens.filter(a =>
  SHARED_ALIENS.includes(a.name.toLowerCase())
)

// Step 3: Build base lists WITHOUT the 8 shared aliens
const classicWithoutShared = classicAliens.filter(a =>
  !SHARED_ALIENS.includes(a.name.toLowerCase())
)
const afWithoutShared = alienForceAliens.filter(a =>
  !SHARED_ALIENS.includes(a.name.toLowerCase())
)
const uniqueUltimate = cleanUltimateAliens.filter(a =>
  !SHARED_ALIENS.includes(a.name.toLowerCase())
)

// Step 4: For the 8 shared aliens, use ultimate version
// but add seasonBadges with BOTH seasons
const mergedShared = ultimateVersions.map(a => {
  const nameLower = a.name.toLowerCase()
  const isClassicShared = ['wildmutt','cannonbolt','way big']
    .includes(nameLower)
  return {
    ...a,
    seasonBadges: isClassicShared 
      ? ['classic', 'ultimate-alien']
      : ['alien-force', 'ultimate-alien']
  }
})

// Step 5: Combine — total = 61 unique cards
const allAliens = [
  ...classicWithoutShared,
  ...afWithoutShared,
  ...mergedShared,
  ...uniqueUltimate,
  ...omniverseAliens,
].sort((a, b) => a.name.localeCompare(b.name))

type FilterType = 'ALL' | 'CLASSIC' | 'ALIEN FORCE' | 'ULTIMATE ALIEN' | 'OMNIVERSE'
const FILTERS: FilterType[] = ['ALL', 'CLASSIC', 'ALIEN FORCE', 'ULTIMATE ALIEN', 'OMNIVERSE']

export default function AllAliens() {
  const [filter, setFilter] = useState<FilterType>('ALL')
  const { isMobile, isTablet } = useBreakpoint()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const filteredAliens = useMemo(() => {
    if (filter === 'ALL') return allAliens
    const map: Record<string, string> = {
      'CLASSIC': 'classic',
      'ALIEN FORCE': 'alien-force',
      'ULTIMATE ALIEN': 'ultimate-alien',
      'OMNIVERSE': 'omniverse'
    }
    const targetSeason = map[filter]
    return allAliens.filter((a: MergedAlien) => {
      const badges = a.seasonBadges || [a.season]
      return badges.includes(targetSeason)
    })
  }, [filter])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
      style={{ position: 'relative', zIndex: 1, minHeight: '100vh', background: 'transparent' }}
    >
      {/* HEADER SECTION */}
      <div style={{ paddingTop: '100px', paddingBottom: '48px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#F5F7FA', margin: '0 0 12px 0' }}>
          ALL ALIENS
        </h1>
        <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: '1.1rem', color: '#B9C2C9', margin: 0 }}>
          61 Unique Aliens · 8 Ultimate Transformations · 4 Seasons
        </p>

        {/* FILTER BAR */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '32px', padding: '0 20px' }}>
          {FILTERS.map(f => {
            const isActive = filter === f
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  background: isActive ? '#8EDC00' : 'transparent',
                  color: isActive ? '#05070A' : '#B9C2C9',
                  border: isActive ? 'none' : '1px solid rgba(142,220,0,0.3)',
                  fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem', letterSpacing: '0.15em',
                  padding: '8px 18px', borderRadius: '2px', cursor: 'pointer', outline: 'none',
                  transition: 'all 0.2s'
                }}
              >
                {f}
              </button>
            )
          })}
        </div>

        {/* ALIEN COUNT */}
        <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: '0.85rem', color: '#B9C2C9', marginTop: '24px' }}>
          {filter === 'ALL' 
            ? 'Showing 61 Aliens + 8 Ultimate Forms' 
            : `Showing ${filteredAliens.length} Alien${filteredAliens.length !== 1 ? 's' : ''}`}
        </p>
      </div>

      {/* ALIEN GRID */}
      <div style={{
        padding: isMobile ? '0 20px 60px' : isTablet ? '0 40px 80px' : '0 80px 96px',
        maxWidth: '1280px', margin: '0 auto',
        display: 'grid', gap: isMobile ? '10px' : isTablet ? '16px' : '24px',
        gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : isTablet ? 'repeat(3, 1fr)' : 'repeat(auto-fill, minmax(260px, 1fr))',
        gridAutoRows: '1fr',
        alignItems: 'stretch',
      }}>
        {filteredAliens.map((alien: MergedAlien, i) => (
          <motion.div key={`${alien.name}-${alien.season}`}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 > 1.5 ? 0 : i * 0.05 }}
          >
            <AlienCard 
              alien={alien} 
              seasonBadges={alien.seasonBadges}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
