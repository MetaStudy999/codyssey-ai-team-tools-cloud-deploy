import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { CanvasTexture, Group, LinearFilter, SRGBColorSpace } from 'three'
import { zones, type PartId, type Zone } from './catalog'
import { Device, Rack } from './Equipment'
import { Block, Boxes, type Box } from './models'
import { devicePosition, partitionGlass, rackOffsets, solidWalls, type Position } from './layout'
import type { ViewMode } from './controls/camera'

export type Quality = 'low' | 'standard' | 'high'
export type SimulationCue = { id: 'S01' | 'S02' | 'S03'; step: number; status: 'idle' | 'running' | 'paused' | 'complete' | 'error' }

const floorTiles: Box[] = Array.from({ length: 18 * 24 }, (_, i) => [
  i % 18 - 8.5, -.052, Math.floor(i / 18) - 11.5, .988, .1, .988,
])
const walkwayStrips: Box[] = [-1.16, 1.16].map(x => [x, .008, -.36, .026, .013, 18.4])
const ceilingRail: Box[] = [-.95, .95].map(x => [x, 3.91, 0, .3, .11, 23.8])
const ceilingLights: Box[] = [-.95, .95].flatMap(x => Array.from({ length: 12 }, (_, i) =>
  [x, 3.835, i * 1.95 - 10.7, .13, .045, 1.61] as Box))
const overheadLights: Box[] = zones.map(({ x, z }) => [x * 1.8, 3.61, z, 3.3, .06, .16])
const posts: Box[] = zones.flatMap(({ x, z }) => [-.83, .83].map(offset =>
  [Math.sign(x) * 1.5, 1.85, z + offset, .14, 3.7, .08] as Box))
const rails: Box[] = partitionGlass.flatMap(({ x, z, width, depth }) => [
  [x, .53, z, width + .025, .038, depth],
  [x, 2.95, z, width + .025, .04, depth],
])
const foundation: Box[] = solidWalls.map(({ x, z, width, depth }) => [x, .38, z, width, .76, depth])
const highWall: Box[] = solidWalls.map(({ x, z, width, depth }) => [x, 2.25, z, width, 3.55, depth])
const trayRails: Box[] = [-5.8, 5.8].map(x => [x, 3.55, -1.42, .39, .12, 20.47])
const joists: Box[] = Array.from({ length: 8 }, (_, i) => [0, 3.95, i * 3.1 - 10.8, 17.6, .1, .14])
const wallPanels: Box[] = [-8.86, 8.86].flatMap(x => Array.from({ length: 12 }, (_, i) =>
  [x, 2.01, i * 1.96 - 10.75, .044, 3.54, 1.9] as Box))
const thresholds: Box[] = zones.map(({ x, z }) => [Math.sign(x) * 1.5, .011, z, .22, .013, 1.56])
const skirting: Box[] = partitionGlass.map(({ x, z, width, depth }) => [x, .15, z, width + .045, .3, depth])

function Sign({ text, heading, color, position, rotate = 0, floor = false, size = [1.6, .39] }: {
  text: string; heading: string; color: string; position: Position; rotate?: number; floor?: boolean; size?: [number, number]
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 128
    const context = canvas.getContext('2d')
    if (!context) throw new Error('안내 표지를 그릴 수 없습니다.')
    context.fillStyle = '#101a28'
    context.fillRect(0, 0, 512, 128)
    context.fillStyle = color
    context.fillRect(0, 0, 9, 128)
    context.font = '600 25px system-ui'
    context.fillText(heading, 31, 43, 452)
    context.fillStyle = '#f0f5fb'
    context.font = '700 42px system-ui'
    context.fillText(text, 30, 96, 452)
    const plate = new CanvasTexture(canvas)
    plate.colorSpace = SRGBColorSpace
    plate.minFilter = LinearFilter
    return plate
  }, [color, heading, text])
  useEffect(() => () => texture.dispose(), [texture])
  return (
    <mesh position={position} rotation={[floor ? -Math.PI / 2 : 0, rotate, 0]}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  )
}

