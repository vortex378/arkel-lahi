"use client"

import { useEffect, useId, useState } from "react"
import { person, whatsappLink } from "@/content/site"

type Reason = "hire" | "project" | "other"

const text = {
  en: {
    reasons: [
      { value: "hire", label: "I'm hiring", subject: "Role opportunity" },
      { value: "project", label: "I need a website or app", subject: "Project enquiry" },
      { value: "other", label: "Something else", subject: "Hello from arkellahi.com" },
    ] as { value: Reason; label: string; subject: string }[],
    errName: "Enter your name.",
    errEmail: "Enter your email so I can reply.",
    errEmailFormat: "Enter an email like name@company.com.",
    errMessage: "Add a few words about what you need (at least 10 characters).",
    how: "This opens your email app or WhatsApp with your message ready to send.",
    about: "What's it about?",
    name: "Your name",
    email: "Your email",
    org: "Company or business",
    optional: "(optional)",
    msgHire: "The role and what you're looking for",
    msgProject: "Your business and what the site should do",
    msgOther: "Your message",
    sendEmail: "Send by email",
    sendWhatsApp: "Send on WhatsApp",
    sentEmail: (email: string) => `Your email app should be open with the message ready. If nothing happened, write to me at ${email}.`,
    sentWhatsApp: "WhatsApp opened in a new tab with your message ready to send.",
  },
  sq: {
    reasons: [
      { value: "hire", label: "Kërkoj të punësoj", subject: "Ofertë pune" },
      { value: "project", label: "Më duhet një faqe ose aplikacion", subject: "Kërkesë për projekt" },
      { value: "other", label: "Diçka tjetër", subject: "Përshëndetje nga arkellahi.com" },
    ] as { value: Reason; label: string; subject: string }[],
    errName: "Shkruani emrin tuaj.",
    errEmail: "Shkruani emailin tuaj që t'ju përgjigjem.",
    errEmailFormat: "Shkruani një email si emri@kompania.com.",
    errMessage: "Shtoni disa fjalë për atë që ju duhet (të paktën 10 shkronja).",
    how: "Kjo hap aplikacionin e emailit ose WhatsApp me mesazhin gati për t'u dërguar.",
    about: "Për çfarë bëhet fjalë?",
    name: "Emri juaj",
    email: "Emaili juaj",
    org: "Kompania ose biznesi",
    optional: "(opsionale)",
    msgHire: "Pozicioni dhe çfarë kërkoni",
    msgProject: "Biznesi juaj dhe çfarë duhet të bëjë faqja",
    msgOther: "Mesazhi juaj",
    sendEmail: "Dërgo me email",
    sendWhatsApp: "Dërgo në WhatsApp",
    sentEmail: (email: string) => `Aplikacioni i emailit duhet të jetë hapur me mesazhin gati. Nëse s'ndodhi asgjë, më shkruani në ${email}.`,
    sentWhatsApp: "WhatsApp u hap në një skedë të re me mesazhin gati për t'u dërguar.",
  },
}

type Errors = Partial<Record<"name" | "email" | "message", string>>
type Text = (typeof text)["en"]

function validate(t: Text, name: string, email: string, message: string): Errors {
  const errors: Errors = {}
  if (!name.trim()) errors.name = t.errName
  if (!email.trim()) errors.email = t.errEmail
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = t.errEmailFormat
  if (message.trim().length < 10) errors.message = t.errMessage
  return errors
}

export function ContactForm({ locale = "en" }: { locale?: "en" | "sq" }) {
  const t = text[locale]
  const reasons = t.reasons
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
    const found = validate(t, name, email, message)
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
        {t.how}
      </p>

      <fieldset>
        <legend className="text-[0.9rem] font-[600] text-mist">{t.about}</legend>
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
            {t.name}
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
            {t.email}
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
          {t.org} <span className="font-[450]">{t.optional}</span>
        </label>
        <input id={`${id}-org`} className={field} value={org} onChange={(e) => setOrg(e.target.value)} autoComplete="organization" />
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="text-[0.9rem] font-[600] text-mist">
          {reason === "hire" ? t.msgHire : reason === "project" ? t.msgProject : t.msgOther}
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
          {t.sendEmail}
        </button>
        <button type="button" data-magnetic="0.15" className="btn-ghost cursor-pointer" onClick={() => send("whatsapp")}>
          {t.sendWhatsApp}
        </button>
      </div>

      <p role="status" aria-live="polite" className="min-h-6 font-[560] text-live">
        {sentVia === "email" && t.sentEmail(person.email)}
        {sentVia === "whatsapp" && t.sentWhatsApp}
      </p>
    </form>
  )
}
