"use client"

import { SmoothScroll } from "@/components/smooth-scroll"
import { MotionManager } from "@/components/motion-manager"
import { Interactions } from "@/components/interactions"
import { ScrollProgress } from "@/components/scroll-progress"
import { CursorLabel } from "@/components/cursor-label"
import { SitePreview } from "@/components/site-preview"
import { ScrollHud } from "@/components/scroll-hud"

// Everything that only adds motion or pointer effects. Loaded after first paint by DeferredMotion.
export function MotionLayer() {
  return (
    <>
      <SmoothScroll />
      <MotionManager />
      <Interactions />
      <ScrollProgress />
      <CursorLabel />
      <SitePreview />
      <ScrollHud />
    </>
  )
}
