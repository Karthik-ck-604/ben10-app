import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useBreakpoint } from '../hooks/useBreakpoint'

const navLinks = [
  { label: 'Classic', path: '/season/classic', years: '2005 – 2008' },
  { label: 'Alien Force', path: '/season/alien-force', years: '2008 – 2010' },
  { label: 'Ultimate Alien', path: '/season/ultimate-alien', years: '2010 – 2012' },
  { label: 'Omniverse', path: '/season/omniverse', years: '2012 – 2014' },
]

function OmnitrixLogo() {
  const [hovered, setHovered] = useState(false)
  const size = 38
  const t = 'transform 1s cubic-bezier(0.4,0,0.2,1)'

  return (
    <Link to="/" style={{ textDecoration: 'none' }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: 'relative',
          width: size,
          height: size,
          aspectRatio: '1 / 1',
          cursor: 'pointer',
          background: 'transparent',
          overflow: 'visible',
        }}
      >
        {/* Glow ring */}
        <div style={{
          position: 'absolute', inset: -8,
          borderRadius: '50%',
          boxShadow: hovered
            ? '0 0 10px 3px rgba(142,220,0,0.6), 0 0 24px 8px rgba(142,220,0,0.2)'
            : '0 0 0 0 rgba(142,220,0,0)',
          transition: 'box-shadow 0.4s ease',
          pointerEvents: 'none',
        }} />

        {/* Layer 1 — Outer ring
            Full 360deg clockwise spin */}
        <img
          src="/aliens/main_page/website_logo.png"
          alt=""
          style={{
            position: 'absolute', top: 0, left: 0,
            width: size, height: size,
            aspectRatio: '1 / 1',
            objectFit: 'contain',
            WebkitMaskImage: 'radial-gradient(circle, transparent 0%, transparent 38%, black 40%, black 100%)',
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskImage: 'radial-gradient(circle, transparent 0%, transparent 38%, black 40%, black 100%)',
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
            transform: hovered ? 'rotate(360deg)' : 'rotate(0deg)',
            transition: t,
            transformOrigin: 'center center',
          }}
        />

        {/* Layer 2 — Green X center
            Full 360deg counter-clockwise spin */}
        <img
          src="/aliens/main_page/website_logo.png"
          alt="Home"
          style={{
            position: 'absolute', top: 0, left: 0,
            width: size, height: size,
            aspectRatio: '1 / 1',
            objectFit: 'contain',
            WebkitMaskImage: 'radial-gradient(circle, black 0%, black 40%, transparent 42%, transparent 100%)',
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskImage: 'radial-gradient(circle, black 0%, black 40%, transparent 42%, transparent 100%)',
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
            transform: hovered ? 'rotate(-360deg)' : 'rotate(0deg)',
            transition: t,
            transformOrigin: 'center center',
          }}
        />

        {/* HOME tooltip */}
        {hovered && (
          <div style={{
            position: 'absolute',
            top: 48, left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(5,7,10,0.95)',
            border: '0.5px solid rgba(142,220,0,0.3)',
            borderRadius: 4, padding: '3px 10px',
            fontFamily: 'Orbitron, monospace',
            fontSize: '0.45rem',
            letterSpacing: '0.25em',
            color: 'rgba(142,220,0,0.8)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            zIndex: 100,
          }}>
            HOME
          </div>
        )}
      </div>
    </Link>
  )
}

export default function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const { isMobile, isTablet, w } = useBreakpoint()

  const isMobileMenu = w < 1024

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: 'rgba(5,7,10,0.88)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(142,220,0,0.08)',
        padding: isMobile ? '0 20px' : isTablet ? '0 40px' : '0 80px', height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <OmnitrixLogo />

        {/* Desktop links */}
        {!isMobileMenu && (
          <div style={{ display: 'flex', gap: isTablet ? '20px' : '36px', alignItems: 'center' }}>
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} style={{
                fontFamily: 'Orbitron, sans-serif', fontSize: isTablet ? '0.6rem' : '0.7rem',
                fontWeight: 600, letterSpacing: '0.12em',
                color: location.pathname === link.path ? '#8EDC00' : '#B9C2C9',
                textDecoration: 'none', transition: 'color 0.2s',
                textTransform: 'uppercase'
              }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#B7FF65')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color =
                  location.pathname === link.path ? '#8EDC00' : '#B9C2C9')}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {/* Mobile hamburger button */}
        {isMobileMenu && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              width: '40px', height: '40px', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              color: '#8EDC00', padding: 0, margin: 0,
              position: 'absolute', right: isMobile ? '20px' : isTablet ? '40px' : '80px'
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>
              }
            </svg>
          </button>
        )}
      </nav>

        {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && isMobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              position: 'fixed', inset: 0, zIndex: 49,
              background: 'rgba(5,7,10,0.97)',
              backdropFilter: 'blur(20px)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              padding: '80px 24px 40px'
            }}
          >
            <p style={{
              fontFamily: 'Orbitron, sans-serif', 
              fontSize: '0.55rem',
              letterSpacing: '0.35em', 
              color: 'rgba(142,220,0,0.4)',
              textTransform: 'uppercase', 
              marginBottom: '32px', 
              textAlign: 'center',
              width: '100%'
            }}>
              SELECT YOUR SEASON
            </p>
  
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              width: '100%', 
              maxWidth: '100%',
              padding: '0 16px',
              alignItems: 'center'
            }}>
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link key={link.path} to={link.path}
                    onClick={() => {
                      setMenuOpen(false);
                      window.scrollTo(0, 0);
                    }}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center',
                      padding: '16px 0', cursor: 'pointer', textDecoration: 'none',
                      borderBottom: '1px solid rgba(142,220,0,0.1)',
                      width: '100%',
                      textAlign: 'center',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                    onMouseEnter={(e) => {
                      const target = e.currentTarget;
                      const title = target.querySelector('.menu-title') as HTMLElement;
                      if (title) {
                        title.style.color = '#8EDC00';
                        title.style.textShadow = '0 0 16px rgba(142,220,0,0.5)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      const target = e.currentTarget;
                      const title = target.querySelector('.menu-title') as HTMLElement;
                      if (title) {
                        title.style.color = isActive ? '#8EDC00' : '#B9C2C9';
                        title.style.textShadow = 'none';
                      }
                    }}
                  >
                    <span 
                      className="menu-title"
                      style={{
                        fontFamily: 'Orbitron, sans-serif',
                        fontSize: 'clamp(1.5rem, 8vw, 2.5rem)',
                        color: isActive ? '#8EDC00' : '#B9C2C9',
                        letterSpacing: '0.1em', textTransform: 'uppercase',
                        fontWeight: 700, transition: 'all 0.2s',
                        textAlign: 'center'
                      }}
                    >
                      {link.label}
                    </span>
                    <p style={{
                      fontFamily: 'Exo 2, sans-serif', fontSize: '0.8rem',
                      color: '#B9C2C9', marginTop: '6px',
                      textAlign: 'center'
                    }}>
                      {link.years}
                    </p>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
