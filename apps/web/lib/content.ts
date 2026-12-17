import type { AtmosphereStop } from "@workspace/ui/heycamps/atmosphere"
import type { CaseItem } from "@workspace/ui/heycamps/cases"
import type { OrbitItem } from "@workspace/ui/heycamps/orbit"
import type { ServiceItem } from "@workspace/ui/heycamps/services"
import type { TimelineEntry } from "@workspace/ui/heycamps/timeline"
import type { Tone } from "@workspace/ui/lib/paint"

export const URL = "https://heycamps.dev"

/** The Calendly page. While it is empty, the contact section opens an email instead. */
export const BOOKING = "https://calendly.com/gabrielccarvalhopro/30min"

/** Shown under the hero buttons. Empty it when there is no room for new work. */
export const AVAILABLE = "Available now for new projects"

export const EMAIL = "gabrielccarvalhopro@gmail.com"

export const SECTIONS = [
  { label: "Services", id: "services" },
  { label: "Work", id: "work" },
  { label: "Contact", id: "contact" },
]

export const PAGES = [
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
]

export const CAREER: TimelineEntry[] = [
  {
    company: "Fetchly Labs",
    logo: "/img/companies/fetchly.webp",
    role: "Software Engineer",
    year: "2024",
    period: "Nov 2024 – now",
    place: "Austin, US (remote)",
    highlight: "Fast Shopify and Next.js storefronts for e-commerce brands.",
    notes: [
      "Build custom store features with Liquid and the Shopify APIs that turn more visits into sales.",
      "Work with designers and PMs from the first design to launch.",
      "Lead code reviews and mentor junior developers in React and Shopify.",
    ],
  },
  {
    company: "Topflight",
    logo: "/img/companies/topflight.webp",
    role: "Software Engineer",
    year: "2026",
    period: "Mar – Sep 2026",
    place: "Remote",
    highlight: "React products for clients I can’t name.",
    notes: ["Built new features and kept the live products running."],
  },
  {
    company: "Acordo Certo",
    logo: "/img/companies/acordo-certo.webp",
    role: "Software Engineer",
    year: "2023",
    period: "Jan – Jul 2023",
    place: "São Paulo, Brazil (remote)",
    highlight: "Debt renegotiation used by millions of people.",
    notes: [
      "Moved here with my squad when Boa Vista bought the company.",
      "Built the app’s secure areas in React Native, with biometric login and push notifications.",
    ],
  },
  {
    company: "Boa Vista",
    logo: "/img/companies/boa-vista.webp",
    role: "Software Engineer",
    year: "2021",
    period: "Nov 2021 – Jan 2023",
    place: "São Paulo, Brazil (remote)",
    highlight: "Credit tools used by millions of people.",
    notes: [
      "Added Google Ads to the Consumidor Positivo platform, which raised its ad revenue.",
      "Improved the linting and docs, so new developers settled in faster.",
    ],
  },
  {
    company: "Cantoo",
    logo: "/img/companies/cantoo.webp",
    role: "Software Engineer",
    year: "2020",
    period: "Jun 2020 – Oct 2021",
    place: "Lille, France (remote)",
    highlight:
      "Inclusive education tools that reach thousands of schoolchildren.",
    notes: [
      "Built one React Native Web app for app stores, browsers and, with Electron, the desktop.",
      "Made plugins that help children learn and work together.",
      "Moved the website from React to Next.js and took it to Google’s first page.",
    ],
  },
  {
    company: "UFRN",
    logo: "/img/companies/ufrn.webp",
    role: "Software Engineer Intern",
    year: "2020",
    period: "Mar – Jun 2020",
    place: "Natal, Brazil",
    highlight: "The complete React website for a labor quality platform.",
    notes: [
      "Built its charts with Recharts, to make the data easy to analyze.",
    ],
  },
  {
    company: "iFeira",
    logo: "/img/companies/ifeira.webp",
    role: "Software Engineer Intern",
    year: "2019",
    period: "Aug – Nov 2019",
    place: "Natal, Brazil",
    highlight: "Dashboards and mobile apps for a grocery delivery service.",
    notes: [
      "Built the React and React Native components, inspired by the leading delivery apps.",
      "Made the dashboards the business used to manage its deliveries.",
    ],
  },
]

