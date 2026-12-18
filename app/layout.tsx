import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { baseOpenGraph, homeDescription, homeTitle } from "@/lib/metadata"
import { areas, businessId, placeName, site } from "@/lib/site"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

// Set at build time by the host (e.g. Vercel → Settings → Environment Variables). Left empty, nothing is loaded.
const gaId = process.env.NEXT_PUBLIC_GA_ID
const gscVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION

// Canonical URLs and og:url are set per page (see app/page.tsx), so they don't leak onto other pages.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s | ${site.shortName}`,
  },
  description: homeDescription,
  keywords: [
    "car aircon regas Harare",
    "car air conditioning Harare",
    `${site.gas} regas`,
    "mobile car aircon",
    "car aircon repairs Zimbabwe",
    "aircon gas refill Harare",
    site.shortName,
  ],
  openGraph: baseOpenGraph,
  twitter: { card: "summary_large_image" },
  // Google Search Console and Bing Webmaster Tools: set these in the host's build settings (see README, "Search Console and
  // analytics"). Nothing is added to the page while they are empty.
  verification: {
    ...(gscVerification ? { google: gscVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
}

export const viewport: Viewport = { themeColor: "#022c5e" }

const businessLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": businessId,
  name: site.name,
  alternateName: site.shortName,
  image: `${site.url}/og.png`,
  logo: `${site.url}/icon.svg`,
  description: site.tagline,
  url: site.url,
  telephone: site.phoneIntl,
  priceRange: `From ${site.regasFrom}`,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "ZW" },
  areaServed: areas.map((a) => ({ "@type": "Place", name: placeName(a) })),
  makesOffer: {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: `${site.gas} car aircon regas` },
    priceSpecification: { "@type": "PriceSpecification", minPrice: site.regasFromUsd, priceCurrency: "USD" },
  },
}

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: site.shortName,
  url: `${site.url}/`,
  inLanguage: "en-ZW",
  publisher: { "@id": businessId },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior lets Next turn smooth scrolling off during page changes.
    <html lang="en-ZW" className={inter.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",${JSON.stringify(gaId)});`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
