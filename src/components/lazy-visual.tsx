"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"

/**
 * Card art for the home gallery. The six illustrations add about 500 SVG nodes, so they are drawn when the
 * gallery comes within a screen of view instead of being sent in the first HTML. They are decorative
 * (aria-hidden); each case-study page still renders its own illustration on the server.
 */
export function LazyProjectVisual({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [Visual, setVisual] = useState<ComponentType<{ slug: string }> | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let dead = false
    // Watch the whole section: in the pinned desktop gallery, cards start off to the side.
    const target = el.closest("section") ?? el
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        import("./project-visuals").then((m) => {
          if (!dead) setVisual(() => m.ProjectVisual)
        })
      },
      { rootMargin: "100% 0px" },
    )
    io.observe(target)
    return () => {
      dead = true
      io.disconnect()
    }
  }, [])

  return (
    <div ref={ref} className="h-full w-full rounded-[1.15rem] bg-[#070c1c]">
      {Visual && <Visual slug={slug} />}
    </div>
  )
}
