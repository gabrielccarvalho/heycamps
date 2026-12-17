import type { Metadata, ResolvingMetadata } from "next"
import Image from "next/image"

import { Button } from "@workspace/ui/heycamps/button"
import { Lit } from "@workspace/ui/heycamps/lit"
import { Portrait } from "@workspace/ui/heycamps/portrait"
import { Timeline } from "@workspace/ui/heycamps/timeline"

import { CAREER } from "@/lib/content"

const description =
  "Gabe Carvalho, software engineer in Natal, Brazil. Five years of web and mobile products for e-commerce, fintech and education."

export async function generateMetadata(
  _: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { openGraph, twitter } = await parent
  const title = "About · heycamps"
  return {
    title: "About",
    description,
    alternates: { canonical: "/about" },
    openGraph: { ...openGraph, title, description },
    twitter: { ...twitter, title, description },
  }
}

export default function Page() {
  return (
    <main id="main">
      <section className="w intro" id="intro">
        <Portrait>
          <Image
            src="/img/about/me.webp"
            alt="Pixel-art portrait of Gabe at a café"
            width={800}
            height={800}
            priority
          />
        </Portrait>
        <div>
          <h1 className="display">
            Hi, I’m <Lit tone="orange">Gabe</Lit>
          </h1>
          <p className="lead">
            I’m a software engineer in Natal, Brazil. For more than five years
            I’ve built web and mobile products for e-commerce, fintech and
            education companies in Brazil, France and the US.
          </p>
          <div className="row">
            <Button href="#contact" arrow>
              Start a project
            </Button>
            <Button href="/#work" variant="secondary">
              See my work
            </Button>
          </div>
        </div>
      </section>
      <section className="w part" id="career">
        <Timeline
          title={
            <>
              Where I’ve <Lit>worked</Lit>
            </>
          }
          items={CAREER}
        />
      </section>
    </main>
  )
}