function Room({ overhead }: { overhead: boolean }) {
  return (
    <>
      <Boxes boxes={floorTiles} color="#53647a" metalness={.07} />
      <Boxes boxes={walkwayStrips} color="#9babc6" />
      <Boxes boxes={thresholds} color="#a8b7ca" />
      <Block position={[0, .003, 10]} size={[2.43, .015, 1.98]} color="#3d4f62" />
      <Boxes boxes={overhead ? foundation : highWall} color="#39485b" metalness={.12} />
      {overhead ? null : (
        <>
          <Block position={[0, 3.99, 0]} size={[18, .07, 24]} color="#293645" metalness={.02} />
          <Boxes boxes={wallPanels} color="#45586c" metalness={.08} />
          <Boxes boxes={joists} color="#485669" metalness={.12} />
          <Boxes boxes={trayRails} color="#748395" />
          <Boxes boxes={ceilingRail} color="#637184" />
          <Boxes boxes={ceilingLights} color="#e8f2ff" glow />
          <Boxes boxes={overheadLights} color="#d1e6ff" glow />
          <Boxes boxes={posts} color="#6d8096" />
          <Boxes boxes={rails} color="#697f94" />
          <Sign position={[0, 3.15, -11.89]} color="#a9b8ff" size={[3.7, .89]}
            heading="AI CLOUD LAB 3D" text="교육용 가상 데이터센터" />
          {partitionGlass.map(({ x, z, width, depth }) => (
            <mesh key={`${x}-${z}`} position={[x, 1.71, z]}>
              <boxGeometry args={[width, 3.12, depth]} />
              <meshPhysicalMaterial color="#91bad8" transparent opacity={.14} depthWrite={false} metalness={.2} roughness={.2} />
            </mesh>
          ))}
        </>
      )}
      <Boxes boxes={skirting} color="#49596e" />
    </>
  )
}

type Route = { from: Position; to: Position; color: string; active: boolean; reverse?: boolean }

