import type { Metadata, ResolvingMetadata } from "next"
import Image from "next/image"

import { Button } from "@workspace/ui/heycamps/button"
import { Lit } from "@workspace/ui/heycamps/lit"
import { Portrait } from "@workspace/ui/heycamps/portrait"
import { TextLink } from "@workspace/ui/heycamps/text-link"
import { Timeline } from "@workspace/ui/heycamps/timeline"

import { CAREER, WORKING } from "@/lib/content"

const description =
  "Gabe Carvalho, software engineer and architect in Natal, Brazil. Shopify stores, web apps and mobile apps since 2019."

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
            I’m a software engineer and architect in Natal, Brazil. Since 2019
            I’ve built grocery delivery, classroom tools, credit apps used by
            millions of people and, these days, Shopify stores for US brands.
          </p>
          <p className="lead">
            I also make my own products. The latest is{" "}
            <TextLink href="/blog/octobot">OctoBot</TextLink>, which sends
            GitHub alerts to Discord.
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
      <section className="w part" id="working">
        <h2 className="display hc-arrive">
          What it’s like to work <Lit tone="purple">together</Lit>
        </h2>
        <dl className="ways">
          {WORKING.map((it) => (
            <div key={it.title} className="hc-arrive">
              <dt className="heading">{it.title}</dt>
              <dd className="body">{it.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  )
}
