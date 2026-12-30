import type { Locale } from "@/lib/i18n"

// Copy for the hiring and specialization pages, in English and Albanian.
// Each page answers one search intent; claims point to something a visitor can check
// (a project, a certificate, a public profile). Nothing here is a metric or an outcome that isn't on record.

export type LandingId = "hire" | "dotnet" | "fullstack" | "ai" | "web"

export type Point = { title: string; body: string; href?: string; linkLabel?: string }

export type Section =
  | { kind: "points"; title: string; intro?: string; items: Point[] }
  | { kind: "projects"; title: string; intro?: string; slugs: string[] }
  | { kind: "stack"; title: string; groups: { name: string; items: string[] }[] }
  | { kind: "text"; title: string; paragraphs: string[] }

export type Landing = {
  path: string
  metaTitle: string
  description: string
  crumb: string
  kicker: string
  word: string
  h1: string
  lead: string
  tone: "azure" | "violet" | "ember" | "cyan"
  ctas: { href: string; label: string; primary?: boolean }[]
  sections: Section[]
  faq: { q: string; a: string }[]
  related: { href: string; label: string }[]
}

const en: Record<LandingId, Landing> = {
  hire: {
    path: "/hire",
    metaTitle: "Hire a software engineer in Tirana",
    description:
      "Hire Arkel Lahi, an Albanian software engineer for full-time roles, remote or in Tirana. .NET, Azure, React, Next.js and TypeScript, Microsoft Certified in Azure AI.",
    crumb: "Hire me",
    kicker: "Hiring",
    word: "Hire",
    h1: "Hiring a software engineer? Here's what you'd get.",
    lead: "I'm open to full-time roles, remote or in Tirana, and to remote collaboration on projects. Below is what I work with, what I've built, and how to check every claim.",
    tone: "cyan",
    ctas: [
      { href: "/contact", label: "Contact me", primary: true },
      { href: "https://www.linkedin.com/in/arkel-lahi", label: "LinkedIn" },
      { href: "/work", label: "See the projects" },
    ],
    sections: [
      {
        kind: "points",
        title: "What I bring to a team",
        items: [
          {
            title: "Full-stack product work",
            body: "Web apps with real business rules: roles, approvals, booking and audit trails, from the database schema to the interface.",
            href: "/full-stack-developer",
            linkLabel: "Full-stack work",
          },
          {
            title: ".NET and Azure",
            body: "C# APIs with ASP.NET Core and EF Core, and two Microsoft associate certifications in Azure AI (AI-200 and AI-103).",
            href: "/dotnet-azure-developer",
            linkLabel: ".NET and Azure",
          },
          {
            title: "AI features",
            body: "Assistants that answer from your own documents, extraction and agents, built with Azure AI services and checked against real inputs.",
            href: "/ai-development",
            linkLabel: "AI development",
          },
          {
            title: "Security habits",
            body: "Hashed sessions, rate limiting, parameterized SQL and strict headers by default. Officer cadet in cyber, networks and AI intelligence, and 3rd place in Albania's National Cybersecurity Marathon 2025.",
            href: "/about",
            linkLabel: "About me",
          },
        ],
      },
      { kind: "projects", title: "Work you can open and read", intro: "Each project has a live demo or preview and its full source on GitHub.", slugs: ["floorline", "afa-bank", "dispatchly", "workforceos"] },
      {
        kind: "points",
        title: "Experience and credentials",
        items: [
          { title: "Software Engineer, Filtonhayes Digital", body: "January to March 2026, part-time and remote: backend work on a fintech product with Node.js and NestJS, and an AI SaaS product shipped for a client." },
          { title: "BlueGrid, my web studio", body: "Websites, booking and online stores for businesses in Albania, several of them live today.", href: "/studio", linkLabel: "The studio" },
          {
            title: "Microsoft Certified, twice",
            body: "Azure AI Cloud Developer Associate (AI-200) and Azure AI Apps and Agents Developer Associate (AI-103), September 2026, verifiable on Microsoft Learn.",
            href: "/credentials",
            linkLabel: "All credentials",
          },
          { title: "Armed Forces Academy, Tirana", body: "Officer cadet in Information Technology and Cyber Security, graduating in 2027." },
        ],
      },
    ],
    faq: [
      { q: "Are you available for full-time roles?", a: "Yes. I'm looking for a full-time engineering role, remote or in Tirana, and I'm also open to remote collaboration on projects." },
      { q: "Where are you based, and what time zone?", a: "Tirana, Albania, on Central European Time (CET, UTC+1; CEST, UTC+2 in summer)." },
      { q: "What languages do you work in?", a: "English and Albanian." },
      { q: "Where can I see your full work history?", a: "On LinkedIn, and the projects on this site link to their source code so you can read how I work." },
    ],
    related: [
      { href: "/dotnet-azure-developer", label: ".NET and Azure" },
      { href: "/full-stack-developer", label: "Full-stack development" },
      { href: "/ai-development", label: "AI development" },
      { href: "/web-development", label: "Web development" },
    ],
  },

  dotnet: {
    path: "/dotnet-azure-developer",
    metaTitle: ".NET and Azure developer in Albania",
    description:
      "Arkel Lahi is a .NET and Azure developer in Tirana: C# APIs with ASP.NET Core and EF Core, SQL Server, and two Microsoft Certified Azure AI associate certifications.",
    crumb: ".NET and Azure",
    kicker: ".NET and Azure",
    word: ".NET",
    h1: ".NET and Azure developer in Tirana, Albania.",
    lead: "I build C# APIs with ASP.NET Core and EF Core, with tests around the rules that matter. On Azure I'm certified in AI development and cloud solutions (AI-200 and AI-103).",
    tone: "violet",
    ctas: [
      { href: "/hire", label: "Hire me", primary: true },
      { href: "/work/dispatchly", label: "Read the .NET case study" },
    ],
    sections: [
      {
        kind: "points",
        title: "What I do with .NET",
        items: [
          { title: "Minimal APIs on ASP.NET Core", body: "Small, explicit endpoints with validation at the edge and the business rules kept in plain, testable code." },
          { title: "EF Core and SQL Server", body: "Relational models with EF Core, SQLite for local development and the SQL Server provider for the cloud." },
          { title: "Tests where they count", body: "xUnit tests around scheduling and status rules, run in GitHub Actions on every push." },
          { title: "Containers", body: "A Dockerfile for the API, so it runs the same way locally and in the cloud." },
        ],
      },
      {
        kind: "points",
        title: "What the Azure certifications cover",
        intro: "Both are Microsoft associate certifications, earned in September 2026 and verifiable on Microsoft Learn.",
        items: [
          {
            title: "AI-200: Azure AI Cloud Developer Associate",
            body: "Containerized solutions on Azure, AI solutions with Azure data services, connecting to and consuming Azure services, and securing, monitoring and troubleshooting them.",
            href: "/credentials",
            linkLabel: "Verify",
          },
          {
            title: "AI-103: Azure AI Apps and Agents Developer Associate",
            body: "Planning and managing Azure AI solutions, generative AI and agentic solutions, computer vision, and text analysis and information extraction.",
            href: "/credentials",
            linkLabel: "Verify",
          },
        ],
      },
      { kind: "projects", title: "The .NET project to read", intro: "Dispatchly is my open .NET 10 project. Its README is honest about what is a demo and what's next.", slugs: ["dispatchly"] },
      {
        kind: "stack",
        title: "Tools",
        groups: [
          { name: "Backend", items: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "xUnit"] },
          { name: "Data", items: ["SQL Server", "SQLite", "PostgreSQL"] },
          { name: "Cloud", items: ["Microsoft Azure", "Azure AI services", "Docker", "GitHub Actions"] },
        ],
      },
    ],
    faq: [
      { q: "Have you shipped .NET in production?", a: "My public .NET work is Dispatchly, an open-source demo with a local database and tests. My production work so far has been in Node.js, NestJS and Next.js; the .NET and Azure side is what I'm certified in and looking to do full time." },
      { q: "Can you work on an existing .NET codebase?", a: "Yes. I read the tests and the data model first, then make small, reviewed changes." },
    ],
    related: [
      { href: "/ai-development", label: "AI development" },
      { href: "/full-stack-developer", label: "Full-stack development" },
      { href: "/hire", label: "Hire me" },
    ],
  },

  fullstack: {
    path: "/full-stack-developer",
    metaTitle: "Full-stack developer: React, Next.js, Node.js and .NET",
    description:
      "Full-stack developer in Tirana, Albania. Next.js, React and TypeScript on the front, Node.js, NestJS and .NET on the back, PostgreSQL underneath, with tests and CI.",
    crumb: "Full-stack development",
    kicker: "Full-stack",
    word: "Stack",
    h1: "Full-stack developer, from the database to the last pixel.",
    lead: "I take features end to end: data model, API, business rules, interface and deployment. The projects below show how, with live demos and the source code.",
    tone: "azure",
    ctas: [
      { href: "/hire", label: "Hire me", primary: true },
      { href: "/work", label: "All projects" },
    ],
    sections: [
      {
        kind: "points",
        title: "How I build",
        items: [
          { title: "Rules first", body: "Business rules live in plain functions or the database, not in hidden buttons. A state machine says which transitions are allowed, and tests prove the rest are refused." },
          { title: "Consistent under pressure", body: "Row locks, optimistic versions and idempotency keys, so two people clicking at once can't both win." },
          { title: "Fast, accessible interfaces", body: "React and Next.js with server rendering, keyboard support and status that never relies on color alone." },
          { title: "Shipped with checks", body: "Unit and end-to-end tests, lint and type checks in CI on every push, and preview deploys." },
        ],
      },
      { kind: "projects", title: "Projects that show it", slugs: ["floorline", "workforceos", "afa-bank", "routepulse"] },
      {
        kind: "stack",
        title: "Tools",
        groups: [
          { name: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"] },
          { name: "Backend", items: ["Node.js", "NestJS", "ASP.NET Core", "Go", "Cloudflare Workers"] },
          { name: "Data", items: ["PostgreSQL", "Supabase", "SQL Server", "SQLite", "Kafka"] },
          { name: "Quality", items: ["Vitest", "Playwright", "xUnit", "GitHub Actions"] },
        ],
      },
    ],
    faq: [
      { q: "Frontend or backend?", a: "Both. I'm most useful on features that cross the line, where the data model and the interface have to agree." },
      { q: "Do you write tests?", a: "Yes. Each project page lists its tests and what they cover, and links to them." },
    ],
    related: [
      { href: "/dotnet-azure-developer", label: ".NET and Azure" },
      { href: "/web-development", label: "Web development" },
      { href: "/hire", label: "Hire me" },
    ],
  },

  ai: {
    path: "/ai-development",
    metaTitle: "AI developer: Azure AI apps, agents and assistants",
    description:
      "AI development with Azure AI by Arkel Lahi, Microsoft Certified Azure AI Apps and Agents Developer (AI-103): assistants grounded in your documents, extraction and agents.",
    crumb: "AI development",
    kicker: "AI development",
    word: "AI",
    h1: "AI features that answer from your data, not from guesswork.",
    lead: "I'm Microsoft Certified in Azure AI apps and agents (AI-103) and Azure AI cloud development (AI-200). I build AI into products where it helps and keep it measurable.",
    tone: "violet",
    ctas: [
      { href: "/hire", label: "Hire me", primary: true },
      { href: "/credentials", label: "View the certifications" },
    ],
    sections: [
      {
        kind: "points",
        title: "What I build",
        items: [
          { title: "Assistants grounded in your documents", body: "Answers drawn from your own files, with the source shown, so people can check them." },
          { title: "Extraction and classification", body: "Turning documents and messages into structured data with text analysis and information extraction." },
          { title: "Agents for busywork", body: "Agents that take a defined task end to end, with limits on what they may do and a person in the loop where it matters." },
          { title: "AI inside existing products", body: "Features added to a web app you already run, behind the same authentication and logging." },
        ],
      },
      {
        kind: "points",
        title: "How I keep it reliable",
        items: [
          { title: "Test sets before launch", body: "A set of real questions with expected answers, run on every change, so a prompt tweak can't quietly break things." },
          { title: "Guard rails", body: "Clear scope, refusal when the sources don't cover a question, and no secrets in prompts." },
          { title: "Cost and latency in view", body: "Pick the smallest model that passes the tests, cache what repeats and log usage." },
        ],
      },
      {
        kind: "text",
        title: "On the record",
        paragraphs: [
          "At Filtonhayes Digital (January to March 2026) I worked on an AI SaaS product shipped for a client. Both Microsoft certifications are verifiable on Microsoft Learn.",
        ],
      },
    ],
    faq: [
      { q: "Which models and platforms?", a: "Azure AI services and Microsoft Foundry are what I'm certified in. I choose the model per task after testing it against your data." },
      { q: "Can you add AI to an app we already have?", a: "Yes. That's usually the best place to start: one feature, one measurable job, then expand." },
    ],
    related: [
      { href: "/dotnet-azure-developer", label: ".NET and Azure" },
      { href: "/full-stack-developer", label: "Full-stack development" },
      { href: "/hire", label: "Hire me" },
    ],
  },

  web: {
    path: "/web-development",
    metaTitle: "Web developer in Tirana: fast Next.js websites",
    description:
      "Web development by Arkel Lahi in Tirana: fast Next.js and React sites, multilingual SEO, accessibility and Core Web Vitals, with live sites to check.",
    crumb: "Web development",
    kicker: "Web development",
    word: "Web",
    h1: "Web developer in Tirana, building sites that load fast and get found.",
    lead: "Next.js and React sites with clean HTML, structured data, multilingual pages and Core Web Vitals in mind. Several are live; open them and judge.",
    tone: "ember",
    ctas: [
      { href: "/hire", label: "Hire me", primary: true },
      { href: "/studio", label: "Website for your business? See BlueGrid" },
    ],
    sections: [
      {
        kind: "points",
        title: "How I build for the web",
        items: [
          { title: "Speed first", body: "Content in the server HTML, images sized for the screen, fonts preloaded, and heavy effects loaded after the first paint." },
          { title: "Found in search", body: "One clear topic per page, unique titles and descriptions, canonical URLs, sitemaps and structured data that matches what's on the page." },
          { title: "Multilingual done properly", body: "Real pages per language with reciprocal hreflang, never machine-swapped text on one URL." },
          { title: "Accessible", body: "Semantic HTML, keyboard support, visible focus, reduced-motion support and readable contrast." },
        ],
      },
      { kind: "projects", title: "Projects with multilingual SEO", slugs: ["albanian-tours-hub", "floorline"] },
      {
        kind: "text",
        title: "Live sites",
        paragraphs: [
          "Jeclaire, Pizza Selvia, Bujtina Portokallja, Albanian Tours Hub and Lujon Flowers are live sites I built or rebuilt. The full list, with links, is on the home page and the BlueGrid studio page.",
        ],
      },
    ],
    faq: [
      { q: "I need a website for my business. Where do I start?", a: "The BlueGrid studio page covers business websites, booking and online stores, with examples and a WhatsApp link." },
      { q: "Do you guarantee a first-page ranking?", a: "No one honestly can. I build the technical foundation and clear content that search engines need; ranking also depends on competition, links and time." },
    ],
    related: [
      { href: "/studio", label: "BlueGrid studio" },
      { href: "/full-stack-developer", label: "Full-stack development" },
      { href: "/engineering", label: "Engineering journal" },
    ],
  },
}

