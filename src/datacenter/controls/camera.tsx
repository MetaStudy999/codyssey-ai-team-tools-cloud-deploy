import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei/core/OrthographicCamera.js'
import { MathUtils } from 'three'
import { zones } from '../catalog'
import { canMoveTo, entry, type Position } from '../layout'

export type ViewMode = 'free' | 'tour' | 'overview' | 'detail'
export type Pose = { position: Position; yaw: number; pitch: number }
export type CameraTarget = { position: Position; lookAt: Position; animate?: boolean }
export type Input = { keys: Set<string>; taps: Set<string>; dx: number; dy: number }
export type CameraCommand = CameraTarget | Pose

export const motionKeys = new Map([
  ['w', 'forward'], ['arrowup', 'forward'], ['s', 'backward'], ['arrowdown', 'backward'],
  ['a', 'left'], ['arrowleft', 'left'], ['d', 'right'], ['arrowright', 'right'],
])

const compassNames = ['북', '북동', '동', '남동', '남', '남서', '서', '북서']

export const entrance: CameraTarget = { position: entry, lookAt: [0, 1.6, 0] }

function resolvePose(command: CameraCommand): Pose {
  if ('yaw' in command) return { ...command, position: [...command.position] }
  const [x, y, z] = command.position
  const [targetX, targetY, targetZ] = command.lookAt
  return {
    position: [x, y, z],
    yaw: Math.atan2(x - targetX, z - targetZ),
    pitch: Math.atan2(targetY - y, Math.hypot(x - targetX, z - targetZ)),
  }
}

function locationLabel(x: number, z: number) {
  if (z >= 9) return { code: 'ENT', name: '입구' }
  if (Math.abs(x) <= 1.5) return { code: 'AISLE', name: '중앙 통로' }
  const room = zones.find(zone => x * zone.x > 0 && Math.abs(z - zone.z) < 3.5)
  return room ? { code: room.id, name: room.name } : { code: 'AISLE', name: '중앙 통로' }
}

