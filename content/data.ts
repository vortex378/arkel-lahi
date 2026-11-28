// All site copy lives here. Every claim on the site should be something a
// recruiter can verify: a credential link, a live project, or public code.

export const personalInfo = {
  name: "ARKEL LAHI",
  tagline: "Full-Stack Developer — Microsoft Certified Azure AI Developer · Next.js · .NET · PostgreSQL",
  title: "Full-Stack Developer",
  location: "Tirana, Albania",
  specialization: "Full-Stack Development",
  email: "arkellahi82@gmail.com",
  website: "arkellahi.com",
  github: "https://github.com/vortex378",
  githubAlt: "https://github.com/silivex",
  githubLegacy: "https://github.com/arkellahi82-tech",
  linkedin: "https://linkedin.com/in/arkel-lahi",
  whatsapp: "https://wa.me/355697807864?text=Hi%20Arkel%2C%20I%E2%80%99d%20like%20to%20discuss%20a%20project.",
  responseTime: "Within 24 hours",
  availability: "Open to full-time remote roles and freelance projects",
}

export const certifications = [
  {
    name: "Microsoft Certified: Azure AI Cloud Developer Associate",
    issuer: "Microsoft",
    exam: "AI-200",
    issued: "Sep 2026",
    expires: "Sep 2027",
    credentialId: "22FFCBC8D0A4E937",
    verifyUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/ArkelLahi-2802/22FFCBC8D0A4E937?sharingId=148EDE65C2B05920",
    featured: true,
  },
  {
    name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    issuer: "Microsoft",
    exam: "AI-103",
    issued: "Sep 2026",
    expires: "Sep 2027",
    credentialId: "B40900221697D1E",
    verifyUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/ArkelLahi-2802/B40900221697D1E?sharingId=148EDE65C2B05920",
    featured: true,
  },
  {
    name: "Software Engineer (Role Certificate)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "5450E4A1F617",
    verifyUrl: "https://www.hackerrank.com/certificates/5450e4a1f617",
  },
  {
    name: "Frontend Developer (React) (Role Certificate)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "FB6BF266E559",
    verifyUrl: "https://www.hackerrank.com/certificates/fb6bf266e559",
  },
  {
    name: "SQL (Advanced)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "CB212E193142",
    verifyUrl: "https://www.hackerrank.com/certificates/cb212e193142",
  },
  {
    name: "Node.js · JavaScript · Angular · SQL (Intermediate)",
    issuer: "HackerRank",
    issued: "May 2026",
    verifyUrl: "https://www.hackerrank.com/certificates/918f662c04c2",
  },
]

export const transcriptUrl = "https://learn.microsoft.com/en-us/users/arkellahi-2802/transcript/vn99ki9ryn38xye"

// Verifiable facts only. Values that are not plain numbers (e.g. "3rd") are
// shown as-is instead of being animated.
export const achievements = [
  {
    value: "2",
    label: "Microsoft Certifications",
    description: "Azure AI Cloud Developer (AI-200) and Azure AI Apps and Agents Developer (AI-103), earned Sep 2026",
    href: transcriptUrl,
  },
  {
    value: "7",
    label: "HackerRank Certificates",
    description: "Verified role and skill certificates: Software Engineer, Frontend (React), SQL (Advanced) and more",
    href: "https://www.hackerrank.com/certificates/5450e4a1f617",
  },
  {
    value: "3rd",
    label: "Cybersecurity Marathon",
    description: "Third place, student category, National Cybersecurity Marathon 2025 (Albania's National Cyber Security Authority)",
    href: "https://aksk.gov.al/en/the-national-cybersecurity-marathon-2025-concludes/",
  },
  {
    value: "#2",
    label: "GitHub Activity, Albania",
    description: "Ranked #2 most active GitHub user in Albania on committers.top (account arkellahi82-tech)",
    href: "https://committers.top/albania.html",
  },
  {
    value: "15+",
    label: "Public Projects",
    description: "Open-source projects across Next.js, .NET, Go and Python, many with live demos, tests and CI",
    href: "https://github.com/vortex378",
  },
  {
    value: "4",
    label: "Live Client Sites",
    description: "Websites built for real businesses, including a multilingual tour booking site and an online store",
    href: "https://albaniatours-hub.com/en",
  },
]

