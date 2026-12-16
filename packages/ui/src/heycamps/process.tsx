"use client"

import * as React from "react"

import { useReducedMotion } from "@workspace/ui/hooks/use-reduced-motion"
import { cn } from "@workspace/ui/lib/utils"

const CODE = [
  "export function Product({ product }) {",
  "  const [color, setColor] = useState(product.colors[0]);",
  "  const cart = useCart();",
  "",
  "  return (",
  '    <section className="product">',
  "      <Photo src={product.image} alt={product.name} />",
  "      <h1>{product.name}</h1>",
  "      <Price value={product.price} />",
  "      <Swatches value={color} onChange={setColor} />",
  "      <Button onClick={() => cart.add(product, color)}>",
  "        Add to cart",
  "      </Button>",
  "    </section>",
  "  );",
  "}",
]

const SKETCH: [number, number, number, number, number][] = [
  [24, 24, 72, 16, 4],
  [330, 24, 44, 16, 4],
  [390, 24, 44, 16, 4],
  [450, 24, 44, 16, 4],
  [548, 18, 28, 28, 14],
  [24, 64, 300, 292, 14],
  [348, 72, 176, 32, 6],
  [348, 118, 72, 20, 5],
  [348, 156, 228, 10, 4],
  [348, 176, 190, 10, 4],
  [348, 212, 26, 26, 13],
  [384, 212, 26, 26, 13],
  [420, 212, 26, 26, 13],
  [348, 262, 228, 46, 12],
]

function vars(v: Record<string, number>) {
  return v as React.CSSProperties
}

function paintCode(line: string) {
  return line
    .split(/("[^"]*"|<\/?[A-Za-z0-9]+|\b(?:export|function|const|return)\b)/)
    .map((s, i) => {
      if (!s) return null
      const k =
        s[0] === '"'
          ? "green"
          : s[0] === "<"
            ? "orange"
            : /^(export|function|const|return)$/.test(s)
              ? "purple"
              : ""
      return k ? (
        <b key={i} data-k={k}>
          {s}
        </b>
      ) : (
        s
      )
    })
}

function Sketch() {
  return (
    <div className="hc-make__sketch">
      <svg viewBox="0 0 600 380" fill="none">
        {SKETCH.map(([x, y, w, h, r], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width={w}
            height={h}
            rx={r}
            pathLength={1}
            style={vars({ "--i": i })}
          />
        ))}
        <path
          d="M24 64L324 356M324 64L24 356"
          pathLength={1}
          style={vars({ "--i": 6 })}
        />
        <g className="hc-make__pick">
          <rect x={342} y={256} width={240} height={58} />
          {[
            [342, 256],
            [582, 256],
            [342, 314],
            [582, 314],
          ].map(([x, y], i) => (
            <rect
              key={i}
              className="hc-make__grip"
              x={x! - 4}
              y={y! - 4}
              width={8}
              height={8}
              rx={1.5}
            />
          ))}
        </g>
      </svg>
      <span className="hc-make__size">228 × 46</span>
      <svg className="hc-make__hand" viewBox="0 0 20 22" width={20} height={22}>
        <path
          d="M2 1.5l15 11-7 1.2L6.4 20z"
          fill="currentColor"
          stroke="var(--ground)"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

function Code() {
  return (
    <div className="hc-make__code">
      {CODE.map((l, i) => (
        <div key={i} style={vars({ "--i": i })}>
          <i>{i + 1}</i>
          <span style={vars({ "--len": Math.max(l.length, 1) })}>
            {paintCode(l)}
          </span>
        </div>
      ))}
    </div>
  )
}

function Live() {
  return (
    <div className="hc-make__live">
      <div className="hc-make__nav">
        <b>Halo</b>
        <span>Lamps</span>
        <span>Desk</span>
        <span>About</span>
        <em>
          <u>0</u>
          <u>1</u>
        </em>
      </div>
      <div className="hc-make__photo">
        <i />
        <i />
        <i />
      </div>
      <div className="hc-make__buy">
        <strong>Halo lamp</strong>
        <b>$140</b>
        <p>A warm light for late work, dimmed by touch.</p>
        <div className="hc-make__dots">
          <i />
          <i />
          <i />
        </div>
        <div className="hc-make__add">
          <span>Add to cart</span>
          <span>Added</span>
        </div>
      </div>
    </div>
  )
}

const MAKING = [Sketch, Code, Live]

// One product going from sketch to code to live on the same screen. Each stage dissolves into the next in place.
function Process({
  onStep,
  className,
}: {
  /** Called with 0 (sketch), 1 (code) or 2 (live) when the screen starts changing. */
  onStep?: (step: number) => void
  className?: string
}) {
  const still = useReducedMotion()
  const [state, setState] = React.useState({ at: 0, was: -1 })
  const [seen, setSeen] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  const at = still ? 2 : state.at
  const was = still ? -1 : state.was

  React.useEffect(() => {
    onStep?.(at)
  }, [at, onStep])

  React.useEffect(() => {
    if (still) return
    const io = new IntersectionObserver((e) =>
      setSeen(e[e.length - 1]!.isIntersecting)
    )
    io.observe(root.current!)
    return () => io.disconnect()
  }, [still])

  React.useEffect(() => {
    if (still || !seen) return
    const timer = window.setTimeout(() => {
      setState((s) => ({ at: (s.at + 1) % 3, was: s.at }))
    }, 3000)
    return () => clearTimeout(timer)
  }, [still, seen, state])

  return (
    <div
      ref={root}
      className={cn("hc-make", className)}
      data-at={at}
      aria-hidden
    >
      <div className="hc-make__space">
        <div className="hc-make__screen">
          {MAKING.map((Sheet, i) => (
            <div
              key={i}
              className="hc-make__sheet"
              data-on={at === i}
              data-was={was === i}
              data-first={was < 0}
            >
              <Sheet />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Process }
