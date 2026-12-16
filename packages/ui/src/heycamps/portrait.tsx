"use client"

import * as React from "react"

import { grain, smooth, stillMotion } from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"

const SIDE = 50 // squares across the picture
const SPILL = 8 // squares of room around it, as in heycamps.css
const WHOLE = 0.72 // from here up a square shows the picture itself
const SETTLE = 1800

// A picture made of squares: they settle into it on load and crumble at its edges.
function build(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const ctx = canvas.getContext("2d")!
  const still = stillMotion()
  const span = SIDE + SPILL * 2
  const tones: string[] = []
  let pitch = 0
  let start = 0
  let raf = 0
  let last = 0
  let seen = false

  function sample() {
    const small = document.createElement("canvas")
    small.width = small.height = SIDE
    const sx = small.getContext("2d")!
    sx.imageSmoothingQuality = "high"
    sx.drawImage(img, 0, 0, SIDE, SIDE)
    const { data } = sx.getImageData(0, 0, SIDE, SIDE)
    for (let i = 0; i < data.length; i += 4) {
      tones.push(`rgb(${data[i]},${data[i + 1]},${data[i + 2]})`)
    }
  }
  function size() {
    const d = Math.min(window.devicePixelRatio || 1, 2)
    // whole device pixels, or the squares show seams
    pitch = Math.max(Math.round((canvas.clientWidth * d) / span), 1)
    canvas.width = canvas.height = pitch * span
    paint(performance.now())
  }
  function paint(now: number) {
    if (!pitch || !tones.length) return
    const t = still ? 0 : now / 1000
    const settled = still ? 1 : Math.min((now - start) / SETTLE, 1)
    const edge = SPILL * pitch
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, edge, edge, SIDE * pitch, SIDE * pitch)
    for (let y = 0; y < span; y++) {
      for (let x = 0; x < span; x++) {
        const ix = x - SPILL
        const iy = y - SPILL
        const inside = Math.min(ix, iy, SIDE - 1 - ix, SIDE - 1 - iy)
        const g = grain(x + 1, y + 1)
        let v = Math.min(
          inside / 8 + (g - 0.45) * 0.9 + 0.07 * Math.sin(t * 1.1 + g * 40),
          1
        )
        if (settled < 1) {
          const far = Math.hypot(ix / SIDE - 0.5, iy / SIDE - 0.4)
          v = Math.min(v, smooth((settled * 1.7 - far - g * 0.35) / 0.6))
        }
        if (v >= WHOLE) continue
        const left = x * pitch
        const top = y * pitch
        ctx.clearRect(left, top, pitch, pitch)
        if (v <= 0.04) continue
        const s = pitch * (0.3 + 0.58 * (v / WHOLE))
        const k = (pitch - s) / 2
        const cx = Math.min(Math.max(ix, 0), SIDE - 1)
        const cy = Math.min(Math.max(iy, 0), SIDE - 1)
        ctx.fillStyle = tones[cy * SIDE + cx]!
        ctx.beginPath()
        ctx.roundRect(left + k, top + k, s, s, s * 0.22)
        ctx.fill()
      }
    }
  }
  function tick(now: number) {
    if (now - last > (now - start < SETTLE + 60 ? 24 : 90)) {
      last = now
      paint(now)
    }
    raf = requestAnimationFrame(tick)
  }

  const ro = new ResizeObserver(size)
  const io = new IntersectionObserver((e) => {
    const v = e[e.length - 1]!.isIntersecting
    if (v === seen) return
    seen = v
    if (v && !still) raf = requestAnimationFrame(tick)
    else cancelAnimationFrame(raf)
  })
  function begin() {
    sample()
    start = performance.now()
    ro.observe(canvas)
    io.observe(canvas)
    canvas.dataset.on = "true"
  }
  let gone = false
  img.decode().then(
    () => !gone && begin(),
    () => {}
  )
  return () => {
    gone = true
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    delete canvas.dataset.on
  }
}

/** Takes one square image, which shows as it is until the squares are ready. */
function Portrait({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const img = ref.current!.querySelector("img")
    if (img) return build(canvas.current!, img)
  }, [])

  return (
    <div ref={ref} className={cn("hc-portrait", className)} {...props}>
      <canvas ref={canvas} aria-hidden />
      {children}
    </div>
  )
}

export { Portrait }
