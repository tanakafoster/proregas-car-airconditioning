import type { Metadata } from "next"
import Link from "next/link"
import { site, telHref } from "@/lib/site"

// Next adds a noindex tag to this page, and static hosts serve it as 404.html with a 404 status.
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Go back to the ProRegas home page, or call or WhatsApp us to book a car aircon regas in Harare.",
}

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="mt-4 text-slate-600">
        That page doesn't exist. Go back to the home page or call us on{" "}
        <a href={telHref} className="font-semibold text-navy underline">
          {site.phoneDisplay}
        </a>
        .
      </p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-navy px-6 py-3 font-semibold text-white">
        Back to home
      </Link>
    </section>
  )
}
