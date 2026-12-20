import { describe, expect, it } from 'vitest'
import { buildNetwork } from './network'

describe('buildNetwork', () => {
  const net = buildNetwork(1440, 1200, 190)

  it('is the same pattern every time and stays small', () => {
    expect(buildNetwork(1440, 1200, 190)).toEqual(net)
    expect(net.nodes.length).toBeLessThan(80)
    expect(buildNetwork(390, 1100, 150).nodes.length).toBeLessThan(40)
  })

  it('keeps every node inside the repeat and gives each one a line, so pulses never get stranded', () => {
    for (const node of net.nodes) {
      expect(node.y).toBeGreaterThanOrEqual(0)
      expect(node.y).toBeLessThanOrEqual(1200)
    }
    for (const edges of net.links) expect(edges.length).toBeGreaterThan(0)
  })

  it('repeats seamlessly: lines leaving the bottom row continue into the top row', () => {
    const wrapped = net.edges.filter((edge) => edge.wrap)
    expect(wrapped.length).toBeGreaterThan(0)
    for (const { a, b } of wrapped) expect(net.nodes[a].y).toBeGreaterThan(net.nodes[b].y)
  })
})
