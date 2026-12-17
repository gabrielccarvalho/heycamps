"use client"

import * as React from "react"
import Image from "next/image"
import { useSearchParams } from "next/navigation"

import { Scene } from "@workspace/ui/heycamps/cases"
import { PostFilter, Posts } from "@workspace/ui/heycamps/posts"

import { formatDate, TAGS, tagSlug, type Post, type Tag } from "@/lib/tags"

const ALL = "All"

type Props = { posts: Post[] }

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

function Grid({ posts, tag }: Props & { tag?: Tag }) {
  const tags = TAGS.filter((it) => posts.some((post) => post.tag === it))

  function pick(item: string) {
    if (item === (tag ?? ALL)) return
    const next = tags.find((it) => it === item)
    window.history.pushState(
      null,
      "",
      next ? `/blog?tag=${tagSlug(next)}` : "/blog"
    )
  }

  return (
    <>
      {tags.length > 1 && (
        <PostFilter items={[ALL, ...tags]} current={tag ?? ALL} onPick={pick} />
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
    </>
  )
}

function Filtered({ posts }: Props) {
  const slug = useSearchParams().get("tag")
  const tag = posts.find((post) => tagSlug(post.tag) === slug)?.tag
  return <Grid posts={posts} tag={tag} />
}

// the fallback is what the static page holds, so it shows every post
export function PostGrid({ posts }: Props) {
  return (
    <React.Suspense fallback={<Grid posts={posts} />}>
      <Filtered posts={posts} />
    </React.Suspense>
  )
}
