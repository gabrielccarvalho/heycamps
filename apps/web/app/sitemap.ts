import type { MetadataRoute } from "next"

import { PAGES, URL } from "@/lib/content"
import { getPosts, getTags, tagHref } from "@/lib/posts"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, tags] = await Promise.all([getPosts(), getTags()])
  return [
    { url: URL },
    ...PAGES.map((p) => ({ url: URL + p.href })),
    ...tags.map((tag) => ({ url: URL + tagHref(tag) })),
    ...posts.map((post) => ({
      url: `${URL}/blog/${post.slug}`,
      lastModified: post.date,
    })),
  ]
}
