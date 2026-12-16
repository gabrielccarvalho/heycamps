import type { Metadata } from "next"
import Image from "next/image"

import { Profile } from "@workspace/ui/heycamps/profile"

import { INTRO } from "@/lib/content"

export const metadata: Metadata = {
  title: "About",
  description:
    "Gabe Carvalho, software engineer in Natal, Brazil. Five years of web and mobile products for e-commerce, fintech and education.",
}

export default function Page() {
  return (
    <main id="main">
      <div className="w intro">
        <Profile
          photo={
            <Image
              src="/img/about/me.webp"
              alt="Pixel-art portrait of Gabe at a café"
              width={400}
              height={400}
              priority
            />
          }
          title={INTRO.title}
          lead={INTRO.lead}
          facts={INTRO.facts}
        />
      </div>
    </main>
  )
}
