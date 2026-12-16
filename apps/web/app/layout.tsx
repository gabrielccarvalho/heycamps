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
import { AIR, EMAIL, SOCIAL } from "@/lib/content"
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

const title = "heycamps"
const description =
  "Gabe Carvalho, software engineer and architect. From sketch to code to live product: Shopify, Next.js, React, AI integrations and architecture."

export const metadata: Metadata = {
  metadataBase: new URL("https://heycamps.dev"),
  title: { default: title, template: `%s · ${title}` },
  description,
  openGraph: { title, description, siteName: title, type: "website" },
  twitter: { card: "summary_large_image", title, description },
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
            title={
              <>
                Tell me what you are <Lit tone="purple">building</Lit>
              </>
            }
          >
            A few lines are enough to start.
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
            </div>
          </footer>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
