import { useState, useEffect } from 'react'

export function useBreakpoint() {
  const [bp, setBp] = useState({
    isMobile: window.innerWidth < 768,
    isTablet: window.innerWidth >= 768 && window.innerWidth < 1280,
    isDesktop: window.innerWidth >= 1280,
    w: window.innerWidth,
  })

  useEffect(() => {
    function update() {
      setBp({
        isMobile: window.innerWidth < 768,
        isTablet: window.innerWidth >= 768 && window.innerWidth < 1280,
        isDesktop: window.innerWidth >= 1280,
        w: window.innerWidth,
      })
    }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return bp
}
