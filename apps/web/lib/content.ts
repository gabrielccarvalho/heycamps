import type { AtmosphereStop } from "@workspace/ui/heycamps/atmosphere"
import type { OrbitItem } from "@workspace/ui/heycamps/orbit"
import type { ServiceItem } from "@workspace/ui/heycamps/services"
import type { TimelineEntry } from "@workspace/ui/heycamps/timeline"

export const URL = "https://heycamps.dev"

/** The Calendly page. While it is empty, the contact section only offers the form. */
export const BOOKING = "https://calendly.com/gabrielccarvalhopro/30min"

/** Shown under the hero buttons. Empty it when there is no room for new work. */
export const AVAILABLE = ""

export const EMAIL = "gabrielccarvalhopro@gmail.com"

/** Where the contact form posts. BotID guards the same path. */
export const CONTACT_PATH = "/api/contact"

/** The automatic reply to a message from the contact form. `heading` is also drawn in img/email/hello.gif. */
export const RECEIVED = {
  subject: "It’s great to hear from you",
  heading: "It’s really great to hear from you",
  text: "Your message reached me. I’ll read it and write back to you myself.",
  call: "If you’d rather talk it through, pick a time for a 30 minute call.",
  more: "Forgot something? Just reply to this email.",
  note: "This reply was sent automatically. If you didn’t write to me, you can ignore it.",
}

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
    period: "Nov 2024 – now",
    place: "Austin, US (remote)",
    highlight:
      "I architect and build Shopify stores for consumer brands, from the product data to the page people buy on.",
    notes: [
      "Plan how a store fits together: its data, its theme, its speed and the services it connects to.",
      "Build custom features with Liquid and Shopify’s APIs, inside each brand’s own design system.",
      "Lead code reviews and mentor junior engineers in React and Shopify.",
    ],
  },
  {
    company: "Topflight",
    logo: "/img/companies/topflight.webp",
    role: "Full-Stack Engineer",
    period: "Mar – Sep 2026",
    alongside: true,
    place: "Newport Beach, US (remote contract)",
    highlight:
      "I took web and mobile apps from the first scoping call to launch for the studio’s clients.",
    notes: [
      "Built the iOS, Android and web apps of an AI health analytics product.",
      "Owned the data layer of a codebase shared by several developers: sign-in, storage, access rules and scheduled syncs.",
      "Met clients every day to demo the work, talk through trade-offs and plan the next step.",
    ],
  },
  {
    company: "Boa Vista",
    logo: "/img/companies/boa-vista.webp",
    role: "Software Engineer",
    period: "Nov 2021 – Jul 2023",
    place: "São Paulo, Brazil (remote)",
    highlight:
      "I built credit and debt tools for one of Brazil’s credit bureaus, used by millions of people.",
    notes: [
      "Added Google Ads to Consumidor Positivo, its credit platform for consumers, which raised the platform’s ad revenue.",
      "Improved the linting and docs, so new developers settled in faster.",
    ],
    within: {
      company: "Acordo Certo",
      logo: "/img/companies/acordo-certo.webp",
      period: "Part of Boa Vista, Jan – Jul 2023",
      text: "Boa Vista moved my squad to Acordo Certo, the debt renegotiation company it had bought. I carried on with the same kind of work there, building secure React Native screens with biometric login and push notifications.",
    },
  },
  {
    company: "Cantoo",
    logo: "/img/companies/cantoo.webp",
    role: "Software Engineer",
    period: "Jun 2020 – Oct 2021",
    place: "Lille, France (remote)",
    highlight:
      "I built inclusive education tools that reach thousands of schoolchildren.",
    notes: [
      "Shipped one React Native Web app to the app stores, the browser and, with Electron, the desktop.",
      "Made plugins that help children learn and work together.",
      "Moved the website from React to Next.js and took it to Google’s first page.",
    ],
  },
  {
    company: "UFRN",
    logo: "/img/companies/ufrn.webp",
    role: "Software Engineer Intern",
    period: "Mar – Jun 2020",
    place: "Federal university in Natal, Brazil",
    highlight:
      "I built the whole React website for a labor quality platform, with charts that make its data easy to analyze.",
  },
  {
    company: "iFeira",
    logo: "/img/companies/ifeira.webp",
    role: "Software Engineer Intern",
    period: "Aug – Nov 2019",
    place: "Natal, Brazil",
    highlight:
      "I started out at a grocery delivery startup, on its React Native app and the dashboards that ran its deliveries.",
  },
]

/** What a client can expect, on the About page. */
export const WORKING = [
  {
    title: "One person, start to finish",
    text: "I scope the project, design how it fits together, write the code and launch it. The person on the call is the person building it.",
  },
  {
    title: "Awake when you are",
    text: "Natal is one or two hours ahead of New York, so we share the working day. I’ve worked remotely since 2020, with teams in the US, France and Brazil.",
  },
  {
    title: "Decisions you can follow",
    text: "You see the work as it’s built, on a call or in a short video. When there’s a trade-off, I explain it in plain words before you choose.",
  },
  {
    title: "Code your team can keep",
    text: "I work inside the design system and codebase you already have. I review other engineers’ code too, so I write mine to be read.",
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
    word: "storefront",
    title: "Shopify stores",
    text: "Themes, custom apps and the data behind them, planned as one system.",
    scene: "layers",
  },
  {
    word: "web app",
    title: "Web apps in Next.js",
    text: "Fast, typed and easy to change later.",
    scene: "keys",
  },
  {
    word: "assistant",
    title: "AI integrations",
    text: "Connected to the tools you already use.",
    scene: "silk",
  },
  {
    word: "platform",
    title: "System architecture",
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
    id: "working",
    tones: ["purple", "green"],
    first: [0.15, 0.45],
    second: [0.9, 0.75],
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
