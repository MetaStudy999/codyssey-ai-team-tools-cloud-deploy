import { useLayoutEffect, useRef } from 'react'
import type { ThreeEvent } from '@react-three/fiber'
import { InstancedMesh, Object3D } from 'three'
import { type Position } from './layout'

export type Box = [x: number, y: number, z: number, width: number, height: number, depth: number]

export function Boxes({ boxes, color, metalness = .25, glow = false, onClick }: {
  boxes: Box[]
  color: string
  metalness?: number
  glow?: boolean
  onClick?: (event: ThreeEvent<MouseEvent>) => void
}) {
  const instances = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    if (!instances.current) return
    const dummy = new Object3D()
    boxes.forEach(([x, y, z, width, height, depth], index) => {
      dummy.position.set(x, y, z)
      dummy.scale.set(width, height, depth)
      dummy.updateMatrix()
      instances.current!.setMatrixAt(index, dummy.matrix)
    })
    instances.current.instanceMatrix.needsUpdate = true
    instances.current.computeBoundingSphere()
  }, [boxes])
  return (
    <instancedMesh ref={instances} args={[undefined, undefined, boxes.length]} onClick={onClick}>
      <boxGeometry />
      <meshStandardMaterial color={color} metalness={metalness} roughness={.54}
        emissive={glow ? color : '#000000'} emissiveIntensity={glow ? 1.55 : 0} />
    </instancedMesh>
  )
}

export function Block({ position, size, color, metalness = .25, glow = false }: {
  position: Position; size: Position; color: string; metalness?: number; glow?: boolean
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={metalness} roughness={.48}
        emissive={glow ? color : '#000000'} emissiveIntensity={glow ? .8 : 0} />
    </mesh>
  )
}
