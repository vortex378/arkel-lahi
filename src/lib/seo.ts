import type { Metadata } from "next"
import { award, education, game, microsoftCerts, person } from "@/content/site"
import { languageAlternates, localeOf } from "@/lib/i18n"

export const site = person.site

/**
 * The link-preview picture. Next replaces a parent's openGraph object with the page's own, so the
 * opengraph-image file is not inherited: every page has to name it, or shared links show no image.
 */
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Arkel Lahi, software engineer in Tirana, Albania. Microsoft Certified in Azure AI",
}

// Stable identifiers so every page's JSON-LD refers to the same entities.
export const ids = {
  person: `${site}/#person`,
  website: `${site}/#website`,
  game: `${site}/${game.slug}#game`,
}

type MetaInput = {
  title: string
  description: string
  path: string
  // "absolute" skips the "— Arkel Lahi" template (used for the home pages).
  absoluteTitle?: boolean
  type?: "website" | "profile" | "article"
  noindex?: boolean
  publishedTime?: string
  modifiedTime?: string
}

/** Unique title, description, canonical and (where a translation exists) reciprocal hreflang for one page. */
export function pageMeta({ title, description, path, absoluteTitle, type = "website", noindex, publishedTime, modifiedTime }: MetaInput): Metadata {
  const locale = localeOf(path)
  const languages = languageAlternates(path)
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: {
      type,
      url: path,
      siteName: person.name,
      title,
      description,
      locale: locale === "sq" ? "sq_AL" : "en_US",
      images: [shareImage],
      alternateLocale: languages ? [locale === "sq" ? "en_US" : "sq_AL"] : undefined,
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [site] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

/** The person behind the site. Every other node points back to this @id. */
export function personNode(locale: "en" | "sq" = "en") {
  return {
    "@type": "Person",
    "@id": ids.person,
    name: person.name,
    url: site,
    image: `${site}/opengraph-image`,
    jobTitle: locale === "sq" ? "Inxhinier softueri" : "Software Engineer",
    description:
      locale === "sq"
        ? "Inxhinier softueri shqiptar në Tiranë, me .NET, Azure, React, Next.js dhe TypeScript. Microsoft Certified në Azure AI."
        : "Albanian software engineer in Tirana working with .NET, Azure, React, Next.js and TypeScript. Microsoft Certified in Azure AI.",
    nationality: { "@type": "Country", name: "Albania" },
    address: { "@type": "PostalAddress", addressLocality: "Tirana", addressCountry: "AL" },
    knowsLanguage: ["en", "sq"],
    knowsAbout: [
      "Software engineering",
      ".NET",
      "ASP.NET Core",
      "Microsoft Azure",
      "Azure AI",
      "React",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Web development",
      "Cybersecurity",
      "Game development",
    ],
    affiliation: { "@type": "EducationalOrganization", name: education[0].org },
    award: award.title,
    hasCredential: microsoftCerts.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: `Microsoft Certified: ${c.name}`,
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: "Microsoft" },
      dateCreated: new Date(c.issued + " UTC").toISOString().slice(0, 10),
      url: c.verifyUrl,
    })),
    sameAs: [person.linkedin, person.github, person.githubAlt, person.githubLegacy, person.microsoftLearn],
  }
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: site,
    name: person.name,
    inLanguage: ["en", "sq"],
    publisher: { "@id": ids.person },
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbNode(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site}${c.path === "/" ? "" : c.path}` })),
  }
}

/** A WebPage-family node tied to the site and person. */
export function webPageNode({ type = "WebPage", path, name, description, locale }: { type?: string; path: string; name: string; description: string; locale: "en" | "sq" }) {
  const url = `${site}${path === "/" ? "" : path}`
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale,
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.person },
  }
}

/** Serialize a list of nodes as one @graph. Escapes "<" so content can't close the script tag. */
export function graph(nodes: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c")
}