export const SOCIAL = [
  { label: "GitHub", href: "https://github.com/gabrielccarvalho" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gabrielcamposdecarvalho/",
  },
  { label: "X", href: "https://x.com/gabrielcdev" },
]

export const SERVICES: ServiceItem[] = [
  {
    word: "storefronts",
    title: "Shopify",
    text: "Themes, custom apps and the data behind them, planned as one system.",
    scene: "layers",
  },
  {
    word: "web apps",
    title: "Next.js and React",
    text: "Fast, typed and easy to change later.",
    scene: "keys",
  },
  {
    word: "assistants",
    title: "AI integrations",
    text: "Connected to the tools you already use.",
    scene: "silk",
  },
  {
    word: "systems",
    title: "Architecture",
    text: "Structure that holds up as you add to it.",
    scene: "skyline",
  },
]

export const PROJECTS: OrbitItem[] = [
  {
    title: "OctoBot",
    tone: "purple",
    image: "/img/octobot-1.webp",
    text: "GitHub alerts, straight to your Discord DMs.",
    href: "https://octobot.dev",
    target: "_blank",
    action: "Visit OctoBot",
  },
  {
    title: "nimbus",
    tone: "orange",
    image: "/img/nimbus-1.webp",
    text: "Long streams in, short clips out.",
    href: "https://nimbus-sooty-eight-26.vercel.app/",
    target: "_blank",
    action: "Visit nimbus",
  },
  {
    title: "Adviso",
    tone: "green",
    image: "/img/adviso-1.webp",
    text: "Plain answers from your ad campaigns.",
    note: "No longer online",
  },
]

export type Case = {
  slug: string
  /** The last word of the title is written in cells: a to z only. */
  title: [string, string]
  tone: Tone
  scene: CaseItem["scene"]
  client: string
  text: string
  facts: [string, string][]
  parts: { title: string; text: string[] }[]
  href?: string
  action?: string
}

