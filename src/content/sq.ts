// Albanian copy that more than one /sq page uses.
import { liveSites, type LiveSite } from "@/content/site"

const notesSq: Record<string, string> = {
  Jeclaire: "Dyqan premium për kujdesin e lëkurës në Shqipëri, me gjetës rutinash dhe karta dhuratë",
  "Pizza Selvia": "Piceri në Tiranë: menu e plotë me kërkim, shqip dhe anglisht",
  "Selvia Management": "Aplikacioni i stafit të picerisë, pas hyrjes me llogari",
  "Bujtina Portokallja": "Bujtinë dhe restorant në Levan, Fier",
  "Albanian Tours Hub": "Rezervim turesh në disa gjuhë",
  "Lujon Flowers": "Faqe dygjuhëshe për një luleshitës",
  "Cobra Community": "Forum dhe statistika live për një komunitet Counter-Strike 1.6",
  "Zombyy.NET": "Shtëpia e një serveri zombie në Counter-Strike 1.6",
}

export const liveSitesSq = (group: LiveSite["group"]): LiveSite[] =>
  liveSites.filter((s) => s.group === group).map((s) => ({ ...s, note: notesSq[s.name] ?? s.note }))

export const capabilitiesSq = [
  {
    title: "Produkte full-stack",
    body: "Aplikacione web me rregulla reale biznesi: role, miratime, rezervime, pagesa dhe gjurmë auditimi, nga databaza deri te pikseli i fundit.",
  },
  {
    title: "Funksione AI në Azure",
    body: "Asistentë që përgjigjen nga dokumentet tuaja dhe agjentë që automatizojnë punët e përsëritura, të ndërtuar dhe publikuar në Microsoft Azure.",
  },
  {
    title: "Siguri që në fillim",
    body: "Sesione të hash-uara, kufizim kërkesash, SQL me parametra dhe header-a të rreptë janë pika e nisjes, jo një shtesë e mëvonshme.",
  },
  {
    title: "Testuar dhe publikuar",
    body: "Teste njësi dhe end-to-end, CI në çdo push dhe publikime paraprake, që ndryshimet të arrijnë në prodhim pa rrezik.",
  },
]

export const specializationsSq = [
  { href: "/sq/programues-dotnet-azure", label: ".NET dhe Azure" },
  { href: "/sq/programues-full-stack", label: "Zhvillim full-stack" },
  { href: "/sq/inteligjence-artificiale", label: "Inteligjencë artificiale" },
  { href: "/sq/zhvillim-web", label: "Zhvillim web" },
]
