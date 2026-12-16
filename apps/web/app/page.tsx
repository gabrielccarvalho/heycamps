import { Companies } from "@workspace/ui/heycamps/companies"
import { Orbit } from "@workspace/ui/heycamps/orbit"
import { Services } from "@workspace/ui/heycamps/services"

import { Hero } from "@/components/hero"
import { PROJECTS, SERVICES } from "@/lib/content"
import { logos } from "@/lib/logos"

export default function Page() {
  return (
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
  )
}
