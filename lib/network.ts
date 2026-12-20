export type NetworkNode = { x: number; y: number; phase: number }
/** A line between two nodes. `wrap` is 1 when it runs from the bottom row into the next repeat of the pattern. */
export type NetworkEdge = { a: number; b: number; wrap: 0 | 1 }
export type Network = { nodes: NetworkNode[]; edges: NetworkEdge[]; links: number[][] }

/** Small seeded generator, so the pattern is the same on every visit. */
function random(seed: number) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * The background network: a loose, jittered lattice `width` wide that repeats seamlessly every `height` pixels, so
 * it can flow past for as long as the page scrolls. `links[n]` lists the edges touching node n, which is how a light
 * pulse finds its next line.
 */
export function buildNetwork(width: number, height: number, cell: number, seed = 7): Network {
  const next = random(seed)
  const cols = Math.max(2, Math.round(width / cell)) + 1
  const rows = Math.max(3, Math.round(height / cell))
  const stepX = width / (cols - 1)
  const stepY = height / rows
  const nodes: NetworkNode[] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      nodes.push({
        x: (c + (next() - 0.5) * 0.7) * stepX,
        y: (r + 0.5 + (next() - 0.5) * 0.7) * stepY,
        phase: next() * Math.PI * 2,
      })
    }
  }
  const edges: NetworkEdge[] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * cols + c
      const below = ((r + 1) % rows) * cols
      const wrap = r === rows - 1 ? 1 : 0
      // Every node joins the row below, straight or diagonally; only some join sideways, which keeps it airy.
      const lean = next() < 0.4 ? (next() < 0.5 ? -1 : 1) : 0
      edges.push({ a, b: below + Math.min(cols - 1, Math.max(0, c + lean)), wrap })
      if (c < cols - 1 && next() < 0.55) edges.push({ a, b: a + 1, wrap: 0 })
    }
  }
  const links: number[][] = nodes.map(() => [])
  edges.forEach((edge, i) => {
    links[edge.a].push(i)
    links[edge.b].push(i)
  })
  return { nodes, edges, links }
}