const sq: Record<LandingId, Landing> = {
  hire: {
    path: "/sq/punesim",
    metaTitle: "Punëso një inxhinier softueri në Tiranë",
    description:
      "Arkel Lahi, inxhinier softueri shqiptar, i hapur për punë me kohë të plotë, në distancë ose në Tiranë. .NET, Azure, React, Next.js dhe TypeScript, Microsoft Certified në Azure AI.",
    crumb: "Më punëso",
    kicker: "Punësim",
    word: "Punë",
    h1: "Kërkoni një inxhinier softueri? Ja çfarë sjell.",
    lead: "Jam i hapur për punë me kohë të plotë, në distancë ose në Tiranë, si dhe për bashkëpunim në distancë në projekte. Më poshtë: me çfarë punoj, çfarë kam ndërtuar dhe si ta verifikoni secilën pikë.",
    tone: "cyan",
    ctas: [
      { href: "/sq/kontakt", label: "Më kontaktoni", primary: true },
      { href: "https://www.linkedin.com/in/arkel-lahi", label: "LinkedIn" },
      { href: "/sq/projektet", label: "Shihni projektet" },
    ],
    sections: [
      {
        kind: "points",
        title: "Çfarë i sjell një ekipi",
        items: [
          {
            title: "Produkte full-stack",
            body: "Aplikacione web me rregulla reale biznesi: role, miratime, rezervime dhe gjurmë auditimi, nga skema e databazës deri te ndërfaqja.",
            href: "/sq/programues-full-stack",
            linkLabel: "Full-stack",
          },
          {
            title: ".NET dhe Azure",
            body: "API në C# me ASP.NET Core dhe EF Core, dhe dy certifikime associate të Microsoft në Azure AI (AI-200 dhe AI-103).",
            href: "/sq/programues-dotnet-azure",
            linkLabel: ".NET dhe Azure",
          },
          {
            title: "Funksione me AI",
            body: "Asistentë që përgjigjen nga dokumentet tuaja, nxjerrje të dhënash dhe agjentë, me shërbimet e Azure AI dhe të testuar me raste reale.",
            href: "/sq/inteligjence-artificiale",
            linkLabel: "Inteligjencë artificiale",
          },
          {
            title: "Siguri si zakon",
            body: "Sesione të hash-uara, kufizim kërkesash, SQL me parametra dhe header-a të rreptë që në fillim. Kadet oficer në kibernetikë, rrjete dhe inteligjencë artificiale, dhe vendi i 3-të në Maratonën Kombëtare të Sigurisë Kibernetike 2025.",
            href: "/sq/rreth-meje",
            linkLabel: "Rreth meje",
          },
        ],
      },
      { kind: "projects", title: "Punë që mund ta hapni dhe ta lexoni", intro: "Çdo projekt ka një demo ose parapamje të gjallë dhe kodin e plotë në GitHub.", slugs: ["floorline", "afa-bank", "dispatchly", "workforceos"] },
      {
        kind: "points",
        title: "Përvoja dhe certifikimet",
        items: [
          { title: "Software Engineer, Filtonhayes Digital", body: "Janar deri mars 2026, me kohë të pjesshme dhe në distancë: backend për një produkt fintech me Node.js dhe NestJS, dhe një produkt AI SaaS i dorëzuar për një klient." },
          { title: "BlueGrid, studioja ime web", body: "Faqe interneti, rezervime dhe dyqane online për biznese në Shqipëri, disa prej tyre aktive sot.", href: "/studio", linkLabel: "Studioja" },
          {
            title: "Dy herë Microsoft Certified",
            body: "Azure AI Cloud Developer Associate (AI-200) dhe Azure AI Apps and Agents Developer Associate (AI-103), shtator 2026, të verifikueshme në Microsoft Learn.",
            href: "/sq/certifikimet",
            linkLabel: "Të gjitha certifikimet",
          },
          { title: "Akademia e Forcave të Armatosura, Tiranë", body: "Kadet oficer në Teknologji Informacioni dhe Siguri Kibernetike, diplomohem në 2027." },
        ],
      },
    ],
    faq: [
      { q: "Jeni i lirë për punë me kohë të plotë?", a: "Po. Kërkoj një pozicion inxhinierik me kohë të plotë, në distancë ose në Tiranë, dhe jam i hapur edhe për bashkëpunim në distancë në projekte." },
      { q: "Ku ndodheni dhe në cilën zonë kohore?", a: "Në Tiranë, në orën e Evropës Qendrore (CET, UTC+1; CEST, UTC+2 në verë)." },
      { q: "Në cilat gjuhë punoni?", a: "Shqip dhe anglisht." },
      { q: "Ku mund ta shoh historikun e plotë të punës?", a: "Në LinkedIn. Projektet në këtë faqe kanë lidhje me kodin burimor, që të shihni si punoj." },
    ],
    related: [
      { href: "/sq/programues-dotnet-azure", label: ".NET dhe Azure" },
      { href: "/sq/programues-full-stack", label: "Zhvillim full-stack" },
      { href: "/sq/inteligjence-artificiale", label: "Inteligjencë artificiale" },
      { href: "/sq/zhvillim-web", label: "Zhvillim web" },
    ],
  },

  dotnet: {
    path: "/sq/programues-dotnet-azure",
    metaTitle: "Programues .NET dhe Azure në Shqipëri",
    description:
      "Arkel Lahi, programues .NET dhe Azure në Tiranë: API në C# me ASP.NET Core dhe EF Core, SQL Server dhe dy certifikime Microsoft Certified në Azure AI.",
    crumb: ".NET dhe Azure",
    kicker: ".NET dhe Azure",
    word: ".NET",
    h1: "Programues .NET dhe Azure në Tiranë.",
    lead: "Ndërtoj API në C# me ASP.NET Core dhe EF Core, me teste rreth rregullave që kanë rëndësi. Në Azure jam i certifikuar për zhvillim me AI dhe zgjidhje cloud (AI-200 dhe AI-103).",
    tone: "violet",
    ctas: [
      { href: "/sq/punesim", label: "Më punëso", primary: true },
      { href: "/work/dispatchly", label: "Lexoni projektin në .NET (anglisht)" },
    ],
    sections: [
      {
        kind: "points",
        title: "Çfarë bëj me .NET",
        items: [
          { title: "Minimal API me ASP.NET Core", body: "Endpoint-e të vogla dhe të qarta, me validim në hyrje dhe rregullat e biznesit në kod të thjeshtë e të testueshëm." },
          { title: "EF Core dhe SQL Server", body: "Modele relacionale me EF Core, SQLite për zhvillim lokal dhe provider-in e SQL Server për cloud." },
          { title: "Teste aty ku duhen", body: "Teste xUnit për rregullat e planifikimit dhe të statusit, që ekzekutohen në GitHub Actions në çdo push." },
          { title: "Kontejnerë", body: "Një Dockerfile për API-në, që të punojë njësoj lokalisht dhe në cloud." },
        ],
      },
      {
        kind: "points",
        title: "Çfarë mbulojnë certifikimet e Azure",
        intro: "Të dyja janë certifikime associate të Microsoft, të fituara në shtator 2026 dhe të verifikueshme në Microsoft Learn.",
        items: [
          {
            title: "AI-200: Azure AI Cloud Developer Associate",
            body: "Zgjidhje me kontejnerë në Azure, zgjidhje AI me shërbimet e të dhënave të Azure, lidhja dhe përdorimi i shërbimeve të Azure, si dhe siguria, monitorimi dhe zgjidhja e problemeve.",
            href: "/sq/certifikimet",
            linkLabel: "Verifiko",
          },
          {
            title: "AI-103: Azure AI Apps and Agents Developer Associate",
            body: "Planifikimi dhe menaxhimi i zgjidhjeve Azure AI, AI gjenerative dhe agjentë, vizion kompjuterik, analizë teksti dhe nxjerrje informacioni.",
            href: "/sq/certifikimet",
            linkLabel: "Verifiko",
          },
        ],
      },
      { kind: "projects", title: "Projekti në .NET", intro: "Dispatchly është projekti im i hapur në .NET 10. README-ja thotë qartë çfarë është demo dhe çfarë vjen më pas.", slugs: ["dispatchly"] },
      {
        kind: "stack",
        title: "Mjetet",
        groups: [
          { name: "Backend", items: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "xUnit"] },
          { name: "Të dhëna", items: ["SQL Server", "SQLite", "PostgreSQL"] },
          { name: "Cloud", items: ["Microsoft Azure", "Azure AI services", "Docker", "GitHub Actions"] },
        ],
      },
    ],
    faq: [
      { q: "Keni punuar me .NET në prodhim?", a: "Puna ime publike në .NET është Dispatchly, një demo me kod të hapur, databazë lokale dhe teste. Puna ime në prodhim deri tani ka qenë me Node.js, NestJS dhe Next.js; .NET dhe Azure janë fushat ku jam i certifikuar dhe ku dua të punoj me kohë të plotë." },
      { q: "Mund të punoni mbi një projekt ekzistues në .NET?", a: "Po. Lexoj fillimisht testet dhe modelin e të dhënave, pastaj bëj ndryshime të vogla, të rishikuara." },
    ],
    related: [
      { href: "/sq/inteligjence-artificiale", label: "Inteligjencë artificiale" },
      { href: "/sq/programues-full-stack", label: "Zhvillim full-stack" },
      { href: "/sq/punesim", label: "Më punëso" },
    ],
  },

  fullstack: {
    path: "/sq/programues-full-stack",
    metaTitle: "Programues full-stack: React, Next.js, Node.js dhe .NET",
    description:
      "Programues full-stack në Tiranë. Next.js, React dhe TypeScript në frontend, Node.js, NestJS dhe .NET në backend, PostgreSQL poshtë tyre, me teste dhe CI.",
    crumb: "Zhvillim full-stack",
    kicker: "Full-stack",
    word: "Stack",
    h1: "Programues full-stack, nga databaza deri te pikseli i fundit.",
    lead: "I marr funksionet nga fillimi në fund: modeli i të dhënave, API, rregullat e biznesit, ndërfaqja dhe publikimi. Projektet më poshtë e tregojnë këtë, me demo të gjalla dhe kodin burimor.",
    tone: "azure",
    ctas: [
      { href: "/sq/punesim", label: "Më punëso", primary: true },
      { href: "/sq/projektet", label: "Të gjitha projektet" },
    ],
    sections: [
      {
        kind: "points",
        title: "Si ndërtoj",
        items: [
          { title: "Rregullat të parat", body: "Rregullat e biznesit jetojnë në funksione të thjeshta ose në databazë, jo në butona të fshehur. Një makinë gjendjesh përcakton cilat kalime lejohen, dhe testet provojnë që të tjerat refuzohen." },
          { title: "Të qëndrueshme nën ngarkesë", body: "Kyçje rreshtash, versione optimiste dhe çelësa idempotence, që dy persona që klikojnë njëkohësisht të mos fitojnë të dy." },
          { title: "Ndërfaqe të shpejta dhe të aksesueshme", body: "React dhe Next.js me renderim në server, mbështetje për tastierë dhe status që nuk mbështetet vetëm te ngjyra." },
          { title: "Publikim me kontrolle", body: "Teste njësi dhe end-to-end, lint dhe kontroll tipesh në CI në çdo push, dhe publikime paraprake." },
        ],
      },
      { kind: "projects", title: "Projekte që e tregojnë", slugs: ["floorline", "workforceos", "afa-bank", "routepulse"] },
      {
        kind: "stack",
        title: "Mjetet",
        groups: [
          { name: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"] },
          { name: "Backend", items: ["Node.js", "NestJS", "ASP.NET Core", "Go", "Cloudflare Workers"] },
          { name: "Të dhëna", items: ["PostgreSQL", "Supabase", "SQL Server", "SQLite", "Kafka"] },
          { name: "Cilësia", items: ["Vitest", "Playwright", "xUnit", "GitHub Actions"] },
        ],
      },
    ],
    faq: [
      { q: "Frontend apo backend?", a: "Të dyja. Jam më i dobishëm në funksione që kalojnë kufirin, ku modeli i të dhënave dhe ndërfaqja duhet të përputhen." },
      { q: "Shkruani teste?", a: "Po. Faqja e çdo projekti tregon testet dhe çfarë mbulojnë, me lidhje drejt tyre." },
    ],
    related: [
      { href: "/sq/programues-dotnet-azure", label: ".NET dhe Azure" },
      { href: "/sq/zhvillim-web", label: "Zhvillim web" },
      { href: "/sq/punesim", label: "Më punëso" },
    ],
  },

  ai: {
    path: "/sq/inteligjence-artificiale",
    metaTitle: "Zhvillim me inteligjencë artificiale: Azure AI, agjentë dhe asistentë",
    description:
      "Zhvillim me inteligjencë artificiale nga Arkel Lahi, Microsoft Certified Azure AI Apps and Agents Developer (AI-103): asistentë mbi dokumentet tuaja, nxjerrje të dhënash dhe agjentë.",
    crumb: "Inteligjencë artificiale",
    kicker: "Inteligjencë artificiale",
    word: "AI",
    h1: "Funksione AI që përgjigjen nga të dhënat tuaja, jo me hamendje.",
    lead: "Jam Microsoft Certified në aplikacione dhe agjentë Azure AI (AI-103) dhe në zhvillim cloud me Azure AI (AI-200). E fus AI-në në produkte aty ku ndihmon dhe e mbaj të matshme.",
    tone: "violet",
    ctas: [
      { href: "/sq/punesim", label: "Më punëso", primary: true },
      { href: "/sq/certifikimet", label: "Shihni certifikimet" },
    ],
    sections: [
      {
        kind: "points",
        title: "Çfarë ndërtoj",
        items: [
          { title: "Asistentë mbi dokumentet tuaja", body: "Përgjigje të marra nga skedarët tuaj, me burimin të dukshëm, që njerëzit t'i kontrollojnë." },
          { title: "Nxjerrje dhe klasifikim", body: "Dokumente dhe mesazhe të kthyera në të dhëna të strukturuara me analizë teksti dhe nxjerrje informacioni." },
          { title: "Agjentë për punët e përsëritura", body: "Agjentë që e çojnë një detyrë të përcaktuar deri në fund, me kufij për çfarë lejohen të bëjnë dhe me një person në zinxhir aty ku ka rëndësi." },
          { title: "AI brenda produkteve ekzistuese", body: "Funksione të shtuara në një aplikacion web që e keni tashmë, pas të njëjtit autentifikim dhe regjistrim." },
        ],
      },
      {
        kind: "points",
        title: "Si e mbaj të besueshme",
        items: [
          { title: "Grup testesh para publikimit", body: "Një grup pyetjesh reale me përgjigjet e pritura, që ekzekutohet në çdo ndryshim, që një ndryshim i prompt-it të mos prishë gjëra pa u vënë re." },
          { title: "Kufij të qartë", body: "Fushë e përcaktuar, refuzim kur burimet nuk e mbulojnë pyetjen dhe asnjë sekret në prompt." },
          { title: "Kosto dhe vonesë nën kontroll", body: "Modeli më i vogël që kalon testet, ruajtje në cache e asaj që përsëritet dhe regjistrim i përdorimit." },
        ],
      },
      {
        kind: "text",
        title: "Të dokumentuara",
        paragraphs: [
          "Në Filtonhayes Digital (janar deri mars 2026) punova në një produkt AI SaaS të dorëzuar për një klient. Të dyja certifikimet e Microsoft verifikohen në Microsoft Learn.",
        ],
      },
    ],
    faq: [
      { q: "Me cilat modele dhe platforma?", a: "Shërbimet e Azure AI dhe Microsoft Foundry janë ato ku jam i certifikuar. Modelin e zgjedh për çdo detyrë pasi e testoj me të dhënat tuaja." },
      { q: "Mund të shtoni AI në një aplikacion që kemi tashmë?", a: "Po. Zakonisht është vendi më i mirë për të nisur: një funksion, një detyrë e matshme, pastaj zgjerim." },
    ],
    related: [
      { href: "/sq/programues-dotnet-azure", label: ".NET dhe Azure" },
      { href: "/sq/programues-full-stack", label: "Zhvillim full-stack" },
      { href: "/sq/punesim", label: "Më punëso" },
    ],
  },

  web: {
    path: "/sq/zhvillim-web",
    metaTitle: "Zhvillues web në Tiranë: faqe të shpejta me Next.js",
    description:
      "Zhvillim web nga Arkel Lahi në Tiranë: faqe të shpejta me Next.js dhe React, SEO shumëgjuhëshe, aksesueshmëri dhe Core Web Vitals, me faqe aktive për t'i parë.",
    crumb: "Zhvillim web",
    kicker: "Zhvillim web",
    word: "Web",
    h1: "Zhvillues web në Tiranë, për faqe që hapen shpejt dhe gjenden në kërkim.",
    lead: "Faqe me Next.js dhe React, me HTML të pastër, të dhëna të strukturuara, faqe në disa gjuhë dhe Core Web Vitals në vëmendje. Disa janë aktive; hapini dhe gjykoni vetë.",
    tone: "ember",
    ctas: [
      { href: "/sq/punesim", label: "Më punëso", primary: true },
      { href: "/studio", label: "Faqe për biznesin tuaj? BlueGrid (anglisht)" },
    ],
    sections: [
      {
        kind: "points",
        title: "Si ndërtoj për web",
        items: [
          { title: "Shpejtësia e para", body: "Përmbajtja në HTML-në e serverit, imazhe sa ekrani, fonte të parangarkuara dhe efektet e rënda pas shfaqjes së parë." },
          { title: "E gjetshme në kërkim", body: "Një temë e qartë për faqe, tituj dhe përshkrime unike, URL kanonike, sitemap dhe të dhëna të strukturuara që përputhen me faqen." },
          { title: "Shumëgjuhësi e bërë mirë", body: "Faqe të vërteta për çdo gjuhë me hreflang reciprok, jo tekst i ndërruar automatikisht në të njëjtën URL." },
          { title: "E aksesueshme", body: "HTML semantik, mbështetje për tastierë, fokus i dukshëm, respektim i lëvizjes së reduktuar dhe kontrast i lexueshëm." },
        ],
      },
      { kind: "projects", title: "Projekte me SEO në disa gjuhë", slugs: ["albanian-tours-hub", "floorline"] },
      {
        kind: "text",
        title: "Faqe aktive",
        paragraphs: [
          "Jeclaire, Pizza Selvia, Bujtina Portokallja, Albanian Tours Hub dhe Lujon Flowers janë faqe aktive që i kam ndërtuar ose rindërtuar. Lista e plotë, me lidhje, është në faqen kryesore dhe në faqen e studios BlueGrid.",
        ],
      },
    ],
    faq: [
      { q: "Më duhet një faqe për biznesin tim. Nga nis?", a: "Faqja e studios BlueGrid shpjegon faqet për biznese, rezervimet dhe dyqanet online, me shembuj dhe lidhje për WhatsApp." },
      { q: "Garantoni vendin e parë në Google?", a: "Askush nuk mund ta garantojë me ndershmëri. Ndërtoj bazën teknike dhe përmbajtjen e qartë që u duhen motorëve të kërkimit; renditja varet edhe nga konkurrenca, lidhjet dhe koha." },
    ],
    related: [
      { href: "/studio", label: "Studioja BlueGrid" },
      { href: "/sq/programues-full-stack", label: "Zhvillim full-stack" },
      { href: "/sq/artikuj", label: "Artikuj" },
    ],
  },
}

