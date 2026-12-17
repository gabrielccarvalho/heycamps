import type { Metadata, ResolvingMetadata } from "next"
import Image from "next/image"

import { Scene } from "@workspace/ui/heycamps/cases"
import { Lit } from "@workspace/ui/heycamps/lit"
import { PostFilter, Posts } from "@workspace/ui/heycamps/posts"

import { FEED } from "@/lib/content"
import {
  formatDate,
  getPosts,
  getTags,
  tagHref,
  type Post,
  type Tag,
} from "@/lib/posts"

export const description =
  "Notes on code, stories from the job, and the projects I’ve built."

export async function indexMetadata(
  parent: ResolvingMetadata,
  page: { title: string; description: string; path: string }
): Promise<Metadata> {
  const { openGraph, twitter } = await parent
  const { description, path } = page
  const title = `${page.title} · heycamps`
  return {
    title: page.title,
    description,
    alternates: { canonical: path, types: FEED },
    openGraph: { ...openGraph, title, description },
    twitter: { ...twitter, title, description },
  }
}

function media({ image, project, tone }: Post) {
  if (image) {
    return (
      <Image
        src={image.src}
        alt=""
        width={1600}
        height={1000}
        sizes="(max-width: 700px) 100vw, 496px"
      />
    )
  }
  return project?.scene && <Scene name={project.scene} tone={tone} />
}

export async function PostIndex({ tag }: { tag?: Tag }) {
  const [posts, tags] = await Promise.all([getPosts(), getTags()])

  return (
    <main id="main">
      <section className="w story" id="blog">
        <h1 className="display">
          Things I’ve <Lit>learned</Lit>
        </h1>
        <p className="lead">{description}</p>
        {tags.length > 0 && (
          <PostFilter
            items={[
              { label: "All", href: "/blog", current: !tag },
              ...tags.map((it) => ({
                label: it,
                href: tagHref(it),
                current: it === tag,
              })),
            ]}
          />
        )}
        <Posts
          items={posts
            .filter((post) => !tag || post.tag === tag)
            .map((post) => ({
              title: post.title,
              text: post.text,
              href: `/blog/${post.slug}`,
              tag: post.tag,
              date: formatDate(post.date, "month"),
              tone: post.tone,
              media: media(post),
            }))}
        />
      </section>
    </main>
  )
}
