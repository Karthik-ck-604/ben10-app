import { useEffect, useRef, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const targetRef = useRef(0)
  const currentRef = useRef(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    function getScrollPct() {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      return docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
    }

    function animate() {
      const target = targetRef.current
      const current = currentRef.current
      const next = current + (target - current) * 0.04
      currentRef.current = next
      setProgress(next)
      rafRef.current = requestAnimationFrame(animate)
    }

    function handleScroll() {
      targetRef.current = getScrollPct()
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    rafRef.current = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // CK initials in binary repeating
  const binaryText = '01000011 01101011 11100010 10011010 10100001 · 01000011 01101011 11100010 10011010 10100001 · 01000011 01101011 11100010 10011010 10100001 · 01000011 01101011 11100010 10011010 10100001 · 01000011 01101011 11100010 10011010 10100001 · '

  return (
    <>
      <style>{`
        @keyframes binary-run {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes cursor-blink {
          0%, 49%  { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @keyframes edge-glow {
          0%, 100% { box-shadow: 2px 0 8px rgba(142,220,0,0.6), 2px 0 18px rgba(142,220,0,0.3); }
          50%       { box-shadow: 2px 0 14px rgba(183,255,101,1), 2px 0 30px rgba(142,220,0,0.6); }
        }
      `}</style>

      {/* Track */}
      <div style={{
        position: 'fixed',
        top: '64px',
        left: 0,
        right: 0,
        height: '20px',
        background: 'rgba(0,0,0,0.92)',
        borderBottom: '0.5px solid rgba(142,220,0,0.08)',
        zIndex: 49,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}>
        {/* Dim binary background — full width */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center',
          overflow: 'hidden',
        }}>
          <div style={{
            animation: 'binary-run 20s linear infinite',
            whiteSpace: 'nowrap',
            fontFamily: 'monospace',
            fontSize: '7px',
            color: 'rgba(142,220,0,0.08)',
            letterSpacing: '0.05em',
          }}>
            {binaryText.repeat(4)}
          </div>
        </div>

        {/* Fill — progress area */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, bottom: 0,
          width: `${progress}%`,
          overflow: 'hidden',
          background: 'linear-gradient(90deg, rgba(4,18,4,0.95), rgba(10,30,6,0.92))',
          borderRight: '2px solid #8EDC00',
          animation: 'edge-glow 1.2s ease-in-out infinite',
          transition: 'none',
        }}>
          {/* Bright binary in filled area */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center',
            overflow: 'hidden',
          }}>
            <div style={{
              animation: 'binary-run 20s linear infinite',
              whiteSpace: 'nowrap',
              fontFamily: 'monospace',
              fontSize: '7px',
              color: 'rgba(142,220,0,0.85)',
              letterSpacing: '0.05em',
              textShadow: '0 0 8px rgba(142,220,0,0.6)',
            }}>
              {binaryText.repeat(4)}
            </div>
          </div>

          {/* Blinking cursor at edge */}
          <div style={{
            position: 'absolute',
            right: 4, top: '50%',
            transform: 'translateY(-50%)',
            width: '2px', height: '12px',
            background: '#B7FF65',
            animation: 'cursor-blink 0.7s step-end infinite',
            boxShadow: '0 0 6px #B7FF65, 0 0 12px rgba(142,220,0,0.8)',
          }} />
        </div>
      </div>
    </>
  )
}