export const landing: Record<Locale, Record<LandingId, Landing>> = { en, sq }

// Short Albanian descriptions of the projects, for project lists on Albanian pages.
// The full case studies are in English.
export const projectsSq: Record<string, { kind: string; line: string }> = {
  floorline: {
    kind: "Platformë para-shitjesh për apartamente",
    line: "Blerësit zgjedhin apartamentin kat pas kati në një ndërtesë interaktive; ekipi i shitjes menaxhon rezervimet, çmimet dhe kontaktet.",
  },
  "afa-bank": {
    kind: "Platformë trajnimi për sigurinë kibernetike",
    line: "Ekipet Red dhe Blue punojnë brenda një banke virtuale, hetojnë një incident dhe dorëzojnë raporte që i vlerëson instruktori.",
  },
  workforceos: {
    kind: "Orë pune dhe miratime",
    line: "Punonjësit regjistrojnë orët dhe menaxheri i miraton ose i refuzon; çdo vendim ruhet në PostgreSQL me gjurmë auditimi.",
  },
  dispatchly: {
    kind: "Planifikim teknikësh në terren",
    line: "API në .NET 10 me ASP.NET Core dhe EF Core, që nuk lejon dy punë të mbivendosura për të njëjtin teknik.",
  },
  routepulse: {
    kind: "Gjurmim dërgesash me ngjarje",
    line: "Go, Kafka dhe PostgreSQL me outbox transaksional, që trajtojnë skanimet e dyfishta dhe ato në rend të gabuar.",
  },
  "albanian-tours-hub": {
    kind: "Faqe interneti për një klient",
    line: "Faqe turistike në katër gjuhë me itinerare, udhëzues udhëtimi dhe rezervim përmes WhatsApp.",
  },
}
