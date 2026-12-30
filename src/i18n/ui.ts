import type { Locale } from "@/lib/i18n"

// Interface text shared by every page (header, footer, breadcrumbs). Page copy lives with each page.
type NavItem = { href: string; label: string }

export type UI = {
  tagline: string
  home: string
  nav: NavItem[]
  hire: { href: string; label: string }
  contactHref: string
  menuOpen: string
  menuClose: string
  skip: string
  switchTo: { label: string; name: string; lang: Locale }
  breadcrumbLabel: string
  footer: {
    kicker: string
    title: string
    cta: string
    whatsapp: string
    whatsappText: string
    blurb: string
    available: string
    pages: string
    specializations: string
    specializationLinks: NavItem[]
    elsewhere: string
    studioInstagram: string
    copyEmail: string
    copiedEmail: string
  }
}

export const ui: Record<Locale, UI> = {
  en: {
    tagline: "Software engineer, game developer",
    home: "Home",
    nav: [
      { href: "/work", label: "Work" },
      { href: "/about", label: "About" },
      { href: "/credentials", label: "Credentials" },
      { href: "/engineering", label: "Journal" },
      { href: "/nightshift-legends", label: "Game" },
      { href: "/studio", label: "Studio" },
      { href: "/contact", label: "Contact" },
    ],
    hire: { href: "/hire", label: "Hire me" },
    contactHref: "/contact",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    skip: "Skip to content",
    switchTo: { label: "SQ", name: "Shqip", lang: "sq" },
    breadcrumbLabel: "Breadcrumb",
    footer: {
      kicker: "Have a role or a project in mind?",
      title: "Let's build something great.",
      cta: "Start a conversation",
      whatsapp: "WhatsApp",
      whatsappText: "Hi Arkel, I found your website.",
      blurb: "Albanian software engineer in Tirana. Microsoft Certified in Azure AI. Open to full-time roles, remote or in Tirana.",
      available: "Available for new work",
      pages: "Pages",
      specializations: "Specializations",
      specializationLinks: [
        { href: "/hire", label: "Hire me" },
        { href: "/dotnet-azure-developer", label: ".NET and Azure" },
        { href: "/full-stack-developer", label: "Full-stack development" },
        { href: "/ai-development", label: "AI development" },
        { href: "/web-development", label: "Web development" },
      ],
      elsewhere: "Elsewhere",
      studioInstagram: "BlueGrid on Instagram",
      copyEmail: "Copy email",
      copiedEmail: "Email copied",
    },
  },
  sq: {
    tagline: "Inxhinier softueri, zhvillues lojërash",
    home: "Ballina",
    nav: [
      { href: "/sq/projektet", label: "Projektet" },
      { href: "/sq/rreth-meje", label: "Rreth meje" },
      { href: "/sq/certifikimet", label: "Certifikimet" },
      { href: "/sq/artikuj", label: "Artikuj" },
      { href: "/nightshift-legends", label: "Loja" },
      { href: "/sq/kontakt", label: "Kontakt" },
    ],
    hire: { href: "/sq/punesim", label: "Më punëso" },
    contactHref: "/sq/kontakt",
    menuOpen: "Hap menynë",
    menuClose: "Mbyll menynë",
    skip: "Kalo te përmbajtja",
    switchTo: { label: "EN", name: "English", lang: "en" },
    breadcrumbLabel: "Ku ndodheni",
    footer: {
      kicker: "Keni një pozicion ose një projekt në mendje?",
      title: "Le të ndërtojmë diçka të mirë.",
      cta: "Nis një bisedë",
      whatsapp: "WhatsApp",
      whatsappText: "Përshëndetje Arkel, gjeta faqen tënde.",
      blurb: "Inxhinier softueri shqiptar në Tiranë. Microsoft Certified në Azure AI. I hapur për punë me kohë të plotë, në distancë ose në Tiranë.",
      available: "I lirë për punë të re",
      pages: "Faqet",
      specializations: "Specializimet",
      specializationLinks: [
        { href: "/sq/punesim", label: "Më punëso" },
        { href: "/sq/programues-dotnet-azure", label: ".NET dhe Azure" },
        { href: "/sq/programues-full-stack", label: "Zhvillim full-stack" },
        { href: "/sq/inteligjence-artificiale", label: "Inteligjencë artificiale" },
        { href: "/sq/zhvillim-web", label: "Zhvillim web" },
      ],
      elsewhere: "Gjetkë",
      studioInstagram: "BlueGrid në Instagram",
      copyEmail: "Kopjo emailin",
      copiedEmail: "Emaili u kopjua",
    },
  },
}
