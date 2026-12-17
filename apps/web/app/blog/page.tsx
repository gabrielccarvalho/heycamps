import type { ResolvingMetadata } from "next"

import { description, indexMetadata, PostIndex } from "@/components/post-index"

export function generateMetadata(_: unknown, parent: ResolvingMetadata) {
  return indexMetadata(parent, { title: "Blog", description, path: "/blog" })
}

export default function Page() {
  return <PostIndex />
}
