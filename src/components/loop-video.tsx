"use client"

import { useEffect, useRef, type RefObject } from "react"

// A silent background loop that plays only while on screen.
// Reduced motion and Save-Data get the poster instead.
export function LoopVideo({
  src,
  poster,
  className = "",
  videoRef,
}: {
  src: string
  poster: string
  className?: string
  videoRef?: RefObject<HTMLVideoElement | null>
}) {
  const own = useRef<HTMLVideoElement>(null)
  const ref = videoRef ?? own

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (reduce || saveData) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        v.preload = "auto"
        v.play().catch(() => {})
      } else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [ref])

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
