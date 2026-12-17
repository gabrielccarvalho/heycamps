import { description } from "@/components/post-index"
import { FEED_PATH, URL } from "@/lib/content"
import { getPosts } from "@/lib/posts"

export const dynamic = "force-static"

const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
}

const escape = (text: string) => text.replace(/[&<>]/g, (it) => ENTITIES[it]!)

export async function GET() {
  const items = (await getPosts()).map(
    (post) => `<item>
<title>${escape(post.title)}</title>
<link>${URL}/blog/${post.slug}</link>
<guid>${URL}/blog/${post.slug}</guid>
<pubDate>${new Date(post.date).toUTCString()}</pubDate>
<category>${escape(post.tag)}</category>
<description>${escape(post.text)}</description>
</item>`
  )
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>heycamps</title>
<link>${URL}/blog</link>
<description>${escape(description)}</description>
<language>en</language>
<atom:link href="${URL}${FEED_PATH}" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel>
</rss>
`,
    { headers: { "content-type": "application/rss+xml; charset=utf-8" } }
  )
}
