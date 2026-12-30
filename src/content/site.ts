// All site copy lives here. Rule for every line: a recruiter or client must be
// able to check it — a credential page, a live project, public code, or an
// official results page.

export const person = {
  name: "Arkel Lahi",
  rank: "Officer Cadet",
  specialization: "Cyber, Networks and AI Intelligence",
  role: "Software engineer and game developer",
  location: "Tirana, Albania",
  coordinates: "41.3275° N, 19.8187° E",
  email: "arkellahi82@gmail.com",
  whatsappNumber: "355697807864",
  whatsappDisplay: "+355 69 780 7864",
  linkedin: "https://www.linkedin.com/in/arkel-lahi",
  github: "https://github.com/vortex378",
  githubAlt: "https://github.com/silivex",
  githubLegacy: "https://github.com/arkellahi82-tech",
  microsoftLearn: "https://learn.microsoft.com/en-us/users/arkellahi-2802/",
  instagramStudio: "https://www.instagram.com/bluegrid_al",
  // The apex domain redirects here, so this is the canonical address.
  site: "https://www.arkellahi.com",
} as const

export const whatsappLink = (text: string) =>
  `https://wa.me/${person.whatsappNumber}?text=${encodeURIComponent(text)}`

export const transcriptUrl = "https://learn.microsoft.com/en-us/users/arkellahi-2802/transcript/vn99ki9ryn38xye"

export type Certification = {
  name: string
  issuer: "Microsoft" | "HackerRank" | "Udemy" | "Tirana Center of Technology"
  exam?: string
  issued?: string
  expires?: string
  credentialId?: string
  // Left out where the issuer has no public verification page.
  verifyUrl?: string
  skills: string[]
}

export const microsoftCerts: Certification[] = [
  {
    name: "Azure AI Cloud Developer Associate",
    issuer: "Microsoft",
    exam: "AI-200",
    issued: "September 14, 2026",
    expires: "September 14, 2027",
    credentialId: "22FFCBC8D0A4E937",
    verifyUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/ArkelLahi-2802/22FFCBC8D0A4E937?sharingId=148EDE65C2B05920",
    skills: [
      "Containerized solutions on Azure",
      "AI solutions with Azure data services",
      "Connecting to and consuming Azure services",
      "Securing, monitoring and troubleshooting",
    ],
  },
  {
    name: "Azure AI Apps and Agents Developer Associate",
    issuer: "Microsoft",
    exam: "AI-103",
    issued: "September 21, 2026",
    expires: "September 21, 2027",
    credentialId: "B40900221697D1E",
    verifyUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/ArkelLahi-2802/B40900221697D1E?sharingId=148EDE65C2B05920",
    skills: [
      "Planning and managing Azure AI solutions",
      "Generative AI and agentic solutions",
      "Computer vision",
      "Text analysis and information extraction",
    ],
  },
]

export const otherCerts: Certification[] = [
  {
    name: "Software Engineer",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "5450E4A1F617",
    verifyUrl: "https://www.hackerrank.com/certificates/5450e4a1f617",
    skills: ["Role certificate", "SQL", "REST APIs"],
  },
  {
    name: "Frontend Developer (React)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "FB6BF266E559",
    verifyUrl: "https://www.hackerrank.com/certificates/fb6bf266e559",
    skills: ["Role certificate", "React", "CSS", "JavaScript"],
  },
  {
    name: "SQL (Advanced)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "CB212E193142",
    verifyUrl: "https://www.hackerrank.com/certificates/cb212e193142",
    skills: ["Skill certificate"],
  },
  {
    name: "SQL (Intermediate)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "CB63A7E9E103",
    verifyUrl: "https://www.hackerrank.com/certificates/cb63a7e9e103",
    skills: ["Skill certificate"],
  },
  {
    name: "Node.js (Intermediate)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "918F662C04C2",
    verifyUrl: "https://www.hackerrank.com/certificates/918f662c04c2",
    skills: ["Skill certificate"],
  },
  {
    name: "JavaScript (Intermediate)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "8921B8D30F5F",
    verifyUrl: "https://www.hackerrank.com/certificates/8921b8d30f5f",
    skills: ["Skill certificate"],
  },
  {
    name: "Angular (Intermediate)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "99E6F691D5DD",
    verifyUrl: "https://www.hackerrank.com/certificates/99e6f691d5dd",
    skills: ["Skill certificate"],
  },
]

