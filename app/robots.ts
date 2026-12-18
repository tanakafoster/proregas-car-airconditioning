import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

export const dynamic = "force-static"

// Every crawler is allowed everywhere, including AI search crawlers such as GPTBot, ClaudeBot, PerplexityBot and
// Google-Extended. /llms.txt gives them a short summary of the site.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` }
}
