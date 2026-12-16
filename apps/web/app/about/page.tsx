import type { Metadata, ResolvingMetadata } from "next"
import Image from "next/image"

import { Profile } from "@workspace/ui/heycamps/profile"
import { Timeline } from "@workspace/ui/heycamps/timeline"

import { CAREER, INTRO } from "@/lib/content"

const description =
  "Gabe Carvalho, software engineer in Natal, Brazil. Five years of web and mobile products for e-commerce, fintech and education."

export async function generateMetadata(
  _: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { openGraph, twitter } = await parent
  const title = "About · heycamps"
  return {
    title: "About",
    description,
    openGraph: { ...openGraph, title, description },
    twitter: { ...twitter, title, description },
  }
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
      <section className="w part" id="career">
        <h2 className="display hc-arrive">Where I’ve worked</h2>
        <Timeline items={CAREER} />
      </section>
    </main>
  )
}
