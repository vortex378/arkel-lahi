import type { Metadata, Viewport } from "next"
import { person } from "@/content/site"
import type { Locale } from "@/lib/i18n"

// Site-wide defaults. Every page sets its own title, description and canonical through pageMeta().
export function baseMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(person.site),
    title: { default: person.name, template: `%s — ${person.name}` },
    applicationName: person.name,
    authors: [{ name: person.name, url: person.site }],
    creator: person.name,
    // Search Console and Bing ownership for https://www.arkellahi.com/
    verification: {
      google: "MM4x4jpmcs4Y2ZoXoH_ijo24paHW_KwZvsJ7zlv-Srw",
      other: { "msvalidate.01": "98FD32F316154C152482E4FD04632545" },
    },
    openGraph: { siteName: person.name, locale: locale === "sq" ? "sq_AL" : "en_US" },
    robots: { index: true, follow: true },
  }
}

export const viewport: Viewport = {
  themeColor: "#03050c",
  colorScheme: "dark",
}
