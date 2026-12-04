import { zones, type Zone } from './catalog'

export type Position = [number, number, number]
export type Rect = { x: number; z: number; width: number; depth: number }

export const entry: Position = [0, 1.6, 10]
export const roomWidth = 18
export const roomLength = 24
export const eyeHeight = 1.6

export function devicePosition(zone: Zone): Position {
  return [Math.sign(zone.x) * 6.25, 0, zone.z]
}

export const partitionGlass: Rect[] = zones.flatMap(({ x, z }) => [
  { x: Math.sign(x) * 1.5, z: z - 2.15, width: .1, depth: 2.7 },
  { x: Math.sign(x) * 1.5, z: z + 2.15, width: .1, depth: 2.7 },
])

export const solidWalls: Rect[] = [
  { x: -9, z: 0, width: .2, depth: 24 },
  { x: 9, z: 0, width: .2, depth: 24 },
  { x: 0, z: -12, width: 18, depth: .2 },
  { x: 0, z: 12, width: 18, depth: .2 },
  ...[-5, 2, 9].flatMap(z => [-5.25, 5.25].map(x => ({ x, z, width: 7.5, depth: .16 }))),
]

export const rackOffsets = [[-.9, 1.5], [-.9, -1.5], [0, 1.3], [0, -1.3]] as const
export const equipmentBounds: Rect[] = zones.flatMap(zone => {
  const [x, , z] = devicePosition(zone)
  const cabinet = { x, z, width: zone.id === 'Z05' ? .9 : 1, depth: zone.id === 'Z05' ? 1.8 : 1.3 }
  if (zone.id !== 'Z01') return [cabinet]
  return [cabinet, ...rackOffsets.map(([offset, depth]) => ({ x: x + offset, z: z + depth, width: 1, depth: .6 }))]
})

const obstacles = [...solidWalls, ...partitionGlass, ...equipmentBounds]

export function canMoveTo(x: number, z: number) {
  const radius = .25
  if (Math.abs(x) >= roomWidth / 2 - radius || Math.abs(z) >= roomLength / 2 - radius) return false
  return obstacles.every(wall =>
    Math.abs(x - wall.x) >= wall.width / 2 + radius ||
    Math.abs(z - wall.z) >= wall.depth / 2 + radius,
  )
}