export function CameraRig({ mode, command, reducedMotion, input, pose, marker, viewport, location, caption }: {
  mode: ViewMode
  command: CameraCommand
  reducedMotion: boolean
  input: RefObject<Input>
  pose: RefObject<Pose>
  marker: RefObject<SVGGElement | null>
  viewport: RefObject<HTMLDivElement | null>
  location: RefObject<HTMLDivElement | null>
  caption: RefObject<HTMLElement | null>
}) {
  const perspective = useRef(useThree(state => state.camera))
  const invalidate = useThree(state => state.invalidate)
  const size = useThree(state => state.size)
  const frame = useRef(0)
  const transition = useRef<{ from: Pose; to: Pose; elapsed: number } | null>(null)
  const zoom = Math.min(size.width / 19.2, size.height / 25.5)

  useLayoutEffect(() => {
    const next = resolvePose(command)
    transition.current = null
    const previous = pose.current
    if (!reducedMotion && 'animate' in command && command.animate) {
      const pathIsClear = Array.from({ length: 12 }, (_, i) => i / 11).every(t => canMoveTo(
        MathUtils.lerp(previous.position[0], next.position[0], t),
        MathUtils.lerp(previous.position[2], next.position[2], t),
      ))
      if (pathIsClear) transition.current = { from: previous, to: next, elapsed: 0 }
    }
    if (!transition.current) pose.current = next
    invalidate()
  }, [command, invalidate, pose, mode, reducedMotion])

  useEffect(() => {
    const resume = () => { if (!document.hidden) invalidate() }
    document.addEventListener('visibilitychange', resume)
    return () => document.removeEventListener('visibilitychange', resume)
  }, [invalidate])

  useFrame((state, delta) => {
    const { dx, dy, keys } = input.current
    const active = mode === 'free' && !document.hidden
    const motion = transition.current
    if (motion) {
      motion.elapsed += Math.min(delta, 1 / 20)
      const time = Math.min(motion.elapsed / .35, 1)
      const ease = time * time * (3 - 2 * time)
      const yawDelta = Math.atan2(Math.sin(motion.to.yaw - motion.from.yaw), Math.cos(motion.to.yaw - motion.from.yaw))
      pose.current = {
        position: [
          MathUtils.lerp(motion.from.position[0], motion.to.position[0], ease),
          MathUtils.lerp(motion.from.position[1], motion.to.position[1], ease),
          MathUtils.lerp(motion.from.position[2], motion.to.position[2], ease),
        ],
        yaw: motion.from.yaw + yawDelta * ease,
        pitch: MathUtils.lerp(motion.from.pitch, motion.to.pitch, ease),
      }
      if (time === 1) transition.current = null
      else if (!document.hidden) invalidate()
    }
    const activePose = pose.current

    if (active) {
      activePose.yaw = (activePose.yaw - dx * .003) % (Math.PI * 2)
      activePose.pitch = MathUtils.clamp(activePose.pitch - dy * .003, -1.23, 1.23)
      const taps = input.current.taps
      const pressing = (key: string) => keys.has(key) || taps.has(key)
      const forward = Number(pressing('forward')) - Number(pressing('backward'))
      const sideways = Number(pressing('right')) - Number(pressing('left'))
      const timeStep = Math.min(delta, 1 / 20)
      const stride = (taps.size ? .17 : 2.85 * timeStep) / (Math.hypot(forward, sideways) || 1)
      const [x, , z] = activePose.position
      const sin = Math.sin(activePose.yaw)
      const cos = Math.cos(activePose.yaw)
      const nextX = x + (sideways * cos - forward * sin) * stride
      const nextZ = z + (-sideways * sin - forward * cos) * stride
      if (canMoveTo(nextX, z)) activePose.position[0] = nextX
      if (canMoveTo(activePose.position[0], nextZ)) activePose.position[2] = nextZ
    }
    input.current.taps.clear()
    input.current.dx = 0
    input.current.dy = 0
    const view = perspective.current
    if (mode !== 'overview') {
      view.position.set(...activePose.position)
      view.rotation.set(activePose.pitch, activePose.yaw, 0, 'YXZ')
    }
    const [mapX, , mapZ] = mode === 'overview' ? [0, 0, 0] : activePose.position
    const heading = mode === 'overview' ? 0 : ((-MathUtils.radToDeg(activePose.yaw) % 360) + 360) % 360
    marker.current?.setAttribute('transform', `translate(${mapX},${mapZ}) rotate(${heading})`)
    if (marker.current) {
      marker.current.dataset.positionX = mapX.toFixed(3)
      marker.current.dataset.positionZ = mapZ.toFixed(3)
      marker.current.dataset.heading = heading.toFixed(1)
    }
    const area = mode === 'overview' ? { code: 'MAP', name: '전체 조감도' } : locationLabel(mapX, mapZ)
    const compass = compassNames[Math.round(heading / 45) % 8]
    const place = `${area.code} · ${area.name}`
    if (location.current && location.current.textContent !== place) location.current.textContent = place
    const mapLabel = mode === 'overview' ? '전체 조감도 · 북쪽 위' : `${area.name} · ${compass} 방향`
    if (caption.current && caption.current.textContent !== mapLabel) caption.current.textContent = mapLabel
    if (viewport.current) {
      const element = viewport.current
      const memory = state.gl.info.memory
      const drawCalls = state.gl.info.render.calls
      element.dataset.cameraX = mapX.toFixed(3)
      element.dataset.cameraZ = mapZ.toFixed(3)
      element.dataset.cameraHeading = heading.toFixed(1)
      element.dataset.frameCount = String(++frame.current)
      element.dataset.drawCalls = String(drawCalls)
      element.dataset.geometries = String(memory.geometries)
      element.dataset.textures = String(memory.textures)
      if (element.hasAttribute('data-measure') && delta > 0) {
        element.dispatchEvent(new CustomEvent('cloudlab:frame', {
          detail: { deltaMs: delta * 1000, time: performance.now(), drawCalls, ...memory },
        }))
      }
    }
    if (active && keys.size) invalidate()
  })

  return mode === 'overview'
    ? <OrthographicCamera makeDefault position={[0, 31, 0]} rotation={[-Math.PI / 2, 0, 0]}
        zoom={zoom} near={.1} far={70} />
    : null
}

export function useViewInput(viewport: RefObject<HTMLDivElement | null>, mode: ViewMode) {
  const input = useRef<Input>({ keys: new Set(), taps: new Set(), dx: 0, dy: 0 })
  const render = useRef<() => void>(() => {})
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)

  useEffect(() => {
    const reset = () => {
      input.current.keys.clear()
      input.current.taps.clear()
      input.current.dx = 0
      input.current.dy = 0
      drag.current = null
    }
    const lockedMove = (event: MouseEvent) => {
      if (!viewport.current || document.pointerLockElement !== viewport.current || mode !== 'free') return
      input.current.dx += event.movementX
      input.current.dy += event.movementY
      render.current()
    }
    const lockChanged = () => {
      if (document.pointerLockElement !== viewport.current) reset()
    }
    const element = viewport.current
    window.addEventListener('blur', reset)
    document.addEventListener('visibilitychange', reset)
    document.addEventListener('pointerlockchange', lockChanged)
    document.addEventListener('mousemove', lockedMove)
    return () => {
      reset()
      window.removeEventListener('blur', reset)
      document.removeEventListener('visibilitychange', reset)
      document.removeEventListener('pointerlockchange', lockChanged)
      document.removeEventListener('mousemove', lockedMove)
      if (element && document.pointerLockElement === element) document.exitPointerLock()
    }
  }, [mode, viewport])

  return { input, render, drag }
}
