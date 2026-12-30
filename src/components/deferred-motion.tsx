"use client"

import { useEffect, useState, type ComponentType } from "react"
import { whenIdle } from "@/lib/gpu"

/**
 * Smooth scroll, scroll animations, the cursor label, link previews and the speedometer only add motion,
 * so they load once the page has painted and the main thread is quiet. Content never waits for them.
 */
export function DeferredMotion() {
  const [Layer, setLayer] = useState<ComponentType | null>(null)
  useEffect(() => {
    let dead = false
    const cancel = whenIdle(() => {
      import("./motion-layer").then((m) => {
        if (!dead) setLayer(() => m.MotionLayer)
      })
    })
    return () => {
      dead = true
      cancel()
    }
  }, [])
  return Layer ? <Layer /> : null
}