// Courses and training, newest first. Same list as LinkedIn.
export const courseCerts: Certification[] = [
  {
    name: "HTML, CSS and JavaScript",
    issuer: "Udemy",
    issued: "October 2025",
    credentialId: "UC-6e2bd783-1475-40fc-96e3-5741c16e6369",
    verifyUrl: "https://www.udemy.com/certificate/UC-6e2bd783-1475-40fc-96e3-5741c16e6369/",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    name: "JavaScript and PHP Programming Complete Course",
    issuer: "Udemy",
    issued: "August 2025",
    skills: ["JavaScript", "PHP"],
  },
  {
    name: "Database Developer",
    issuer: "Tirana Center of Technology",
    issued: "June 2025",
    credentialId: "TCT25003DBA",
    skills: ["SQL", "Databases"],
  },
  {
    name: "C#",
    issuer: "Udemy",
    issued: "April 2025",
    credentialId: "UC-8f6ffa05-daff-4536-bb07-dda522257225",
    verifyUrl: "https://www.udemy.com/certificate/UC-8f6ffa05-daff-4536-bb07-dda522257225/",
    skills: ["C#"],
  },
  {
    name: "Python Developer",
    issuer: "Tirana Center of Technology",
    issued: "March 2025",
    credentialId: "TCT25002037YT",
    skills: ["Python"],
  },
  {
    name: "React.js",
    issuer: "Tirana Center of Technology",
    credentialId: "TCT25086FED",
    skills: ["React"],
  },
  {
    name: "Certified PHP Engineer",
    issuer: "Udemy",
    issued: "January 2024",
    skills: ["PHP", "MySQL"],
  },
]

export const award = {
  title: "3rd place, National Cybersecurity Marathon 2025",
  category: "Student category",
  detail:
    "Competed individually in the on-site final on the SimSpace cyber range, representing the Armed Forces Academy (AFA). The marathon was organized by Albania's National Cyber Security Authority (AKSK) with support from the U.S. Department of State.",
  date: "December 2025",
  sources: [
    {
      label: "Official results (AKSK)",
      href: "https://aksk.gov.al/en/the-national-cybersecurity-marathon-2025-concludes/",
    },
    {
      label: "Final on the SimSpace platform",
      href: "https://epoka.edu.al/en/MTExMTI=/news/2026-01-05-epoka-university-students-participate-in-national-cybersecurity-marathon-2025",
    },
  ],
}

export type ProjectCategory = "Product" | "Backend" | "Security" | "Client"

export type Project = {
  slug: string
  name: string
  kind: string
  category: ProjectCategory
  accent: string
  summary: string
  stack: string[]
  highlights: string[]
  honestNote?: string
  live?: { label: string; href: string }
  code: string
}

