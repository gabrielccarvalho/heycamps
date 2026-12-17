import createMDX from "@next/mdx"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui"],
}

// Turbopack takes plugins by name only
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      [
        "rehype-pretty-code",
        {
          theme: { dark: "vesper", light: "github-light" },
          keepBackground: false,
        },
      ],
    ],
  },
})

export default withMDX(nextConfig)
