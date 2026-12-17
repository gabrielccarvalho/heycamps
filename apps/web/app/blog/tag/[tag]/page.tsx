import type { ResolvingMetadata } from "next"
import { notFound } from "next/navigation"

import { indexMetadata, PostIndex } from "@/components/post-index"
import { getTags, tagHref, tagSlug } from "@/lib/posts"

type Props = { params: Promise<{ tag: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getTags()).map((tag) => ({ tag: tagSlug(tag) }))
}

async function find(params: Props["params"]) {
  const { tag } = await params
  return (await getTags()).find((it) => tagSlug(it) === tag) ?? notFound()
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
) {
  const tag = await find(params)
  return indexMetadata(parent, {
    title: tag,
    description: `Posts by Gabe Carvalho, filed under ${tag}.`,
    path: tagHref(tag),
  })
}

export default async function Page({ params }: Props) {
  return <PostIndex tag={await find(params)} />
}
