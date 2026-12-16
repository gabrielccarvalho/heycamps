"use client"

import * as React from "react"

import {
  css,
  grain,
  mix,
  smooth,
  stillMotion,
  TONES,
  type Rgb,
  type Tone,
} from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/heycamps/button"
import { Stage, type Draw } from "@workspace/ui/heycamps/stage"

export type OrbitItem = {
  title: string
  /** What it does, in about eight words. */
  text: string
  /** The project's best screen, 1210 by 743. */
  image?: string
  /** The live site. Leave it out when the project is offline, and no button appears. */
  href?: string
  target?: "_blank"
  /** Defaults to "Visit" and the title. */
  action?: string
  /** Takes the button's place when there is no live site. */
  note?: string
  tone?: Tone
}

type Ctl = {
  tones: Tone[]
  pool: (HTMLElement | null)[]
  angle: number
  push: number
  ease: number
  rest: number
  goal: number | null
  drag?: boolean
  over?: boolean
  still?: boolean
  front: number
  onFront?: (i: number) => void
  draw: Draw
}

type Pt = [number, number]

function circle(ctl: Ctl): Draw {
  let last = 0
  return (ctx, w, ht, t, c) => {
    const small = w < 760
    const n = ctl.tones.length
    const turn = (Math.PI * 2) / n
    // with few screens they grow, and the floor tips so the far ones show over the near one
    const few = n < 5
    const R = small ? Math.max(230, w * 0.62) : Math.min(w * 0.4, 600)
    const D = small ? 900 : 1500
    const pitch = few ? 0.36 : 0.28
    const cx0 = w / 2
    const cy0 = ht * 0.6
    const size = small
      ? Math.min(0.9, (w - 32) / 560)
      : Math.min(few ? 1.18 : 1, w / (few ? 1000 : 1180))
    const dt = Math.min(Math.max(t - last, 0), 0.1)
    last = t
    // turning: a held angle, a chosen project, or a slow drift that lingers on each screen
    if (ctl.drag) ctl.rest = t + 5
    else if (ctl.goal != null) {
      const gap = ctl.goal - ctl.angle
      ctl.angle += gap * (ctl.still ? 1 : Math.min(1, dt * 3.4))
      if (Math.abs(gap) < 0.002) {
        ctl.angle = ctl.goal
        ctl.goal = null
      }
      ctl.rest = t + 14
    } else if (t > ctl.rest && !ctl.over) {
      const off = Math.abs(ctl.angle / turn - Math.round(ctl.angle / turn)) * 2
      ctl.ease += (1 - ctl.ease) * dt * 1.4
      ctl.angle -= dt * (0.045 + 0.34 * smooth(off * 1.5)) * ctl.ease
    } else ctl.ease = 0
    function at(X: number, Z: number): [number, number, number] {
      const s = D / (D + R - Z)
      return [cx0 + X * s, cy0 + Z * pitch * s, s]
    }
    const seats = ctl.tones.map((tone, i) => {
      const a = ctl.angle + i * turn
      return {
        x: R * Math.sin(a),
        z: R * Math.cos(a),
        f: (1 + Math.cos(a)) / 2,
        sin: Math.sin(a),
        tone: c[`glow-${tone}`],
      }
    })

    // the floor: squares that light up under whatever is standing on them
    const P = small ? 36 : 54
    const N = Math.ceil((R * 1.85) / P)
    const idle = c.dark
      ? mix(c.ground, c.line, 0.62)
      : mix(c.ground, c.line, 0.7)
    const side = c.dark ? mix(c.ground, c.line, 0.3) : mix(c.line, c.ink, 0.1)
    function quad(q: Pt[], fill: Rgb) {
      ctx.fillStyle = css(fill)
      ctx.beginPath()
      ctx.moveTo(q[0]![0], q[0]![1])
      ctx.lineTo(q[1]![0], q[1]![1])
      ctx.lineTo(q[2]![0], q[2]![1])
      ctx.lineTo(q[3]![0], q[3]![1])
      ctx.closePath()
      ctx.fill()
    }
    for (let gz = -N; gz <= N; gz++) {
      for (let k = N * 2; k >= 0; k--) {
        const gx = k % 2 ? (k + 1) / 2 : -k / 2
        const X = gx * P
        const Z = gz * P
        const r = Math.sqrt(X * X + Z * Z)
        const edge = smooth((R * 1.85 - r) / (R * 0.75))
        if (edge < 0.01) continue
        const o = at(X, Z)
        if (o[0] < -60 || o[0] > w + 60 || o[1] > ht + 40) continue
        const g = grain(gx + 70, gz + 70)
        const sum: Rgb = [0, 0, 0]
        let lit = 0
        let tot = 0.0001
        for (const seat of seats) {
          const dx = X - seat.x
          const dz = Z - seat.z - P * 1.5
          const e =
            Math.exp(-((dx * dx) / 3.4 + dz * dz) / (P * P * 3.2)) *
            (0.22 + 0.78 * seat.f * seat.f)
          lit += e
          tot += e
          for (let j = 0; j < 3; j++) sum[j]! += seat.tone[j]! * e
        }
        const col: Rgb = [sum[0] / tot, sum[1] / tot, sum[2] / tot]
        lit =
          Math.min(1, lit * (0.8 + 0.3 * g)) +
          (g > 0.93 ? 0.16 * (0.5 + 0.5 * Math.sin(t + gx * 2 + gz)) : 0)
        const up = (3 + lit * (6 + 16 * g)) * (small ? 0.6 : 1)
        const q0 = P * 0.43
        const A = at(X - q0, Z - q0)
        const B = at(X + q0, Z - q0)
        const C = at(X + q0, Z + q0)
        const E = at(X - q0, Z + q0)
        const a: Pt = [A[0], A[1] - up * A[2]]
        const b: Pt = [B[0], B[1] - up * B[2]]
        const d: Pt = [C[0], C[1] - up * C[2]]
        const f: Pt = [E[0], E[1] - up * E[2]]
        const face = mix(
          side,
          mix(col, c.dark ? [0, 0, 0] : c.ink, c.dark ? 0.4 : 0.2),
          Math.min(lit, 1) * 0.9
        )
        ctx.globalAlpha = edge * (0.45 + 0.55 * smooth((o[2] - 0.5) / 0.4))
        quad([f, d, [C[0], C[1]], [E[0], E[1]]], face)
        if (X > P * 0.5) {
          quad(
            [a, f, [E[0], E[1]], [A[0], A[1]]],
            mix(face, [0, 0, 0], c.dark ? 0.3 : 0.1)
          )
        } else if (X < -P * 0.5) {
          quad(
            [b, d, [C[0], C[1]], [B[0], B[1]]],
            mix(face, [0, 0, 0], c.dark ? 0.3 : 0.1)
          )
        }
        quad([a, b, d, f], mix(idle, col, Math.min(lit, 1) * 0.95))
      }
    }
    ctx.globalAlpha = 1
    const front = seats.reduce((a, s, i) => (s.f > seats[a]!.f ? i : a), 0)
    if (front !== ctl.front) {
      ctl.front = front
      ctl.onFront?.(front)
    }
    ctl.pool.forEach((el, i) => {
      if (!el) return
      const q = seats[i]!
      const o = at(q.x, q.z)
      const lift = (small ? 40 : 62) + 5 * Math.sin(t * 0.8 + i * 1.7)
      el.style.transform = `translate(${o[0].toFixed(1)}px,${(o[1] - lift * o[2]).toFixed(1)}px) translate(-50%,-100%) scale(${(o[2] * size).toFixed(4)}) perspective(1300px) rotateY(${(q.sin * 48).toFixed(2)}deg)`
      el.style.zIndex = String(Math.round(o[2] * 1000))
      el.style.setProperty("--veil", (0.8 * Math.pow(1 - q.f, 0.8)).toFixed(3))
      // the caption undoes the card's scale, so its type keeps its real size in front
      el.style.setProperty("--k", size.toFixed(4))
      const say = smooth((q.f - 0.62) / 0.3)
      const caption = el.lastElementChild as HTMLElement
      caption.style.opacity = say.toFixed(3)
      caption.style.pointerEvents = say > 0.6 ? "auto" : "none"
    })
  }
}

