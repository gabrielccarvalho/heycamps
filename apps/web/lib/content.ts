import type { AtmosphereStop } from "@workspace/ui/heycamps/atmosphere"
import type { OrbitItem } from "@workspace/ui/heycamps/orbit"
import type { ServiceItem } from "@workspace/ui/heycamps/services"
import type { TimelineEntry } from "@workspace/ui/heycamps/timeline"

export const URL = "https://heycamps.dev"

/** The Calendly page. While it is empty, the contact section opens an email instead. */
export const BOOKING = "https://calendly.com/gabrielccarvalhopro/30min"

/** Shown under the hero buttons. Empty it when there is no room for new work. */
export const AVAILABLE = "Available now for new projects"

export const EMAIL = "gabrielccarvalhopro@gmail.com"

export const FEED_PATH = "/rss.xml"

/** For `alternates.types`, so feed readers find the blog from any of its pages. */
export const FEED = { "application/rss+xml": FEED_PATH }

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

/** The posts under "A closer look" on the home page, in order. Each needs a scene. */
export const FEATURED = ["made-to-order", "two-storefronts", "octobot"]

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
