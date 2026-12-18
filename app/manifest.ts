import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

export const dynamic = "force-static"

// Web app manifest: the name, colours and icons a phone uses if someone adds the site to their home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: `${site.tagline} in ${site.city}, ${site.country}.`,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#022c5e",
    lang: "en-ZW",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  }
}
