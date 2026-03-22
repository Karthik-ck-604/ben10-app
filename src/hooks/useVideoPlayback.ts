import { useRef, useState, useEffect } from 'react'
import type { RefObject } from 'react'

interface VideoPlaybackReturn {
  videoRef: RefObject<HTMLVideoElement | null>
  isMuted: boolean
  toggleMute: () => void
}

export function useVideoPlayback(): VideoPlaybackReturn {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMuted, setIsMuted] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch((e) => {
          if (e.name !== 'AbortError') console.error('Video error:', e)
        })
      } else {
        video.pause()
      }
    }, { threshold: 0.25 })

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !videoRef.current.muted
    setIsMuted(videoRef.current.muted)
  }

  return { videoRef, isMuted, toggleMute }
}
