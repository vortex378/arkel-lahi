"use client"

import { useCallback, useEffect, useRef, type ReactNode, useState } from "react"

const EVENT = "intro:open"

/** Opens the IntroPlayer with this id from anywhere on the page. */
export function openIntro(id: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }))
}

/**
 * A button that opens a video full screen, with sound.
 * Opening is a click, so browsers let the video play unmuted.
 * The dialog carries data-lenis-prevent so smooth scroll leaves it alone.
 */
export function IntroPlayer({
  id,
  src,
  poster,
  title,
  className = "",
  children,
  cursor = "Play",
}: {
  id: string
  src: string
  poster: string
  title: string
  className?: string
  children: ReactNode
  cursor?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  // The poster is only needed once the player opens.
  const [opened, setOpened] = useState(false)

  const open = useCallback(() => {
    const d = dialog.current
    const v = video.current
    if (!d || !v) return
    setOpened(true)
    d.showModal()
    document.documentElement.style.overflow = "hidden"
    v.currentTime = 0
    v.muted = false
    v.play().catch(() => {
      // Some browsers still refuse sound; play muted rather than not at all.
      v.muted = true
      v.play().catch(() => {})
    })
  }, [])

  const close = useCallback(() => dialog.current?.close(), [])

  useEffect(() => {
    const onOpen = (e: Event) => {
      if ((e as CustomEvent<string>).detail === id) open()
    }
    window.addEventListener(EVENT, onOpen)
    return () => window.removeEventListener(EVENT, onOpen)
  }, [id, open])

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    const onClose = () => {
      video.current?.pause()
      document.documentElement.style.overflow = ""
    }
    d.addEventListener("close", onClose)
    return () => d.removeEventListener("close", onClose)
  }, [])

  return (
    <>
      <button type="button" onClick={open} className={className} data-cursor={cursor}>
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        data-lenis-prevent
        className="intro-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
      >
        <div className="relative flex h-full w-full items-center justify-center">
          <video
            ref={video}
            src={src}
            poster={opened ? poster : undefined}
            controls
            playsInline
            preload="none"
            className="max-h-full w-full max-w-[min(100%,177.78svh)] bg-black object-contain"
            onEnded={close}
          />
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full border border-white/25 bg-black/50 px-5 py-2.5 text-[0.95rem] font-[600] text-white backdrop-blur transition-colors hover:bg-white hover:text-black md:right-7 md:top-7"
          >
            Close
          </button>
        </div>
      </dialog>
    </>
  )
}

export function PlayGlyph({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className={className}>
      <path d="M3 1.8v10.4a.6.6 0 0 0 .92.5l8.1-5.2a.6.6 0 0 0 0-1L3.92 1.3A.6.6 0 0 0 3 1.8Z" fill="currentColor" />
    </svg>
  )
}
