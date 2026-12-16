import type { AtmosphereStop } from "@workspace/ui/heycamps/atmosphere"
import type { OrbitItem } from "@workspace/ui/heycamps/orbit"
import type { ProfileFact } from "@workspace/ui/heycamps/profile"
import type { ServiceItem } from "@workspace/ui/heycamps/services"
import type { TimelineEntry } from "@workspace/ui/heycamps/timeline"

export const EMAIL = "gabrielccarvalhopro@gmail.com"

export const SECTIONS = [
  { label: "Services", id: "services" },
  { label: "Work", id: "work" },
  { label: "Contact", id: "contact" },
]

export const PAGES = [{ label: "About", href: "/about" }]

export const INTRO: { title: string; lead: string; facts: ProfileFact[] } = {
  title: "Hi, I’m Gabe.",
  lead: "I’m a software engineer in Natal, Brazil. For more than five years I’ve built web and mobile products for e-commerce, fintech and education companies in Brazil, France and the US.",
  facts: [
    { value: "5+ years", label: "shipping web and mobile products" },
    {
      value: "Page one",
      label: "on Google after moving Cantoo from React to Next.js",
    },
    {
      value: "Millions",
      label: "of people using the credit tools I worked on at Boa Vista",
    },
  ],
}

export const CAREER: TimelineEntry[] = [
  {
    company: "Fetchly Labs",
    role: "Software Engineer",
    period: "Nov 2024 – now",
    place: "Austin, US (remote)",
    notes: [
      "Build fast Shopify and Next.js storefronts for e-commerce brands.",
      "Write custom Shopify features in Liquid and the Shopify APIs that lift conversion.",
      "Lead code reviews and mentor junior engineers.",
    ],
  },
  {
    company: "Boa Vista",
    role: "Software Engineer",
    period: "Nov 2021 – Jul 2023",
    place: "São Paulo, Brazil (remote)",
    notes: [
      "Built the app’s secure areas in React Native, with biometric login and push notifications.",
      "Brought Google Ads into Consumidor Positivo, opening a new revenue line.",
      "Worked on debt renegotiation and credit tools used by millions.",
    ],
  },
  {
    company: "Cantoo",
    role: "Software Engineer",
    period: "Jun 2020 – Oct 2021",
    place: "Lille, France (remote)",
    notes: [
      "Moved the site from React to Next.js and took it to Google’s first page.",
      "Built one React Native Web app for app stores, browsers and desktop, for inclusive education.",
    ],
  },
  {
    company: "UFRN",
    role: "Software Engineer Intern",
    period: "Mar – Jun 2020",
    place: "Natal, Brazil",
    notes: ["Built the React site and charts for a labor quality platform."],
  },
  {
    company: "iFeira",
    role: "Software Engineer Intern",
    period: "Aug – Nov 2019",
    place: "Natal, Brazil",
    notes: ["Built dashboards and mobile apps for a grocery delivery service."],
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
  // no longer online, so no link
  {
    title: "Adviso",
    tone: "green",
    image: "/img/adviso-1.webp",
    text: "Plain answers from your ad campaigns.",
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
    id: "contact",
    tones: ["purple", "orange"],
    first: [0.45, 0.6],
    second: [0.8, 0.75],
  },
]