export const projects: Project[] = [
  {
    slug: "floorline",
    name: "Floorline",
    kind: "Real-estate pre-sales platform",
    category: "Product",
    accent: "#4C8DFF",
    summary:
      "Buyers pick an apartment floor by floor on a live, clickable building. The sales team runs reservations, pricing and leads from a back office, and every status change shows up on the public site instantly.",
    stack: ["Next.js 16", "TypeScript", "GSAP", "Zod", "Playwright"],
    highlights: [
      "Building → floor → unit picker with filters stored in the URL, so a filtered view can be shared as a link",
      "Prerendered unit pages with floor plans, €/m², similar homes, print styles and JSON-LD, in English, Albanian and Italian",
      "Sales office with a dashboard, a unit state machine, bulk price changes with a diff preview and a leads kanban with CSV export",
      "Business rules written as pure, unit-tested functions; two agents reserving the same unit — exactly one wins, and a test proves it",
      "Roles enforced in the domain layer: an agent can't change prices or undo a sale",
    ],
    honestNote:
      "Demo build: a browser-side sandbox stands in for the backend, so each visitor gets their own copy of the data.",
    live: { label: "Open the live demo", href: "https://floorline-liart.vercel.app" },
    code: "https://github.com/vortex378/floorline",
  },
  {
    slug: "afa-bank",
    name: "AFA BANK",
    kind: "Cybersecurity training platform",
    category: "Security",
    accent: "#FF7A45",
    summary:
      "A multiplayer training platform built around a virtual bank. Students join Red or Blue teams, work inside a simulated banking system, investigate an incident with correlated evidence and submit reports that an instructor judges.",
    stack: ["React 19", "TypeScript", "Cloudflare Workers", "Cloudflare D1", "Three.js", "Vitest", "Playwright"],
    highlights: [
      "Ledger stores money as integer minor units; debit and credit run in one atomic batch, and idempotency keys stop duplicate transfers",
      "Salted PBKDF2 passwords, hashed short-lived sessions, rate limiting, same-origin checks, parameterized SQL and CSP headers",
      "Game flow from lobby to verdict that ordinary bank APIs cannot bypass; case answers live in a private vault, never in the repo",
      "Two playable phases, including a supervised payment-authorization lab",
      "Bilingual interface (Albanian and English) with reduced-motion fallbacks for the 3D scene",
    ],
    honestNote: "For education only: no real money, payment network or bank integration.",
    live: { label: "Open the live app", href: "https://afa-bank-next.cobra-public-community.workers.dev" },
    code: "https://github.com/vortex378/afa-bank",
  },
  {
    slug: "workforceos",
    name: "WorkforceOS",
    kind: "Timesheets and approvals",
    category: "Product",
    accent: "#58E6FF",
    summary:
      "Employees create and submit time entries; managers approve or reject them. Server-side role checks, transactional state changes and an audit trail keep every decision accountable.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Vercel"],
    highlights: [
      "Role checks on the server, not just hidden buttons",
      "Transactional state changes backed by database constraints",
      "Full audit history of every approval and rejection",
      "Each visitor gets a private demo workspace with synthetic records and a role switcher",
      "Unit tests and CI",
    ],
    live: { label: "Open the live app", href: "https://workforceos-sigma.vercel.app" },
    code: "https://github.com/vortex378/workforceos",
  },
  {
    slug: "dispatchly",
    name: "Dispatchly",
    kind: "Field service dispatch",
    category: "Backend",
    accent: "#8B6CFF",
    summary:
      "A scheduling and dispatch dashboard: create jobs, assign technicians, block overlapping assignments and move work through a status workflow.",
    stack: [".NET 10", "ASP.NET Core", "EF Core", "React", "TypeScript", "xUnit"],
    highlights: [
      "Minimal APIs with EF Core, SQLite locally and a SQL Server provider for cloud",
      "Assignments are rejected when they overlap another job for the same technician",
      "xUnit tests cover the scheduling and status rules",
      "Docker image for the API",
    ],
    honestNote: "The public preview runs in browser demo mode; the database-backed .NET API runs locally.",
    live: { label: "Open the preview", href: "https://vortex378.github.io/dispatchly/" },
    code: "https://github.com/vortex378/dispatchly",
  },
  {
    slug: "routepulse",
    name: "RoutePulse",
    kind: "Event-driven shipment tracking",
    category: "Backend",
    accent: "#3CE38A",
    summary:
      "A shipment operations pipeline: a Go API writes scans to a transactional outbox, a publisher sends them to Kafka keyed by shipment, and a worker updates the projection while handling retries, duplicates and out-of-order events.",
    stack: ["Go", "Apache Kafka", "PostgreSQL", "React", "TypeScript", "Docker Compose"],
    highlights: [
      "Transactional outbox so no scan is lost between the database and Kafka",
      "Event IDs and sequence numbers handle duplicates and stale scans",
      "Go tests and GitHub Actions for backend and frontend",
    ],
    honestNote: "The public preview simulates events in the browser; the Go, Kafka and PostgreSQL pipeline runs with Docker Compose.",
    live: { label: "Open the preview", href: "https://vortex378.github.io/routepulse/" },
    code: "https://github.com/vortex378/routepulse",
  },
  {
    slug: "albanian-tours-hub",
    name: "Albanian Tours Hub",
    kind: "Live client website",
    category: "Client",
    accent: "#FFC24B",
    summary:
      "A multilingual tour website for a real client, with detailed itineraries, travel guides and booking planned through WhatsApp.",
    stack: ["Next.js", "TypeScript", "i18n", "SEO"],
    highlights: [
      "English, Albanian, German and French pages with localized search metadata",
      "Nine detailed tour itineraries and travel guides",
      "Responsive design and WhatsApp booking",
    ],
    live: { label: "Visit the live site", href: "https://albaniatours-hub.com/en" },
    code: "https://github.com/vortex378/albania-travel-agency",
  },
]

export type LiveSite = {
  name: string
  note: string
  href: string
  domain: string
  group: "business" | "gaming"
  accent: string
  // Screenshot of the live site's first screen, in public/sites.
  shot: string
}

