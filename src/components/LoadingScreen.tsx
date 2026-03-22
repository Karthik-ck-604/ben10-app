// src/components/LoadingScreen.tsx
// DNA Helix — perfectly centered, tall, all devices
 
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLoadingStore } from '../hooks/useLoadingStore'
 
function DNACanvas({ w, h }: { w: number; h: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef    = useRef<number>(0)
 
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    canvas.width  = w * dpr
    canvas.height = h * dpr
    const ctx = canvas.getContext('2d')!
    ctx.scale(dpr, dpr)
 
    // Center of THIS canvas
    const cx   = w / 2
    const DOTS = 34
    const AMP  = w * 0.22
    let angle  = 0
 
    function draw() {
      ctx.clearRect(0, 0, w, h)
 
      const s1: { x: number; y: number; depth: number }[] = []
      const s2: { x: number; y: number; depth: number }[] = []
 
      for (let i = 0; i < DOTS; i++) {
        const t      = i / (DOTS - 1)
        const y      = t * h
        const phase1 = angle + t * Math.PI * 5
        const phase2 = phase1 + Math.PI
        const d1     = (Math.sin(phase1) + 1) / 2
        const d2     = (Math.sin(phase2) + 1) / 2
        s1.push({ x: cx + Math.cos(phase1) * AMP, y, depth: d1 })
        s2.push({ x: cx + Math.cos(phase2) * AMP, y, depth: d2 })
      }
 
      // Connector lines
      for (let i = 0; i < DOTS; i++) {
        if (i % 3 !== 0) continue
        const avg = (s1[i].depth + s2[i].depth) / 2
        ctx.beginPath()
        ctx.moveTo(s1[i].x, s1[i].y)
        ctx.lineTo(s2[i].x, s2[i].y)
        ctx.strokeStyle = `rgba(142,220,0,${0.06 + avg * 0.1})`
        ctx.lineWidth   = 0.8
        ctx.stroke()
      }
 
      // Sort back to front
      const all = [
        ...s1.map(d => ({ ...d, c: 'g' as const })),
        ...s2.map(d => ({ ...d, c: 'b' as const })),
      ].sort((a, b) => a.depth - b.depth)
 
      all.forEach(({ x, y, depth, c }) => {
        const size  = 3 + depth * 8
        const alpha = 0.25 + depth * 0.75
 
        if (c === 'g') {
          const r = Math.round(142 + depth * 41)
          const g = Math.round(220 + depth * 35)
          const grd = ctx.createRadialGradient(x, y, 0, x, y, size * 3)
          grd.addColorStop(0, `rgba(${r},${g},0,${alpha * 0.5})`)
          grd.addColorStop(1, `rgba(${r},${g},0,0)`)
          ctx.beginPath(); ctx.arc(x, y, size * 3, 0, Math.PI * 2)
          ctx.fillStyle = grd; ctx.fill()
          ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${r},${g},0,${alpha})`; ctx.fill()
        } else {
          const r = Math.round(depth * 100)
          const g = Math.round(136 + depth * 84)
          const b = Math.round(204 + depth * 51)
          const grd = ctx.createRadialGradient(x, y, 0, x, y, size * 3)
          grd.addColorStop(0, `rgba(${r},${g},${b},${alpha * 0.5})`)
          grd.addColorStop(1, `rgba(${r},${g},${b},0)`)
          ctx.beginPath(); ctx.arc(x, y, size * 3, 0, Math.PI * 2)
          ctx.fillStyle = grd; ctx.fill()
          ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`; ctx.fill()
        }
      })
 
      // Scatter particles
      for (let i = 0; i < DOTS * 2; i++) {
        const t     = i / (DOTS * 2 - 1)
        const y     = t * h
        const ph    = angle * 0.6 + t * Math.PI * 8
        const x     = cx + Math.cos(ph) * AMP * 0.4 + Math.sin(t * 20) * AMP * 0.25
        const depth = (Math.sin(ph + i * 0.3) + 1) / 2
        ctx.beginPath(); ctx.arc(x, y, 0.8 + depth * 1.6, 0, Math.PI * 2)
        ctx.fillStyle = i % 3 !== 0
          ? `rgba(142,220,0,${0.07 + depth * 0.15})`
          : `rgba(0,191,255,${0.07 + depth * 0.15})`
        ctx.fill()
      }
 
      angle += 0.026
      rafRef.current = requestAnimationFrame(draw)
    }
 
    draw()
    return () => cancelAnimationFrame(rafRef.current)
  }, [w, h])
 
  return (
    <canvas
      ref={canvasRef}
      style={{ width: w, height: h, display: 'block' }}
    />
  )
}
 
const STATUSES = [
  'Scanning DNA...',
  'Analyzing Sequences...',
  'Omnitrix Ready',
  "It's Hero Time!",
]
 
