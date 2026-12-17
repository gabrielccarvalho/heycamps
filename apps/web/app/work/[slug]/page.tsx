import type { Metadata, ResolvingMetadata } from "next"
import { notFound } from "next/navigation"

import { Button } from "@workspace/ui/heycamps/button"
import { Lit } from "@workspace/ui/heycamps/lit"

import { CASES } from "@/lib/content"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return CASES.map(({ slug }) => ({ slug }))
}

async function find(params: Props["params"]) {
  const { slug } = await params
  return CASES.find((it) => it.slug === slug) ?? notFound()
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const it = await find(params)
  const { openGraph, twitter } = await parent
  const name = it.title.join(" ")
  const title = `${name} · heycamps`
  return {
    title: name,
    description: it.text,
    alternates: { canonical: `/work/${it.slug}` },
    openGraph: { ...openGraph, title, description: it.text },
    twitter: { ...twitter, title, description: it.text },
  }
}

export default async function Page({ params }: Props) {
  const it = await find(params)
  const [lead, word] = it.title

  return (
    <main id="main">
      <article className="w story" id="story">
        <h1 className="display">
          {lead} <Lit tone={it.tone}>{word}</Lit>
        </h1>
        <p className="lead">{it.text}</p>
        <dl className="facts">
          {it.facts.map(([term, value]) => (
            <div key={term}>
              <dt className="small">{term}</dt>
              <dd className="body">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="tell">
          {it.parts.map((part) => (
            <section key={part.title}>
              <h2 className="heading">{part.title}</h2>
              <div>
                {part.text.map((text) => (
                  <p className="body" key={text}>
                    {text}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <div className="row">
          {it.href && (
            <Button
              href={it.href}
              target="_blank"
              rel="noopener noreferrer"
              arrow
            >
              {it.action}
            </Button>
          )}
          <Button href="/#cases" variant="secondary">
            See more work
          </Button>
        </div>
      </article>
    </main>
  )
}
