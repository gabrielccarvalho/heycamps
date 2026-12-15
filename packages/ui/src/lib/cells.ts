// Lowercase, drawn thin here; bitmap() doubles every stroke sideways to match Geist at weight 600. Rows 0-1 ascender, 2-6 body, 7-8 descender.
const LETTERS: Record<string, string> = {
  a: "/ / ###/   #/ ###/#  #/ ###",
  b: "#/#/### /#  #/#  #/#  #/### ",
  c: "/ / ###/#   /#   /#   / ###",
  d: "   #/   #/ ###/#  #/#  #/#  #/ ###",
  e: "/ / ## /#  #/####/#   / ###",
  f: " ##/#  /###/#  /#  /#  /#  ",
  g: "/ / ###/#  #/#  #/#  #/ ###/   #/ ## ",
  h: "#/#/### /#  #/#  #/#  #/#  #",
  i: "#/ /#/#/#/#/#",
  j: "  #/   /  #/  #/  #/  #/  #/  #/## ",
  k: "#/#/#  #/# # /##  /# # /#  #",
  l: "# /# /# /# /# /# / #",
  m: "/ /###### /#  #  #/#  #  #/#  #  #/#  #  #",
  n: "/ /### /#  #/#  #/#  #/#  #",
  o: "/ / ## /#  #/#  #/#  #/ ## ",
  p: "/ /### /#  #/#  #/#  #/### /#   /#   ",
  q: "/ / ###/#  #/#  #/#  #/ ###/   #/   #",
  r: "/ /# #/## /#  /#  /#  ",
  s: "/ / ###/#   / ## /   #/### ",
  t: "#  /#  /###/#  /#  /#  / ##",
  u: "/ /#  #/#  #/#  #/#  #/ ###",
  v: "/ /#   #/#   #/#   #/ # # /  #  ",
  w: "/ /#  #  #/#  #  #/#  #  #/#  #  #/ ## ## ",
  x: "/ /#  #/#  #/ ## /#  #/#  #",
  y: "/ /#  #/#  #/#  #/#  #/ ###/   #/ ## ",
  z: "/ /####/   #/ ## /#   /####",
  ".": "/ / / / / /#",
  " ": "  ",
}

export type Bitmap = { rows: string[]; w: number }

export function bitmap(word: string): Bitmap {
  let rows = ["", "", "", "", "", "", "", "", ""]
  word
    .toLowerCase()
    .split("")
    .forEach((ch, n) => {
      let g = (LETTERS[ch] ?? LETTERS[" "]!).split("/")
      const w = Math.max(...g.map((r) => r.length)) + 1
      g = g.map((r) =>
        (r + " ")
          .split("")
          .map((c, i) => (c === "#" || r[i - 1] === "#" ? "#" : " "))
          .join("")
      )
      rows = rows.map((r, i) => r + (n ? " " : "") + (g[i] ?? "").padEnd(w))
    })
  return { rows, w: rows[0]!.length }
}
