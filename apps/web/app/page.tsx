import { Atmosphere } from "@workspace/ui/heycamps/atmosphere"
import { Companies } from "@workspace/ui/heycamps/companies"
import { Contact } from "@workspace/ui/heycamps/contact"
import { Orbit } from "@workspace/ui/heycamps/orbit"
import { Services } from "@workspace/ui/heycamps/services"
import { TextLink } from "@workspace/ui/heycamps/text-link"

import { Hero } from "@/components/hero"
import { SiteNav } from "@/components/site-nav"
import { AIR, EMAIL, PROJECTS, SERVICES, SOCIAL } from "@/lib/content"
import { logos } from "@/lib/logos"

export default function Page() {
  return (
    <>
      <Atmosphere stops={AIR} />
      <a className="skip small" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <main id="main">
        <Hero />
        <div className="w met">
          <Companies items={logos} label="Companies I’ve worked with" />
        </div>
        <div className="w part" id="services">
          <Services items={SERVICES} />
        </div>
        <section className="w part" id="work">
          <h2 className="display hc-arrive">Things I’ve shipped</h2>
          <p className="lead hc-arrive">
            Each one went the whole way, from sketch to live product.
          </p>
          <Orbit items={PROJECTS} />
        </section>
      </main>
      <Contact className="end" id="contact" email={EMAIL}>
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
    </>
  )
}