// Sites I built or rebuilt that are live today. Each one opens.
export const liveSites: LiveSite[] = [
  {
    name: "Jeclaire",
    note: "Premium skincare store in Albania, with a routine finder and gift cards",
    href: "https://jeclaire.com",
    domain: "jeclaire.com",
    group: "business",
    accent: "#A08BFF",
    shot: "/sites/jeclaire.webp",
  },
  {
    name: "Pizza Selvia",
    note: "Pizzeria in Tirana: full menu with search, in Albanian and English",
    href: "https://pizzaselvia.com",
    domain: "pizzaselvia.com",
    group: "business",
    accent: "#FF7A45",
    shot: "/sites/pizza-selvia.webp",
  },
  {
    name: "Selvia Management",
    note: "The pizzeria's staff app, behind a login",
    href: "https://llogaria.pizzaselvia.com",
    domain: "llogaria.pizzaselvia.com",
    group: "business",
    accent: "#4C8DFF",
    shot: "/sites/selvia-management.webp",
  },
  {
    name: "Bujtina Portokallja",
    note: "Guesthouse and restaurant in Levan, Fier",
    href: "https://bujtinaportokallja.al",
    domain: "bujtinaportokallja.al",
    group: "business",
    accent: "#FFA53D",
    shot: "/sites/bujtina.webp",
  },
  {
    name: "Albanian Tours Hub",
    note: "Multilingual tour booking",
    href: "https://albaniatours-hub.com/en",
    domain: "albaniatours-hub.com",
    group: "business",
    accent: "#FFC24B",
    shot: "/sites/albanian-tours-hub.webp",
  },
  {
    name: "Lujon Flowers",
    note: "Bilingual florist website",
    href: "https://joniz.vercel.app",
    domain: "joniz.vercel.app",
    group: "business",
    accent: "#FF6FA8",
    shot: "/sites/lujon-flowers.webp",
  },
  {
    name: "Cobra Community",
    note: "Forum and live server stats for a Counter-Strike 1.6 community",
    href: "https://cobracommunity.com",
    domain: "cobracommunity.com",
    group: "gaming",
    accent: "#3CE38A",
    shot: "/sites/cobra-community.webp",
  },
  {
    name: "Zombyy.NET",
    note: "Home of a Counter-Strike 1.6 zombie server",
    href: "https://www.zombyy.net",
    domain: "zombyy.net",
    group: "gaming",
    accent: "#58E6FF",
    shot: "/sites/zombyy.webp",
  },
]

export function liveSitesFor(group: LiveSite["group"]) {
  return liveSites.filter((s) => s.group === group)
}

// My own game. Kept short on purpose: the intro does the talking.
export const game = {
  name: "Nightshift Legends",
  slug: "nightshift-legends",
  kind: "Mobile racing game",
  summary:
    "A street racer for phones with neon city nights, supercars and short, fast races, made to take on Asphalt Legends and Need for Speed.",
  role: "Design, code and playtesting",
  facts: [
    { label: "Genre", value: "Street racing" },
    { label: "Platforms", value: "iPhone and Android" },
    { label: "Engine", value: "Unity" },
    { label: "Language", value: "C#" },
    { label: "Status", value: "In development" },
    { label: "Made by", value: "Arkel Lahi, Tirana" },
  ],
  // How it's built: concept, code, 3D and maps, testing.
  build: [
    {
      title: "Concept",
      body: "Short, cinematic street races at night: three laps, supercars that climb from entry level to the top, and a reward when your nitro fills up.",
    },
    {
      title: "Code",
      body: "Written in C# in Unity: car handling, race logic, the HUD, the garage and a graphics menu with quality levels, 60 or 120 fps and resolution scaling.",
    },
    {
      title: "3D and maps",
      body: "Modeled and lit in 3D. Chapter one is an original neon city inspired by Tirana's Blloku, rain-soaked with Albanian street signs, and Riviera Nightrun is a free chapter.",
    },
    {
      title: "Testing",
      body: "Played and tuned on a 120 Hz Samsung Android phone and in the Unity editor on PC, aimed at iPhone 14 and newer and 120 Hz Android phones.",
    },
  ],
  intro: { src: "/media/nightshift-intro.mp4", poster: "/media/nightshift-intro.webp", seconds: 12 },
  trailer: { src: "/media/nightshift-trailer.mp4", poster: "/media/nightshift-trailer.webp", seconds: 30 },
  loop: { src: "/media/nightshift-loop.mp4", poster: "/media/nightshift-loop.webp" },
}

