"use client"

import { useState } from "react"

export function CopyEmail({
  email,
  className = "",
  label = "Copy email",
  copiedLabel = "Email copied",
}: {
  email: string
  className?: string
  label?: string
  copiedLabel?: string
}) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className={`group inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-[0.95rem] font-[560] text-mist transition-colors duration-300 hover:text-white ${className}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email)
          setCopied(true)
          setTimeout(() => setCopied(false), 2200)
        } catch {
          window.location.href = `mailto:${email}`
        }
      }}
    >
      <span
        aria-hidden="true"
        className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-500 ${copied ? "border-live/60 bg-live/15 text-live shadow-[0_0_20px_rgb(60_227_138/0.5)]" : "border-[rgb(140_165_255/0.25)] text-mist group-hover:border-cyan/60 group-hover:text-cyan"}`}
      >
        {copied ? (
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <rect x="4.5" y="4.5" width="7.5" height="7.5" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
            <path d="M9.5 2.5h-6a1 1 0 00-1 1v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        )}
      </span>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  )
}