// "Selected work" on the home page: real projects people can open.
export const experienceHighlights = [
  {
    title: "Business Software",
    description:
      "Approvals, scheduling and audit trails. WorkforceOS (Next.js, PostgreSQL) and Dispatchly (.NET 10, EF Core) — both with tests and CI.",
    icon: "building",
    href: "https://workforceos-sigma.vercel.app",
    linkLabel: "Open WorkforceOS",
  },
  {
    title: "Real Estate Pre-Sales Platform",
    description:
      "Floorline: interactive floor picker, unit pages, lead capture and a sales dashboard, with unit and end-to-end tests.",
    icon: "sparkles",
    href: "https://floorline-liart.vercel.app",
    linkLabel: "Open Floorline",
  },
  {
    title: "Client Websites",
    description:
      "A live multilingual tour booking site (English, Albanian, German, French) and other sites for local businesses through BlueGrid.",
    icon: "globe",
    href: "https://albaniatours-hub.com/en",
    linkLabel: "Visit Albanian Tours Hub",
  },
  {
    title: "Security & Cyber Training",
    description:
      "AFA BANK: a multiplayer Red/Blue team training platform with an atomic ledger, hashed sessions and rate-limited APIs.",
    icon: "shield",
    href: "https://github.com/vortex378/afa-bank",
    linkLabel: "View the code",
  },
]

export const services = [
  {
    title: "Website Development",
    subtitle: "Perfect for Small Businesses",
    features: [
      "Responsive Design",
      "Up to 5 Pages",
      "Contact Form",
      "Basic SEO",
      "Mobile Optimized",
      "2 Weeks Delivery",
    ],
    cta: "Contact on WhatsApp",
    recommended: true,
    badge: "⭐ MOST RECOMMENDED",
  },
  {
    title: "Technical Consulting",
    subtitle: "AI Features & App Fixes",
    features: [
      "AI Feature Integration (Azure AI)",
      "Fixing AI-Built Apps",
      "Code Review",
      "Architecture Planning",
      "Performance Optimization",
      "Flexible Schedule",
    ],
    cta: "Contact on WhatsApp",
    recommended: false,
  },
]

export const frontendSkills = [
  { name: "HTML5", level: 95 },
  { name: "CSS3", level: 90 },
  { name: "JavaScript", level: 90 },
  { name: "Responsive", level: 95 },
  { name: "UI/UX", level: 80 },
  { name: "Animations", level: 85 },
]

export const frameworkSkills = [
  { name: "React", level: 90 },
  { name: "Next.js", level: 90 },
  { name: "Tailwind CSS", level: 90 },
  { name: "Framer Motion / GSAP", level: 80 },
]

// Kept to what the public projects and certifications back up.
export const technicalSkills = {
  Languages: [
    { name: "TypeScript / JavaScript", level: 90 },
    { name: "C#", level: 75 },
    { name: "Python", level: 70 },
    { name: "SQL", level: 80 },
    { name: "Go", level: 65 },
  ],
  "Frameworks & Runtime": [
    { name: "Next.js", level: 90 },
    { name: "React", level: 90 },
    { name: "Node.js", level: 85 },
    { name: "ASP.NET Core / EF Core", level: 75 },
    { name: "NestJS", level: 70 },
  ],
  "AI & Cloud": [
    { name: "Microsoft Azure", level: 80 },
    { name: "Microsoft Foundry / AI Agents", level: 75 },
    { name: "Vercel", level: 90 },
    { name: "Cloudflare Workers", level: 70 },
    { name: "Docker", level: 70 },
  ],
  Data: [
    { name: "PostgreSQL", level: 85 },
    { name: "Supabase", level: 85 },
    { name: "SQL Server / SQLite", level: 70 },
    { name: "Kafka", level: 60 },
  ],
  "Testing & Delivery": [
    { name: "Playwright", level: 75 },
    { name: "xUnit / pytest", level: 70 },
    { name: "GitHub Actions", level: 80 },
    { name: "Git", level: 90 },
  ],
}

export const aboutBio = {
  title: "About Me",
  name: "Arkel Lahi",
  location: "Tirana, Albania",
  certified: "Microsoft Azure AI ×2",
  specialization: "Full-Stack Developer",
  focus: "Business Software · AI Apps · Web",
  description:
    "I'm a full-stack developer in Tirana, Albania, and a Microsoft Certified Azure AI Developer (AI-200 and AI-103). I build business software — approvals, scheduling, booking and payments — with Next.js, TypeScript, .NET and PostgreSQL, and I add AI features where they save real time. I run BlueGrid, a small studio building websites for local businesses, and I study IT and cybersecurity, where I placed third in the student category of Albania's 2025 National Cybersecurity Marathon. Everything listed on this site links to something you can check: a credential, a live project, or the code.",
}
