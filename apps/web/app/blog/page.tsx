import type { Metadata, ResolvingMetadata } from "next"

import { Lit } from "@workspace/ui/heycamps/lit"

import { PostGrid } from "@/components/post-grid"
import { getPosts } from "@/lib/posts"

const description =
  "Notes on code, stories from the job, and the projects I’ve built."

export async function generateMetadata(
  _: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { openGraph, twitter } = await parent
  const title = "Blog · heycamps"
  return {
    title: "Blog",
    description,
    alternates: { canonical: "/blog" },
    openGraph: { ...openGraph, title, description },
    twitter: { ...twitter, title, description },
  }
}

export default async function Page() {
  return (
    <main id="main">
      <section className="w story" id="blog">
        <h1 className="display">
          Things I’ve <Lit>learned</Lit>
        </h1>
        <p className="lead">{description}</p>
        <PostGrid posts={await getPosts()} />
      </section>
    </main>
  )
}
