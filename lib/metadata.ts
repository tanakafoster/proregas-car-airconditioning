import type { Metadata } from "next"
import { site } from "@/lib/site"

// Facebook and WhatsApp cache share images by URL, so the URL carries a short hash of the details the image shows.
// When the price, phone or tagline changes, the URL changes and the new image is picked up.
function shortHash(text: string) {
  let h = 5381
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0
  return h.toString(36)
}
// Bump "design" when the image's look changes.
const design = "white-chelsea-blue"
const ogVersion = shortHash([design, site.tagline, site.gas, site.regasFrom, site.city, site.phoneDisplay, site.domain].join("|"))

// Kept under 60 characters, with the main search phrase first.
export const homeTitle = `Mobile Car Aircon Regas in ${site.city} from ${site.regasFrom} | ${site.shortName}`
export const homeDescription = `${site.tagline} in ${site.city}. ${site.gas} regas from ${site.regasFrom}. We come to your home or office. Call or WhatsApp ${site.phoneLocal}.`

// Shared Open Graph fields. Next replaces openGraph as a whole per page, so pages spread this instead of setting a partial object.
export const ogImage = { url: `/og.png?v=${ogVersion}`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }

export const baseOpenGraph = {
  type: "website" as const,
  locale: "en_ZW",
  siteName: site.name,
  title: `${site.name} | ${site.tagline}`,
  description: `Mobile ${site.gas} car aircon regas from ${site.regasFrom} in ${site.city}. Call or WhatsApp ${site.phoneLocal}.`,
  images: [ogImage],
}

// Title, description, canonical address and share tags for one page. `path` is the page's address, e.g. "/pricing".
// The layout adds " | ProRegas" to the title.
export function pageMetadata({ path, title, description, type = "website" }: { path: string; title: string; description: string; type?: "website" | "article" }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, type, url: path, title: `${title} | ${site.shortName}`, description },
    twitter: { card: "summary_large_image", title: `${title} | ${site.shortName}`, description, images: [ogImage] },
  }
}
