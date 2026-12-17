import type { MetadataRoute } from "next"

import { PAGES, URL } from "@/lib/content"
import { getPosts } from "@/lib/posts"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()
  return [
    URL,
    ...PAGES.map((p) => URL + p.href),
    ...posts.map((post) => `${URL}/blog/${post.slug}`),
  ].map((url) => ({ url }))
}