// Client work stays unnamed. Keep out anything that would identify the brand.
export const CASES: Case[] = [
  {
    slug: "made-to-order",
    title: ["Making custom orders", "easier"],
    tone: "green",
    scene: "made",
    client: "A made-to-order retail brand",
    text: "Product pages, accessibility and gift cards for a US brand that sells online and in its own stores.",
    facts: [
      ["When", "Jul 2025 – now"],
      ["My part", "Engineer on the storefront team"],
      ["Built with", "Shopify, Liquid, Vue, Ruby on Rails"],
    ],
    parts: [
      {
        title: "The problem",
        text: [
          "Nothing this brand makes to order is ready on a shelf. Customers choose, size and preview each piece before they can buy it, so there are many steps where an order can stall.",
        ],
      },
      {
        title: "What I built",
        text: [
          "Delivery dates and in-store pickup on the product page, so people know when they will get an order before they start it.",
          "A gift card lookup anyone can use without signing in. It still shows an amount when there is no live balance.",
          "A product gallery and a button that stays in reach on phones, so the next step is always in view.",
        ],
      },
      {
        title: "Making it work for everyone",
        text: [
          "I fixed parts of the order flow for people who use a keyboard, a screen reader or 400% zoom: focus, dialogs, labels, contrast and controls that were cut off.",
          "Then I added automatic accessibility scans to the release process. The team gets an alert when a scan of the live store fails.",
        ],
      },
    ],
  },
  {
    slug: "two-storefronts",
    title: ["One theme, two", "stores"],
    tone: "yellow",
    scene: "twins",
    client: "A pet care brand",
    text: "A second Shopify storefront with its own wording and links, run from the theme the team already had.",
    facts: [
      ["When", "Jan – May 2025"],
      ["My part", "Storefront engineer"],
      ["Built with", "Shopify, Liquid, JavaScript"],
    ],
    parts: [
      {
        title: "The problem",
        text: [
          "The brand needed a second store on its own domain, with different wording. A copy of the theme would have meant making every later change twice.",
        ],
      },
      {
        title: "What I built",
        text: [
          "One theme that knows which domain it is on. Menus, links and page sections change to match, and the team can edit the settings in Shopify.",
          "A rule that asks Google to leave the second domain out, so the two stores don’t compete in search.",
          "Fixes for what breaks when two domains share a store, such as a cart that would not let people remove items.",
        ],
      },
      {
        title: "What it changed",
        text: [
          "There is one theme to look after, so a fix made for one store is there for the other.",
        ],
      },
    ],
  },
  {
    slug: "octobot",
    title: ["GitHub alerts you", "notice"],
    tone: "orange",
    scene: "ping",
    client: "OctoBot",
    text: "My open source Discord bot that sends you a message when something on GitHub needs you.",
    facts: [
      ["When", "Jul 2026 – now"],
      ["My part", "Everything, from idea to launch"],
      ["Built with", "TypeScript, Node, discord.js, Next.js"],
    ],
    parts: [
      {
        title: "The problem",
        text: [
          "Review requests and failed checks are easy to miss, and you find out when someone asks why you haven’t answered.",
        ],
      },
      {
        title: "What I built",
        text: [
          "A bot you connect once. It covers every repository your account can open, and you choose which alerts reach your direct messages.",
          "It checks GitHub about once a minute, and is built to ride out GitHub’s own outages without losing alerts.",
          "A daily summary of your pull requests, and the website that explains it all.",
        ],
      },
      {
        title: "Earning trust",
        text: [
          "A bot that can read private repositories has to be careful. OctoBot never changes anything on GitHub, encrypts every access token and erases your data when you disconnect.",
          "The code is public, so anyone can check.",
        ],
      },
    ],
    href: "https://octobot.dev",
    action: "Visit OctoBot",
  },
]

// where the light is, and its two colors, as each section reaches the middle of the screen
export const AIR: AtmosphereStop[] = [
  {
    id: "top",
    tones: ["yellow", "orange"],
    first: [0.22, 1.05],
    second: [0.7, 1.1],
  },
  {
    id: "services",
    tones: ["green", "green"],
    first: [0.1, 0.35],
    second: [0.92, 0.7],
  },
  {
    id: "work",
    at: 0.3,
    tones: ["yellow", "yellow"],
    first: [0.2, 0.5],
    second: [0.95, 0.85],
  },
  {
    id: "work",
    at: 0.8,
    tones: ["purple", "orange"],
    first: [0.2, 0.55],
    second: [0.85, 0.75],
  },
  {
    id: "cases",
    tones: ["orange", "yellow"],
    first: [0.85, 0.5],
    second: [0.2, 0.8],
  },
  {
    id: "story",
    at: 0.15,
    tones: ["green", "yellow"],
    first: [0.9, 0.45],
    second: [0.15, 0.85],
  },
  {
    id: "story",
    at: 0.8,
    tones: ["yellow", "orange"],
    first: [0.85, 0.5],
    second: [0.2, 0.8],
  },
  {
    id: "intro",
    tones: ["orange", "yellow"],
    first: [0.2, 0.5],
    second: [0.9, 0.95],
  },
  {
    id: "career",
    at: 0.15,
    tones: ["green", "yellow"],
    first: [0.9, 0.4],
    second: [0.1, 0.8],
  },
  {
    id: "career",
    at: 0.8,
    tones: ["orange", "purple"],
    first: [0.85, 0.5],
    second: [0.15, 0.75],
  },
  {
    id: "blog",
    tones: ["green", "yellow"],
    first: [0.9, 0.45],
    second: [0.15, 0.85],
  },
  {
    id: "contact",
    tones: ["purple", "orange"],
    first: [0.45, 0.6],
    second: [0.8, 0.75],
  },
]
