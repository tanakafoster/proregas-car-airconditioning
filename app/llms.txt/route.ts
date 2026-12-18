import { guides } from "@/lib/guides"
import { servicePages } from "@/lib/service-pages"
import { areas, faqs, services, site } from "@/lib/site"

export const dynamic = "force-static"

// /llms.txt: a plain-text summary of the site for AI assistants and search tools (see llmstxt.org).
// It is built from the same data as the pages, so it stays up to date.
export function GET() {
  const url = (path: string) => `${site.url}${path}`
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.tagline} in ${site.city}, ${site.country}. A mobile service: we come to the customer's home, workplace or wherever the car is parked. We regas car aircon with ${site.gas} gas; a standard ${site.gas} regas starts from ${site.regasFrom} (USD). Phone and WhatsApp: ${site.phoneLocal} (${site.phoneIntl}).`,
    "",
    "## Key facts",
    `- Business: ${site.name} (${site.shortName})`,
    `- Service area: ${site.city}, ${site.country}, including ${areas.length} suburbs and nearby towns`,
    `- Gas: ${site.gas}. Cars built for R1234yf need their own gas; customers send their make, model and year to check.`,
    `- Price: a standard ${site.gas} regas starts from ${site.regasFrom}. Repairs are quoted after a check.`,
    `- Book: call or WhatsApp ${site.phoneLocal}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${url(`/services/${s.slug}/`)}): ${servicePages[s.slug].metaDescription}`),
    "",
    "## Pages",
    `- [Pricing](${url("/pricing/")}): ${site.gas} regas from ${site.regasFrom}, and what we need for a quote`,
    `- [Areas we cover](${url("/areas/")}): every suburb and town, each with its own page`,
    `- [Car brands](${url("/car-brands/")}): the makes we regas, each with its own page`,
    `- [FAQ](${url("/faq/")})`,
    `- [Contact](${url("/contact/")})`,
    "",
    "## Guides",
    `- [Which aircon gas does my car use?](${url("/which-aircon-gas/")}): R134a or R1234yf, and how to check`,
    ...guides.map((g) => `- [${g.h1}](${url(`/guides/${g.slug}/`)}): ${g.metaDescription}`),
    "",
    "## Common questions",
    ...faqs.map((f) => `- ${f.q} ${f.a}`),
    "",
  ]
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
