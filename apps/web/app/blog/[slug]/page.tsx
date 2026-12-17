import type { Metadata, ResolvingMetadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"

import { Button } from "@workspace/ui/heycamps/button"
import { Lit } from "@workspace/ui/heycamps/lit"
import { PostTag } from "@workspace/ui/heycamps/posts"

import { formatDate, getPost, getPosts } from "@/lib/posts"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }))
}

async function find(params: Props["params"]) {
  const { slug } = await params
  return (await getPost(slug)) ?? notFound()
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { post } = await find(params)
  const { openGraph, twitter } = await parent
  const title = `${post.title} · heycamps`
  const images = post.image && { images: [post.image.src] }
  return {
    title: post.title,
    description: post.text,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      ...openGraph,
      title,
      description: post.text,
      type: "article",
      publishedTime: post.date,
      ...images,
    },
    twitter: { ...twitter, title, description: post.text, ...images },
  }
}

export default async function Page({ params }: Props) {
  const { post, Body } = await find(params)
  const { title, lit, image, project } = post

  return (
    <main id="main">
      <article className="w story" id="story">
        <header>
          <PostTag tag={post.tag}>
            <time dateTime={post.date}>{formatDate(post.date, "day")}</time>
          </PostTag>
          <h1 className="display">
            {lit ? title.slice(0, -lit.length) : title}
            {lit && <Lit tone={post.tone}>{lit}</Lit>}
          </h1>
          <p className="lead">{post.text}</p>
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
        <div className="prose body">
          <Body />
        </div>
        <div className="row">
          {project?.href && (
            <Button
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              arrow
            >
              {project.action}
            </Button>
          )}
          <Button href="/blog" variant="secondary">
            More posts
          </Button>
        </div>
      </article>
    </main>
  )
}
