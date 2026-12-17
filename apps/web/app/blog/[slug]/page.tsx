import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"

import { Button } from "@workspace/ui/heycamps/button"
import { Scene } from "@workspace/ui/heycamps/cases"
import { Lit } from "@workspace/ui/heycamps/lit"
import { PostTag } from "@workspace/ui/heycamps/posts"

import { FEED, URL } from "@/lib/content"
import { formatDate, getPost, getPosts, getTags, tagHref } from "@/lib/posts"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }))
}

async function find(params: Props["params"]) {
  const { slug } = await params
  return (await getPost(slug)) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post } = await find(params)
  const { slug, title, text: description, date } = post
  const share = { title: `${title} · heycamps`, description }
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}`, types: FEED },
    // the layout's own values would bring its image along and hide the post's
    openGraph: {
      ...share,
      siteName: "heycamps",
      type: "article",
      publishedTime: date,
    },
    twitter: { ...share, card: "summary_large_image" },
  }
}

export default async function Page({ params }: Props) {
  const { post, Body } = await find(params)
  const { slug, title, lit, tone, tag, date, text, image, project } = post
  const tags = await getTags()
  const url = `${URL}/blog/${slug}`
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: text,
    datePublished: date,
    image: `${url}/opengraph-image`,
    url,
    mainEntityOfPage: url,
    author: {
      "@type": "Person",
      "@id": `${URL}/#person`,
      name: "Gabe Carvalho",
    },
  }

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(article).replace(/</g, "\\u003c"),
        }}
      />
      <article className="w story" id="story">
        <header>
          <PostTag tag={tag} href={tags.length ? tagHref(tag) : "/blog"}>
            <time dateTime={date}>{formatDate(date, "day")}</time>
          </PostTag>
          <h1 className="display">
            {lit ? title.slice(0, -lit.length) : title}
            {lit && <Lit tone={tone}>{lit}</Lit>}
          </h1>
          <p className="lead">{text}</p>
          {project && (
            <dl className="facts">
              {project.facts.map(([term, value]) => (
                <div key={term}>
                  <dt className="small">{term}</dt>
                  <dd className="body">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>
        {image && (
          <Image
            className="cover"
            src={image.src}
            alt={image.alt}
            width={1600}
            height={1000}
            sizes="(max-width: 1088px) 100vw, 1024px"
            preload
          />
        )}
        {!image && project?.scene && (
          <div className="cover hc-tile" data-tone={tone}>
            <Scene name={project.scene} tone={tone} />
          </div>
        )}
        <div className="prose body">
          <Body />
        </div>
        {project?.href && (
          <div className="row">
            <Button
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              arrow
            >
              {project.action}
            </Button>
          </div>
        )}
      </article>
    </main>
  )
}