function create(tones: Tone[]) {
  const ctl = {
    tones,
    pool: [],
    angle: 0,
    push: 0,
    ease: 0,
    rest: 8,
    goal: null,
    front: 0,
  } as unknown as Ctl
  ctl.draw = circle(ctl)
  return ctl
}

// One large screen per project, circling over a floor of squares.
function Orbit({
  items,
  className,
  ...props
}: React.ComponentProps<"div"> & { items: OrbitItem[] }) {
  const box = React.useRef<HTMLDivElement>(null)
  const keep = React.useRef<Ctl>(null)
  const [front, setFront] = React.useState(0)
  const tones = items.map((it, i) => it.tone ?? TONES[i % 4]!)
  const tonesKey = tones.join()

  const control = React.useCallback(() => {
    keep.current ??= create(tonesKey.split(",") as Tone[])
    return keep.current
  }, [tonesKey])

  const draw = React.useCallback<Draw>(
    (...args) => control().draw(...args),
    [control]
  )

  // the shortest way round that brings one screen to the front
  const face = React.useCallback(
    (i: number) => {
      const ctl = control()
      const full = Math.PI * 2
      const to = (-i * full) / ctl.tones.length
      ctl.push = 0
      ctl.goal = to + Math.round((ctl.angle - to) / full) * full
      if (ctl.still) {
        box.current
          ?.querySelector("canvas")
          ?.dispatchEvent(new Event("hc-paint"))
      }
    },
    [control]
  )

  React.useEffect(() => {
    const el = box.current!
    const ctl = control()
    let from = 0
    let start = 0
    let lastX = 0
    let lastT = 0
    let moved = false
    let id: number | null = null
    ctl.still = stillMotion()
    ctl.onFront = setFront
    function repaint() {
      if (ctl.still)
        el.querySelector("canvas")?.dispatchEvent(new Event("hc-paint"))
    }
    function down(e: PointerEvent) {
      if (e.button) return
      id = e.pointerId
      from = lastX = e.clientX
      start = ctl.angle
      lastT = e.timeStamp
      moved = false
      ctl.push = 0
    }
    function move(e: PointerEvent) {
      if (e.pointerId !== id) return
      const dx = e.clientX - from
      if (!moved && Math.abs(dx) < 6) return
      if (!moved) {
        moved = true
        ctl.drag = true
        ctl.goal = null
        el.setPointerCapture(id)
        el.dataset.drag = "true"
      }
      const k = 2.1 / Math.min(el.clientWidth, 1100)
      ctl.angle = start + dx * k
      ctl.push = ctl.still
        ? 0
        : Math.max(
            -3,
            Math.min(
              3,
              (((e.clientX - lastX) * k) / Math.max(e.timeStamp - lastT, 8)) *
                1000
            )
          )
      lastX = e.clientX
      lastT = e.timeStamp
      repaint()
    }
    function up(e: PointerEvent) {
      if (e.pointerId !== id) return
      id = null
      ctl.drag = false
      delete el.dataset.drag
      const target = e.target as Element
      if (!moved && e.type === "pointerup") {
        const hit = !target.closest("a") && target.closest(".hc-orbit__item")
        if (hit) face(ctl.pool.indexOf(hit as HTMLElement))
      } else if (moved) {
        // lands on a screen: a fifth of the way there, or a throw, is enough to reach the next one
        const turn = (Math.PI * 2) / ctl.tones.length
        const carry = e.timeStamp - lastT > 90 ? 0 : ctl.push * 0.8
        const way = (ctl.angle + carry - start) / turn
        ctl.goal =
          (Math.round(start / turn) +
            Math.sign(way) * Math.ceil(Math.abs(way) - 0.2)) *
          turn
        ctl.push = 0
        repaint()
      }
    }
    // letting go of a throw over a button must not open it
    function click(e: MouseEvent) {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
        moved = false
      }
    }
    function stay(e: DragEvent) {
      e.preventDefault()
    }
    el.addEventListener("click", click, true)
    el.addEventListener("dragstart", stay)
    el.addEventListener("pointerdown", down)
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", up)
    el.addEventListener("pointercancel", up)
    return () => {
      el.removeEventListener("click", click, true)
      el.removeEventListener("dragstart", stay)
      el.removeEventListener("pointerdown", down)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", up)
      el.removeEventListener("pointercancel", up)
    }
  }, [control, face])

  return (
    <div className={cn("hc-orbit", className)} {...props}>
      <div ref={box} className="hc-orbit__ring">
        <Stage draw={draw} />
        {items.map((it, i) => (
          // the caption hangs from its screen and goes round with it; reaching its button with the keyboard brings it to the front
          <article
            key={it.title}
            ref={(el) => {
              control().pool[i] = el
            }}
            className="hc-orbit__item"
            onFocus={() => {
              control().over = true
              face(i)
            }}
            onBlur={() => {
              control().over = false
            }}
            onMouseEnter={() => {
              control().over = true
            }}
            onMouseLeave={() => {
              control().over = false
            }}
          >
            <div className="hc-orbit__shot" aria-hidden>
              {it.image ? (
                <img src={it.image} alt="" draggable={false} />
              ) : (
                <span
                  className="hc-orbit__blank"
                  style={
                    {
                      "--hc-a": `var(--glow-${tones[i]})`,
                    } as React.CSSProperties
                  }
                />
              )}
            </div>
            <div className="hc-orbit__say">
              <div>
                <div>
                  <h3 className="title">{it.title}</h3>
                  <p className="body">{it.text}</p>
                </div>
                {it.href ? (
                  <Button
                    variant="secondary"
                    href={it.href}
                    target={it.target}
                    rel={
                      it.target === "_blank" ? "noopener noreferrer" : undefined
                    }
                    arrow
                  >
                    {it.action ?? `Visit ${it.title}`}
                  </Button>
                ) : (
                  it.note && <p className="small">{it.note}</p>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <ul className="hc-orbit__pick small">
        {items.map((it, i) => (
          <li key={it.title}>
            <button
              type="button"
              aria-pressed={front === i}
              style={
                { "--hc-a": `var(--glow-${tones[i]})` } as React.CSSProperties
              }
              onClick={() => face(i)}
            >
              {it.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { Orbit }