export default function LoadingScreen() {
  const setLoaded                  = useLoadingStore((s) => s.setLoaded)
  const [statusIdx, setStatusIdx]  = useState(0)
  const [progress,  setProgress]   = useState(0)
  const [dims, setDims]            = useState({ w: 200, h: 500 })
 
  // Calculate canvas size from window — simple and reliable
  useEffect(() => {
    function calc() {
      const sw = window.innerWidth
      const sh = window.innerHeight
      // Canvas width: fixed 200px on mobile, 220px tablet, 240px desktop
      const w = sw < 768 ? 200 : sw < 1280 ? 220 : 240
      // Canvas height: screen height minus space for label (10%) and bottom bar (14%)
      const h = Math.round(sh * 0.76)
      setDims({ w, h })
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])
 
  useEffect(() => {
    const fallback = setTimeout(setLoaded, 5000)
    const prog     = setInterval(() => setProgress(p => Math.min(100, p + 1.65)), 40)
    const t1 = setTimeout(() => setStatusIdx(1), 700)
    const t2 = setTimeout(() => setStatusIdx(2), 1600)
    const t3 = setTimeout(() => setStatusIdx(3), 2100)
    const done = setTimeout(setLoaded, 2600)
    return () => {
      clearTimeout(fallback); clearTimeout(t1)
      clearTimeout(t2); clearTimeout(t3)
      clearTimeout(done); clearInterval(prog)
    }
  }, [setLoaded])
 
  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000000',
        zIndex: 100,
        overflow: 'hidden',
        // Use CSS grid to stack: label → helix → status → progress
        display: 'grid',
        gridTemplateRows: '1fr auto auto auto 1fr',
        gridTemplateColumns: '1fr',
        alignItems: 'center',
        justifyItems: 'center',     // ← centers everything horizontally
      }}
    >
      {/* Radial bg glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 50% 70% at 50% 50%, rgba(4,16,4,0.95) 0%, rgba(0,0,0,1) 70%)',
      }} />
 
      {/* Corner brackets */}
      {([
        { top: '2%',    left: '3%',  bt: true,  bl: true  },
        { top: '2%',    right: '3%', bt: true,  br: true  },
        { bottom: '2%', left: '3%',  bb: true,  bl: true  },
        { bottom: '2%', right: '3%', bb: true,  br: true  },
      ] as any[]).map((c, i) => (
        <motion.div key={i}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: i * 0.06 }}
          style={{
            position: 'absolute',
            width: 22, height: 22,
            top: c.top, right: c.right,
            bottom: c.bottom, left: c.left,
            borderTop:    c.bt ? '1.5px solid rgba(142,220,0,0.2)' : 'none',
            borderBottom: c.bb ? '1.5px solid rgba(142,220,0,0.2)' : 'none',
            borderLeft:   c.bl ? '1.5px solid rgba(142,220,0,0.2)' : 'none',
            borderRight:  c.br ? '1.5px solid rgba(142,220,0,0.2)' : 'none',
          }}
        />
      ))}
 
      {/* Row 1 — spacer (pushes label down slightly) */}
      <div />
 
      {/* Row 2 — TOP LABEL */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'relative', zIndex: 2,
          fontFamily: 'Orbitron, monospace',
          fontSize: '0.58rem',
          letterSpacing: '0.55em',
          color: 'rgba(142,220,0,0.35)',
          textTransform: 'uppercase',
          marginBottom: '16px',
        }}
      >
        Omnitrix · DNA Scan
      </motion.p>
 
      {/* Row 3 — DNA HELIX (centered by justifyItems: center on parent) */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0.55 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        style={{ position: 'relative', zIndex: 2 }}
      >
        <DNACanvas w={dims.w} h={dims.h} />
      </motion.div>
 
      {/* Row 4 — STATUS + PROGRESS stacked */}
      <div style={{
        position: 'relative', zIndex: 2,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '14px',
        marginTop: '16px',
        width: '200px',
      }}>
        {/* Status text */}
        <div style={{ height: '24px', display: 'flex', alignItems: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.p
              key={statusIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: statusIdx === 3 ? '0.82rem' : '0.6rem',
                fontWeight: statusIdx === 3 ? 700 : 400,
                letterSpacing: statusIdx === 3 ? '0.28em' : '0.42em',
                color: statusIdx === 3 ? '#8EDC00' : 'rgba(142,220,0,0.55)',
                textTransform: 'uppercase',
                textShadow: statusIdx === 3 ? '0 0 16px rgba(142,220,0,0.6)' : 'none',
                whiteSpace: 'nowrap',
              }}
            >
              {STATUSES[statusIdx]}
            </motion.p>
          </AnimatePresence>
        </div>
 
        {/* Progress bar */}
        <div style={{
          width: '100%', height: '2px',
          background: 'rgba(142,220,0,0.07)',
          borderRadius: '1px', overflow: 'hidden',
          position: 'relative',
        }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #003366, #00BFFF, #8EDC00, #B7FF65)',
            borderRadius: '1px',
            boxShadow: '0 0 5px rgba(142,220,0,0.4)',
            transition: 'width 0.04s linear',
          }} />
          <motion.div
            animate={{ x: ['-100px', '220px'] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.1 }}
            style={{
              position: 'absolute', top: 0,
              width: '28px', height: '2px',
              background: 'linear-gradient(90deg, transparent, rgba(183,255,101,0.65), transparent)',
            }}
          />
        </div>
 
        <p style={{
          fontFamily: 'Orbitron, monospace',
          fontSize: '0.47rem',
          letterSpacing: '0.25em',
          color: 'rgba(142,220,0,0.22)',
          textTransform: 'uppercase',
        }}>
          {Math.round(progress)}%
        </p>
      </div>
 
      {/* Row 5 — spacer (pushes content up slightly) */}
      <div />
    </motion.div>
  )
}