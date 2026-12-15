export type Rgb = [number, number, number]
export type Tone = "green" | "yellow" | "orange" | "purple"

export const TONES: Tone[] = ["green", "yellow", "orange", "purple"]
export const NEXT: Record<Tone, Tone> = {
  green: "yellow",
  yellow: "orange",
  orange: "purple",
  purple: "orange",
}

export function rgb(ctx: CanvasRenderingContext2D, value: string): Rgb {
  ctx.fillStyle = "#000"
  ctx.fillStyle = value.trim()
  const c = String(ctx.fillStyle)
  if (c[0] === "#") {
    return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as Rgb
  }
  return (c.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number) as Rgb
}

export function blend(stops: Rgb[], t: number) {
  const x = Math.min(Math.max(t, 0), 1) * (stops.length - 1)
  const i = Math.min(Math.floor(x), stops.length - 2)
  const f = x - i
  const a = stops[i]!
  const b = stops[i + 1]!
  return `rgb(${a.map((v, k) => Math.round(v + (b[k]! - v) * f)).join(",")})`
}

export function smooth(t: number) {
  t = Math.min(Math.max(t, 0), 1)
  return t * t * (3 - 2 * t)
}

export function grain(x: number, y: number) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
  return n - Math.floor(n)
}

export function mix(a: Rgb, b: Rgb, f: number): Rgb {
  return [
    a[0] + (b[0] - a[0]) * f,
    a[1] + (b[1] - a[1]) * f,
    a[2] + (b[2] - a[2]) * f,
  ]
}

export function css(c: Rgb, a?: number) {
  return `rgba(${c.map(Math.round).join(",")},${a == null ? 1 : a})`
}

export function times<T>(n: number, f: (i: number) => T) {
  return Array.from({ length: n }, (_, i) => f(i))
}

export function stillMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches
}