function Flow({ from, to, color, active, reverse = false }: Route) {
  const packet = useRef<Group>(null)
  const time = useRef(0)
  const invalidate = useThree(state => state.invalidate)
  useEffect(() => {
    time.current = 0
  }, [reverse])
  useFrame((_, delta) => {
    if (!packet.current || !active || document.hidden) return
    time.current = (time.current + delta * .81) % 1
    const t = reverse ? 1 - time.current : time.current
    packet.current.position.set(
      from[0] + (to[0] - from[0]) * t,
      from[1] + (to[1] - from[1]) * t,
      from[2] + (to[2] - from[2]) * t,
    )
    invalidate()
  })
  const [ax, ay, az] = from
  const [bx, by, bz] = to
  const diagonal = Math.hypot(bx - ax, bz - az)
  const yaw = Math.atan2(bx - ax, bz - az)
  const pitch = Math.atan2(ay - by, diagonal)
  const middle: Position = [(ax + bx) / 2, (ay + by) / 2, (az + bz) / 2]
  return (
    <>
      <group position={middle} rotation={[pitch, yaw, 0, 'YXZ']}>
        <Block position={[0, 0, 0]} size={[.035, .035, Math.hypot(diagonal, by - ay)]} color={color} glow />
      </group>
      <group ref={packet} position={middle}>
        <mesh rotation={[pitch + Math.PI / 2, yaw, 0, 'YXZ']}>
          <coneGeometry args={[.072, .22, 8]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>
    </>
  )
}

function Flows({ zone, simulation, reducedMotion, active, facilityFlow }: {
  zone: Zone; simulation: SimulationCue; reducedMotion: boolean; active: boolean; facilityFlow: boolean
}) {
  if (zone.id === 'Z05') return (
    <>
      <Flow from={[-6.25, .48, 5.18]} to={[-3.9, .48, 4.39]} active={active && facilityFlow && !reducedMotion} color="#4fd8ff" />
      <Flow from={[-3.9, 2.12, 6.56]} to={[-6.26, 2.12, 5.8]} active={active && facilityFlow && !reducedMotion} color="#f6a163" />
    </>
  )
  if (zone.id === 'Z06') return (
    <>
      <Flow from={[6.5, .31, 5.9]} to={[6.52, .31, 5.1]} active={active && facilityFlow && !reducedMotion} color="#f3b965" />
      <Flow from={[6.43, .31, 5.1]} to={[4.28, .31, 4.54]} active={active && facilityFlow && !reducedMotion} color="#f3e28d" />
    </>
  )
  if (zone.id !== 'Z02' || simulation.id !== 'S01' || simulation.status === 'idle' || simulation.step < 0) return null
  const response = simulation.step >= 6
  const nodes: Position[] = [
    [3.23, 1.19, -7.78], [3.42, 1.67, -9.27], [4.03, 1.19, -7.87],
    [4.68, 1.19, -8.04], [5.27, 1.19, -8.21], [5.73, 1.19, -8.5],
  ]
  const index = Math.max(0, Math.min(simulation.step, 5))
  const origin = response ? 5 : index === 1 ? 0 : Math.max(0, index - 1)
  const destination = response ? 0 : Math.max(1, index)
  return (
    <Flow from={nodes[origin]} to={nodes[destination]}
      active={active && simulation.status === 'running' && !reducedMotion} color={simulation.status === 'error' ? '#ff707d' : response ? '#9bffc5' : '#78e6fc'} />
  )
}

export function GraphicsLifecycle({ invalidateRef, onError, onReady, autoReduce }: {
  invalidateRef: RefObject<() => void>; onError: (message: string) => void; onReady: () => void; autoReduce?: () => void
}) {
  const gl = useThree(state => state.gl)
  const invalidate = useThree(state => state.invalidate)
  const first = useRef(true)
  const slowFrames = useRef(0)
  useEffect(() => {
    invalidateRef.current = invalidate
    const canvas = gl.domElement
    const lost = (event: Event) => {
      event.preventDefault()
      onError('그래픽 연결이 끊겼습니다. 2D 학습으로 이어서 보거나 3D를 다시 시작할 수 있습니다.')
    }
    canvas.addEventListener('webglcontextlost', lost)
    return () => {
      invalidateRef.current = () => {}
      canvas.removeEventListener('webglcontextlost', lost)
    }
  }, [gl, invalidate, invalidateRef, onError])
  useFrame((_, delta) => {
    if (first.current) {
      first.current = false
      onReady()
    }
    if (!autoReduce) return
    slowFrames.current = delta >= .048 && delta <= .25 ? slowFrames.current + 1 : 0
    if (slowFrames.current === 24) autoReduce()
  })
  return null
}

export function Scene({ mode, zone, deviceId, part, exploded, reducedMotion, facilityFlow, visible, simulation, quality,
  onPick, onPart }: {
  mode: ViewMode; zone: Zone | null; deviceId: string; part: PartId; exploded: boolean; reducedMotion: boolean
  simulation: SimulationCue; quality: Quality; facilityFlow: boolean; visible: boolean
  onPick: (zone: Zone, deviceId?: string) => void; onPart: (part: PartId) => void
}) {
  const overhead = mode === 'overview'
  const fieldLights = quality === 'low' ? [7.4, -7.4] : [7.4, 0, -7.4]
  const localSpot = zone && !overhead ? [zone.x * 1.5, 3.51, zone.z - .7] as Position : undefined
  const pick = (event: ThreeEvent<MouseEvent>, current: Zone, deviceId = current.deviceId as string) => {
    if (event.delta > 5) return
    event.stopPropagation()
    onPick(current, deviceId)
  }
  return (
    <>
      <color attach="background" args={['#131d2a']} />
      {!overhead && <fog attach="fog" args={['#142030', 18, 33]} />}
      <hemisphereLight args={['#e0efff', '#798aab', 1.65]} />
      <directionalLight position={[1, 7, 6]} intensity={2} color="#d3e5ff" />
      <directionalLight position={[-7, 2.7, -2]} intensity={.62} color="#eef2ff" />
      {localSpot && <pointLight position={localSpot} intensity={quality === 'high' ? 32 : 25} distance={8} decay={2} color="#dfeaff" />}
      {fieldLights.map(z => <pointLight key={z} position={[0, 3.21, z]} intensity={35} distance={13} decay={2} color="#c1dafa" />)}
      {quality === 'high' && <pointLight position={[4, 3.6, -7]} intensity={22} distance={11} decay={2} color="#d1ddff" />}
      <Room overhead={overhead} />
      {zones.map(current => (
        <group key={current.id}>
          {!overhead && <Sign
            position={[Math.sign(current.x) * 1.485, 2.82, current.z]}
            rotate={current.x < 0 ? Math.PI / 2 : -Math.PI / 2}
            color={current.color} heading={`${current.id} / ${current.english}`} text={current.name} />}
          {overhead && <>
            <group position={[current.x * 1.6, .13, current.z]} rotation={[-Math.PI / 2, 0, 0]}>
              <mesh onClick={event => pick(event, current)}>
                <planeGeometry args={[5.5, 5.65]} />
                <meshBasicMaterial color={current.color} transparent opacity={.24} depthWrite={false} />
              </mesh>
            </group>
            <Sign position={[current.x * 1.58, .2, current.z + 1.94]} floor color={current.color}
              size={[3.4, .84]} heading={`${current.id} / ${current.english}`} text={current.name} />
          </>}
          <group position={devicePosition(current)} rotation={[0, current.x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
            <Device zone={current} selected={deviceId === current.deviceId} reducedMotion={reducedMotion}
              facilityFlow={visible && facilityFlow && !overhead} exhibit={mode === 'detail' && current.id === 'Z01' && deviceId === 'server'}
              exploded={exploded} part={part} onPart={onPart}
              step={simulation.id === 'S03' && simulation.status !== 'idle' ? simulation.step : -1}
              status={simulation.id === 'S02' ? simulation.status : 'idle'}
              onPick={event => pick(event, current)} />
          </group>
          {current.id === 'Z01' && rackOffsets.map(([ox, oz], index) => {
            const [x, , z] = devicePosition(current)
            return <group position={[x + ox, 0, z + oz]} rotation={[0, Math.PI / 2, 0]} key={index}>
              {deviceId === `server-rack-${index + 1}` && <Block position={[0, .013, .27]} size={[.66, .022, 1.2]} color={current.color} glow />}
              <Rack detail={quality !== 'low'} reducedMotion={reducedMotion} onPick={event => pick(event, current, `server-rack-${index + 1}`)} />
            </group>
          })}
        </group>
      ))}
      {zone && <Flows zone={zone} simulation={simulation} reducedMotion={reducedMotion} active={visible && !overhead} facilityFlow={facilityFlow} />}
    </>
  )
}
