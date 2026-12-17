import type { Metadata } from "next"

import { Cases } from "@workspace/ui/heycamps/cases"
import { Companies } from "@workspace/ui/heycamps/companies"
import { Lit } from "@workspace/ui/heycamps/lit"
import { Orbit } from "@workspace/ui/heycamps/orbit"
import { Services } from "@workspace/ui/heycamps/services"

import { Hero } from "@/components/hero"
import { CASES, PROJECTS, SERVICES } from "@/lib/content"
import { logos } from "@/lib/logos"

export const metadata: Metadata = { alternates: { canonical: "/" } }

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
      <section className="w part over" id="work">
        <h2 className="display hc-arrive">
          Things I’ve <Lit tone="yellow">shipped</Lit>
        </h2>
        <p className="lead hc-arrive">
          Each one went the whole way, from sketch to live product.
        </p>
        <Orbit items={PROJECTS} />
      </section>
      <section className="w part" id="cases">
        <h2 className="display hc-arrive">
          A closer <Lit tone="orange">look</Lit>
        </h2>
        <p className="lead hc-arrive">
          Three projects, the problem behind each one and what I built.
        </p>
        <Cases
          items={CASES.map((it) => ({
            title: it.title.join(" "),
            client: it.client,
            text: it.text,
            href: `/work/${it.slug}`,
            scene: it.scene,
            tone: it.tone,
          }))}
        />
      </section>
    </main>
  )
}
