import type { Metadata } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

import { Atmosphere } from "@workspace/ui/heycamps/atmosphere"
import { Contact } from "@workspace/ui/heycamps/contact"
import { Lit } from "@workspace/ui/heycamps/lit"
import { TextLink } from "@workspace/ui/heycamps/text-link"

import "@workspace/ui/globals.css"
import "./site.css"
import { SiteNav } from "@/components/site-nav"
import { ThemeProvider } from "@/components/theme-provider"
import {
  AIR,
  BOOKING,
  CONTACT_PATH,
  EMAIL,
  FEED_PATH,
  SOCIAL,
  URL as SITE,
} from "@/lib/content"
import { cn } from "@workspace/ui/lib/utils"

const fontSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  weight: "100 900",
  variable: "--font-geist",
})

const fontMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
})

const name = "heycamps"
const title = "Gabe Carvalho, Shopify and Next.js engineer"
const description =
  "Gabe Carvalho, software engineer and architect. From sketch to code to live product: Shopify, Next.js, React, AI integrations and architecture."

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: `%s · ${name}` },
  description,
  openGraph: { title, description, siteName: name, type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: "Gabriel Carvalho",
  alternateName: ["Gabe Carvalho", name],
  url: SITE,
  image: `${SITE}/img/about/me.webp`,
  jobTitle: "Software Engineer and Architect",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Natal",
    addressCountry: "BR",
  },
  knowsAbout: ["Shopify", "Next.js", "React", "AI integrations"],
  sameAs: SOCIAL.map((s) => s.href),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(fontSans.variable, fontMono.variable)}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="heycamps-theme"
        >
          <Atmosphere stops={AIR} />
          <a className="skip small" href="#main">
            Skip to content
          </a>
          <SiteNav />
          {children}
          <Contact
            className="end"
            id="contact"
            email={EMAIL}
            endpoint={CONTACT_PATH}
            booking={BOOKING || undefined}
            title={
              <>
                Tell me what you are <Lit tone="purple">building</Lit>
              </>
            }
          >
            {BOOKING
              ? "I can start right away. Send me a few lines, or pick a time for a 30 minute call, and I’ll come back with a price."
              : "I can start right away. Send me a few lines about the project, and I’ll reply with questions and a price."}
          </Contact>
          <footer className="w foot small">
            <span>© 2026 Gabriel Carvalho</span>
            <div>
              {SOCIAL.map((s) => (
                <TextLink
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </TextLink>
              ))}
              <TextLink href={FEED_PATH}>RSS</TextLink>
            </div>
          </footer>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