export const studio = {
  name: "BlueGrid",
  instagramHandle: "@bluegrid_al",
  offers: [
    {
      title: "Business websites",
      body: "Fast, mobile-first sites that explain what you do and make it easy to contact you — in Albanian, English or both.",
    },
    {
      title: "Booking and ordering",
      body: "Let customers book a slot, request a tour or place an order online, with WhatsApp built in where your customers already are.",
    },
    {
      title: "Online stores",
      body: "Product pages, checkout and a simple way to manage what you sell.",
    },
    {
      title: "AI features",
      body: "Add an assistant that answers from your own documents, or automate repetitive work — built on Microsoft Azure AI.",
    },
  ],
  process: [
    { title: "Talk", body: "A short call or WhatsApp chat about your business, your customers and what the site must do." },
    { title: "Plan", body: "A written scope with pages, features, price and delivery date before any work starts." },
    { title: "Build", body: "You see progress on a private preview link and give feedback as it takes shape." },
    { title: "Launch", body: "Your domain, analytics and search setup, plus a handover so you can update the basics yourself." },
  ],
  // Business sites live on the studio page; all of them show on the home page.
  clients: liveSitesFor("business"),
}

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "C#", "SQL", "Python", "Go"] },
  { group: "Web and APIs", items: ["Next.js", "React", "Node.js", "NestJS", "ASP.NET Core", "EF Core"] },
  { group: "AI and cloud", items: ["Microsoft Azure", "Microsoft Foundry", "AI agents", "Vercel", "Cloudflare Workers", "Docker"] },
  { group: "Data", items: ["PostgreSQL", "Supabase", "SQL Server", "SQLite", "Kafka"] },
  { group: "Quality", items: ["Playwright", "Vitest", "xUnit", "pytest", "GitHub Actions"] },
]

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/credentials", label: "Credentials" },
  { href: "/nightshift-legends", label: "Game" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
] as const

export const stackMarquee = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "NestJS",
  ".NET",
  "ASP.NET Core",
  "PostgreSQL",
  "Supabase",
  "Microsoft Azure",
  "Azure AI",
  "Go",
  "Kafka",
  "Docker",
  "Cloudflare Workers",
  "Playwright",
  "GSAP",
  "Tailwind CSS",
]

export const capabilities = [
  {
    title: "Full-stack products",
    body: "Web apps with real business rules: roles, approvals, booking, payments and audit trails, from the database to the last pixel.",
  },
  {
    title: "AI features on Azure",
    body: "Assistants that answer from your own documents, agents that automate busywork, built and deployed on Microsoft Azure.",
  },
  {
    title: "Secure by default",
    body: "Hashed sessions, rate limiting, parameterized SQL and strict headers are the starting point, not an afterthought.",
  },
  {
    title: "Tested and shipped",
    body: "Unit and end-to-end tests, CI on every push and preview deploys, so changes reach production safely.",
  },
]

export const about = {
  intro:
    "I'm an Albanian full-stack software engineer and game developer from Tirana. I build fast, secure web apps and AI features with Next.js, TypeScript, .NET and PostgreSQL, and I'm Microsoft Certified in Azure AI.",
  paragraphs: [
    "I care about the parts users never see as much as the parts they do: business rules that can't be bypassed, data that stays consistent when two people click at once, and interfaces that feel quick on a cheap phone.",
    "I'm also an officer cadet at Albania's Armed Forces Academy, studying Information Technology and Cyber Security and graduating in 2027. That training shapes how I build: assume something will go wrong, and design so it fails safely.",
    "Outside of service I run BlueGrid, a small studio building websites for local businesses, and after hours I build and playtest Nightshift Legends, my mobile racing game in Unity. I'm open to full-time engineering roles, remote or in Tirana.",
  ],
}

export const service = {
  rank: "Officer Cadet",
  graduation: "2027",
  force: "Albanian Armed Forces",
  academy: "Armed Forces Academy (AFA)",
  specialization: [
    {
      title: "Cyber",
      body: "Defensive security and incident investigation, and the secure-by-default habits that carry into every system I build.",
    },
    {
      title: "Networks",
      body: "How systems connect, where they break, and how to keep services reliable when data arrives late, twice or out of order.",
    },
    {
      title: "AI intelligence",
      body: "Turning data into decisions with AI, backed by two Microsoft certifications in Azure AI apps, agents and cloud solutions.",
    },
  ],
}

// Work history shown on the site. Only roles that are on the public record (LinkedIn) and backed by
// something a visitor can check; earlier contract roles stay off until they can be linked to evidence.
export type Role = {
  role: string
  org: string
  orgUrl?: string
  terms: string
  dates: string
  // ISO dates for structured data; `end` is left out for current roles.
  start?: string
  end?: string
  body: string
}

