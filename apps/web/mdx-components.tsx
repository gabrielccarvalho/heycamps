import type { MDXComponents } from "mdx/types"
import Image from "next/image"

import { TextLink } from "@workspace/ui/heycamps/text-link"

const components: MDXComponents = {
  a: ({ href = "", ...props }) => (
    <TextLink
      href={href}
      {...(/^https?:/.test(href) && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
      {...props}
    />
  ),
  img: ({ src, alt = "" }) => (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={1000}
      sizes="(max-width: 760px) 100vw, 42rem"
    />
  ),
  table: (props) => (
    <div className="wide" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
}

export function useMDXComponents(): MDXComponents {
  return components
}
