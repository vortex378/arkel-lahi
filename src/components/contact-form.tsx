"use client"

import { useEffect, useId, useState } from "react"
import { person, whatsappLink } from "@/content/site"

type Reason = "hire" | "project" | "other"

const reasons: { value: Reason; label: string; subject: string }[] = [
  { value: "hire", label: "I'm hiring", subject: "Role opportunity" },
  { value: "project", label: "I need a website or app", subject: "Project enquiry" },
  { value: "other", label: "Something else", subject: "Hello from arkellahi.com" },
]

type Errors = Partial<Record<"name" | "email" | "message", string>>

function validate(name: string, email: string, message: string): Errors {
  const errors: Errors = {}
  if (!name.trim()) errors.name = "Enter your name."
  if (!email.trim()) errors.email = "Enter your email so I can reply."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "Enter an email like name@company.com."
  if (message.trim().length < 10) errors.message = "Add a few words about what you need (at least 10 characters)."
  return errors
}

export function ContactForm() {
  const id = useId()
  const [reason, setReason] = useState<Reason>("hire")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [org, setOrg] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sentVia, setSentVia] = useState<"email" | "whatsapp" | null>(null)

  // "Hire me" links to /contact#hire, "Start a project" to /contact#project.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "")
      if (h === "hire" || h === "project" || h === "other") setReason(h)
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [])

  const subject = reasons.find((r) => r.value === reason)!.subject
  const body = [
    message.trim(),
    "",
    `— ${name.trim()}${org.trim() ? `, ${org.trim()}` : ""}`,
    email.trim(),
  ].join("\n")

  function send(via: "email" | "whatsapp") {
    const found = validate(name, email, message)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0]
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }
    if (via === "email") {
      window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    } else {
      window.open(whatsappLink(`${subject}\n\n${body}`), "_blank", "noopener,noreferrer")
    }
    setSentVia(via)
  }

  const field = "field"

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        send("email")
      }}
      className="space-y-7"
      aria-describedby={`${id}-how`}
    >
      <p id={`${id}-how`} className="text-mist">
        This opens your email app or WhatsApp with your message ready to send.
      </p>

      <fieldset>
        <legend className="text-[0.9rem] font-[600] text-mist">What&apos;s it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {reasons.map((r) => (
            <label
              key={r.value}
              className="cursor-pointer rounded-full border border-[rgb(140_165_255/0.22)] bg-[rgb(255_255_255/0.03)] px-4 py-2.5 font-[560] text-mist transition-all duration-500 ease-[var(--ease-out-expo)] hover:border-[rgb(88_230_255/0.5)] hover:text-white has-[:checked]:border-transparent has-[:checked]:bg-white has-[:checked]:text-void has-[:checked]:shadow-[0_0_30px_-4px_rgb(255_255_255/0.55)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cyan"
            >
              <input
                type="radio"
                name="reason"
                value={r.value}
                checked={reason === r.value}
                onChange={() => setReason(r.value)}
                className="sr-only"
              />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="text-[0.9rem] font-[600] text-mist">
            Your name
          </label>
          <input
            id={`${id}-name`}
            className={field}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
          />
          {errors.name && (
            <p id={`${id}-name-err`} className="mt-2 text-[0.92rem] font-[560] text-[#ffb08f]">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="text-[0.9rem] font-[600] text-mist">
            Your email
          </label>
          <input
            id={`${id}-email`}
            type="email"
            className={field}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            inputMode="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
          />
          {errors.email && (
            <p id={`${id}-email-err`} className="mt-2 text-[0.92rem] font-[560] text-[#ffb08f]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-org`} className="text-[0.9rem] font-[600] text-mist">
          Company or business <span className="font-[450]">(optional)</span>
        </label>
        <input id={`${id}-org`} className={field} value={org} onChange={(e) => setOrg(e.target.value)} autoComplete="organization" />
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="text-[0.9rem] font-[600] text-mist">
          {reason === "hire" ? "The role and what you're looking for" : reason === "project" ? "Your business and what the site should do" : "Your message"}
        </label>
        <textarea
          id={`${id}-message`}
          rows={6}
          className={`${field} resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${id}-message-err` : undefined}
          data-lenis-prevent
        />
        {errors.message && (
          <p id={`${id}-message-err`} className="mt-2 text-[0.92rem] font-[560] text-[#ffb08f]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="submit" data-magnetic="0.2" className="btn-primary cursor-pointer">
          Send by email
        </button>
        <button type="button" data-magnetic="0.15" className="btn-ghost cursor-pointer" onClick={() => send("whatsapp")}>
          Send on WhatsApp
        </button>
      </div>

      <p role="status" aria-live="polite" className="min-h-6 font-[560] text-live">
        {sentVia === "email" && "Your email app should be open with the message ready. If nothing happened, write to me at " + person.email + "."}
        {sentVia === "whatsapp" && "WhatsApp opened in a new tab with your message ready to send."}
      </p>
    </form>
  )
}
