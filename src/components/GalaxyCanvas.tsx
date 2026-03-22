import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'

function NebulaDust() {
  const pointsRef = useRef<THREE.Points>(null)

  // Programmatically create a soft circular texture for the particles
  const circleTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 32
    canvas.height = 32
    const context = canvas.getContext('2d')
    if (context) {
      const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16)
      gradient.addColorStop(0, 'rgba(255,255,255,1)')
      gradient.addColorStop(1, 'rgba(255,255,255,0)')
      context.fillStyle = gradient
      context.beginPath()
      context.arc(16, 16, 16, 0, Math.PI * 2)
      context.fill()
    }
    return new THREE.CanvasTexture(canvas)
  }, [])

  // Generate random particles for the nebula dust
  const [positions, colors] = useMemo(() => {
    const count = 1500
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const colorTheme = new THREE.Color()

    for (let i = 0; i < count; i++) {
      // Spread particles in a wide disk/cloud shape
      const radius = 10 + Math.random() * 40
      const theta = Math.random() * Math.PI * 2
      const y = (Math.random() - 0.5) * 15

      pos[i * 3] = Math.cos(theta) * radius
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = Math.sin(theta) * radius

      // Green / Teal / Dark Green nebula colors
      const mix = Math.random()
      if (mix > 0.7) colorTheme.set('#8EDC00') // Bright Ben 10 green
      else if (mix > 0.4) colorTheme.set('#1a3d1a') // Dark green
      else colorTheme.set('#0a1f0a') // Very dark green

      col[i * 3] = colorTheme.r
      col[i * 3 + 1] = colorTheme.g
      col[i * 3 + 2] = colorTheme.b
    }
    return [pos, col]
  }, [])

  // Slowly rotate the nebula over time
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.1
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        map={circleTexture}
        size={0.6}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function MovingStars() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      // Slowly rotate the entire starfield for a dynamic parallax effect
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.015
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.005
    }
  })

  return (
    <group ref={groupRef}>
      <Stars 
        radius={50} 
        depth={50} 
        count={6000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={1.5} 
      />
    </group>
  )
}

export default function GalaxyCanvas() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: '#05070A' }}>
      <Canvas
        camera={{ position: [0, 0, 20], fov: 60 }}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
        dpr={[1, 2]} // Support high-dpi displays but cap at 2x for performance
      >
        <fog attach="fog" args={['#05070A', 10, 60]} />
        <NebulaDust />
        <MovingStars />
      </Canvas>
    </div>
  )
}
