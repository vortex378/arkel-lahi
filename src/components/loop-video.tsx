"use client"

import { useEffect, useRef, type RefObject } from "react"

// A silent background loop that plays only while on screen.
// Reduced motion and Save-Data get the poster instead.
// Posters load eagerly only when the video is the first thing on screen (`eager`); otherwise they are
// attached when the video comes within a couple of screens, so they never compete with the first paint.
export function LoopVideo({
  src,
  poster,
  className = "",
  videoRef,
  eager = false,
}: {
  src: string
  poster: string
  className?: string
  videoRef?: RefObject<HTMLVideoElement | null>
  eager?: boolean
}) {
  const own = useRef<HTMLVideoElement>(null)
  const ref = videoRef ?? own

  useEffect(() => {
    const v = ref.current
    if (!v || eager) return
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        v.poster = poster
        near.disconnect()
      },
      { rootMargin: "150% 0px" },
    )
    near.observe(v)
    return () => near.disconnect()
  }, [ref, poster, eager])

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
      poster={eager ? poster : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