export const experience: Role[] = [
  {
    role: "Founder and web developer",
    org: "BlueGrid",
    orgUrl: "https://www.instagram.com/bluegrid_al",
    terms: "Own studio, Tirana",
    dates: "Now",
    body: "Websites, booking and online stores for businesses in Albania, from design to deployment. The live sites listed above are the proof.",
  },
  {
    role: "Software Engineer",
    org: "Filtonhayes Digital",
    terms: "Part-time, remote",
    dates: "Jan – Mar 2026",
    start: "2026-01",
    end: "2026-03",
    body: "Backend work on a fintech product with Node.js and NestJS, and an AI SaaS product shipped for a client.",
  },
]

export const education = [
  {
    title: "Officer cadet, Information Technology and Cyber Security",
    org: "Armed Forces Academy (AFA), Tirana",
    dates: "Graduating 2027",
    body: "Specialization in cyber, networks and AI intelligence. Represented the academy at the National Cybersecurity Marathon 2025 and placed 3rd.",
  },
  {
    title: "Microsoft Certified: Azure AI Cloud Developer and Azure AI Apps and Agents Developer",
    org: "Microsoft (exams AI-200 and AI-103)",
    dates: "September 2026",
    body: "Both associate certifications are verifiable on Microsoft Learn.",
  },
] as const

// The same history in Albanian, for the /sq pages.
export const experienceSq: Role[] = [
  {
    role: "Themelues dhe zhvillues web",
    org: "BlueGrid",
    orgUrl: "https://www.instagram.com/bluegrid_al",
    terms: "Studioja ime, Tiranë",
    dates: "Tani",
    body: "Faqe interneti, rezervime dhe dyqane online për biznese në Shqipëri, nga dizajni deri te publikimi. Faqet aktive më lart janë prova.",
  },
  {
    role: "Software Engineer",
    org: "Filtonhayes Digital",
    terms: "Me kohë të pjesshme, në distancë",
    dates: "Jan – Mar 2026",
    start: "2026-01",
    end: "2026-03",
    body: "Backend për një produkt fintech me Node.js dhe NestJS, dhe një produkt AI SaaS i dorëzuar për një klient.",
  },
]

export const educationSq = [
  {
    title: "Kadet oficer, Teknologji Informacioni dhe Siguri Kibernetike",
    org: "Akademia e Forcave të Armatosura (AFA), Tiranë",
    dates: "Diplomohem në 2027",
    body: "Specializim në kibernetikë, rrjete dhe inteligjencë artificiale. Përfaqësova akademinë në Maratonën Kombëtare të Sigurisë Kibernetike 2025 dhe zura vendin e 3-të.",
  },
  {
    title: "Microsoft Certified: Azure AI Cloud Developer dhe Azure AI Apps and Agents Developer",
    org: "Microsoft (provimet AI-200 dhe AI-103)",
    dates: "Shtator 2026",
    body: "Të dyja certifikimet associate verifikohen në Microsoft Learn.",
  },
] as const

// Milestones with dates that can be checked.
export const timeline = [
  {
    date: "December 2025",
    title: "3rd place, National Cybersecurity Marathon",
    body: "Student category, final round on the SimSpace cyber range, representing the Armed Forces Academy.",
    href: "https://aksk.gov.al/en/the-national-cybersecurity-marathon-2025-concludes/",
  },
  {
    date: "January – March 2026",
    title: "Software Engineer, Filtonhayes Digital",
    body: "Part-time and remote: backend work on a fintech product with Node.js and NestJS.",
  },
  {
    date: "May 2026",
    title: "Seven HackerRank certificates",
    body: "Including the Software Engineer and Frontend Developer (React) role certificates and SQL (Advanced).",
    href: "https://www.hackerrank.com/certificates/5450e4a1f617",
  },
  {
    date: "September 2026",
    title: "Microsoft Certified, twice",
    body: "Azure AI Cloud Developer Associate (AI-200) and Azure AI Apps and Agents Developer Associate (AI-103).",
    href: "https://learn.microsoft.com/en-us/users/arkellahi-2802/transcript/vn99ki9ryn38xye",
  },
  {
    date: "November 2026",
    title: "Started Nightshift Legends",
    body: "A mobile racing game I design, build and playtest myself, in Unity.",
    href: "https://www.arkellahi.com/nightshift-legends",
  },
  {
    date: "Now",
    title: "Open to full-time roles",
    body: "Building products, running BlueGrid, racing through Nightshift Legends builds and looking for an engineering team to join.",
  },
]
