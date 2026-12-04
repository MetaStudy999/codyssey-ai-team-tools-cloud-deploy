import { useEffect, useRef, useMemo } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Detailed } from '@react-three/drei/core/Detailed.js'
import { CanvasTexture, Color, Group, MathUtils, SRGBColorSpace, Vector3 } from 'three'
import { serverParts, type PartId, type Zone } from './catalog'
import { type Position } from './layout'
import { Block, Boxes, type Box } from './models'

const rackCase: Box[] = [
  [-.28, 1.05, 0, .04, 2.1, 1], [.28, 1.05, 0, .04, 2.1, 1],
  [0, 2.07, 0, .58, .06, 1], [0, .045, 0, .58, .09, 1],
  [0, 1.05, -.47, .55, 2, .06],
]
const slotCenters = Array.from({ length: 16 }, (_, i) => .22 + i * .11)
const rackSlots: Box[] = slotCenters.map(y => [0, y, .35, .5, .084, .28])
const rackVents: Box[] = slotCenters.flatMap(y =>
  Array.from({ length: 12 }, (_, i): Box => [-.2 + i * .027, y, .495, .013, .043, .005]),
)
const rackRails: Box[] = slotCenters.flatMap(y => [[-.235, y, .5, .034, .058, .025], [.235, y, .5, .028, .058, .025]])
const rackLeds: Box[] = slotCenters.flatMap((y, i) => i % 3 ? [[.157, y, .5, .014, .012, .012]] : [])

export function Rack({ detail, doorOpen, onPick, reducedMotion, accent = '#64ded0' }: {
  detail?: boolean; doorOpen?: boolean; reducedMotion: boolean
  onPick?: (event: ThreeEvent<MouseEvent>) => void; accent?: string
}) {
  const door = useRef<Group>(null)
  const invalidate = useThree(state => state.invalidate)
  useFrame((_, delta) => {
    if (!door.current) return
    const target = doorOpen ? -1.5 : 0
    if (Math.abs(target - door.current.rotation.y) < .005) return
    door.current.rotation.y = reducedMotion ? target : MathUtils.damp(door.current.rotation.y, target, 8, delta)
    invalidate()
  })
  return (
    <group onClick={onPick}>
      <Boxes boxes={rackCase} color="#36414c" />
      <Boxes boxes={rackSlots} color="#222e39" />
      <Boxes boxes={rackLeds} color={accent} glow />
      {detail && (
        <>
          <Detailed distances={[0, 11]}>
            <group>
              <Boxes boxes={rackVents} color="#10161f" metalness={.08} />
              <Boxes boxes={rackRails} color="#52616c" />
            </group>
            <group />
          </Detailed>
          <group ref={door} position={[-.29, 0, .53]}>
            <Block position={[.285, .15, 0]} size={[.55, .04, .035]} color="#758292" />
            <Block position={[.285, 1.99, 0]} size={[.55, .04, .035]} color="#758292" />
            <Block position={[.025, 1.07, 0]} size={[.035, 1.86, .035]} color="#5d707d" />
            <Block position={[.545, 1.07, 0]} size={[.035, 1.86, .035]} color="#5d707d" />
            <Block position={[.49, 1, .045]} size={[.045, .19, .045]} color="#a3b2bd" />
          </group>
        </>
      )}
    </group>
  )
}

const chipLayout: Record<PartId, { at: Position; out: Position; size: Position; color: string }> = {
  cpu: { at: [-.135, .08, -.04], out: [-.68, .51, .2], size: [.11, .045, .11], color: '#a7b9dc' },
  gpu: { at: [.12, .11, -.07], out: [.57, .66, .04], size: [.18, .075, .22], color: '#535f72' },
  ram: { at: [-.05, .105, -.14], out: [-.35, .87, -.04], size: [.047, .036, .18], color: '#62c3a6' },
  ssd: { at: [-.12, .068, .21], out: [-.62, .31, .52], size: [.11, .025, .15], color: '#837ca3' },
  psu: { at: [-.141, .075, -.22], out: [.5, .37, -.28], size: [.13, .065, .14], color: '#7c8d9b' },
  nic: { at: [.14, .072, .23], out: [.24, .9, .39], size: [.13, .036, .11], color: '#6089c4' },
}

function PartLabel({ part }: { part: PartId }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 52
    const context = canvas.getContext('2d')
    if (!context) return null
    context.fillStyle = '#111a2b'
    context.fillRect(0, 0, 128, 52)
    context.strokeStyle = '#8e9fcd'
    context.strokeRect(1, 1, 126, 50)
    context.fillStyle = '#eaf1ff'
    context.font = '700 30px system-ui'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(part.toUpperCase(), 64, 27)
    const label = new CanvasTexture(canvas)
    label.colorSpace = SRGBColorSpace
    return label
  }, [part])
  useEffect(() => () => texture?.dispose(), [texture])
  return texture && <sprite position={[0, .1, 0]} scale={[.19, .076, 1]}>
    <spriteMaterial map={texture} toneMapped={false} />
  </sprite>
}

function MicroFan({ position, size }: { position: Position; size: number }) {
  return <group position={position} rotation={[-Math.PI / 2, 0, 0]}>
    <mesh>
      <torusGeometry args={[size * .78, size * .14, 5, 15]} />
      <meshStandardMaterial color="#8390a0" roughness={.6} />
    </mesh>
    {Array.from({ length: 5 }, (_, i) => <group key={i} rotation={[0, 0, i * Math.PI * .4]}>
      <Block position={[size * .36, 0, 0]} size={[size * .72, size * .22, .004]} color="#a2adba" />
    </group>)}
  </group>
}

function ComponentPart({ id, exploded, reducedMotion, selected, onSelect }: {
  id: PartId; exploded: boolean; reducedMotion: boolean; selected: boolean; onSelect: () => void
}) {
  const ref = useRef<Group>(null)
  const config = chipLayout[id]
  const target = new Vector3(...(exploded ? config.out : config.at))
  const invalidate = useThree(state => state.invalidate)
  useFrame((_, delta) => {
    const part = ref.current
    if (!part || part.position.distanceToSquared(target) < .00001) return
    part.position.lerp(target, reducedMotion ? 1 : 1 - Math.exp(-8 * delta))
    invalidate()
  })
  const scaled = config.size.map(value => value * (exploded ? 1.4 : 1)) as Position
  const fins: Box[] = Array.from({ length: 5 }, (_, i) => [
    -.38 * scaled[0] + i * .19 * scaled[0],
    scaled[1] * .58,
    0,
    scaled[0] * .09,
    .008,
    scaled[2] * .79,
  ])
  return (
    <group ref={ref} position={config.at} onClick={event => { event.stopPropagation(); onSelect() }}>
      <Block position={[0, 0, 0]} size={scaled} color={selected ? '#c2cbff' : config.color} glow={selected} />
      {(id === 'cpu' || id === 'psu' || id === 'ram') &&
        <Boxes boxes={fins} color={selected ? '#6868b7' : '#b5c1cd'} />}
      {id === 'gpu' && <>
        <MicroFan position={[0, scaled[1] * .54, scaled[2] * .24]} size={scaled[0] * .3} />
        <MicroFan position={[0, scaled[1] * .54, -scaled[2] * .24]} size={scaled[0] * .3} />
      </>}
      {id === 'ssd' && <Block position={[0, scaled[1] * .53, 0]} size={[scaled[0] * .72, .004, scaled[2] * .57]} color="#ccd3df" />}
      {id === 'nic' && <Boxes boxes={[-.24, .24].map(offset =>
        [scaled[0] * offset, scaled[1] * .24, scaled[2] * .49, scaled[0] * .28, scaled[1], .022])} color="#112335" />}
      {exploded && <PartLabel part={id} />}
    </group>
  )
}

export function ServerModel({ exploded, reducedMotion, part, onPart }: {
  exploded: boolean; reducedMotion: boolean; part: PartId; onPart: (part: PartId) => void
}) {
  return (
    <group position={[0, 1.14, .56]}>
      <Block position={[0, .009, 0]} size={[.48, .018, .65]} color="#858e99" />
      <Block position={[0, .044, .32]} size={[.48, .09, .022]} color="#7b899b" />
      <Block position={[0, .028, -.02]} size={[.41, .023, .55]} color="#1d564a" metalness={.04} />
      <Block position={[-.225, .046, 0]} size={[.023, .067, .62]} color="#485766" />
      <Block position={[.225, .046, 0]} size={[.023, .067, .62]} color="#485766" />
      <Block position={[-.198, .05, .349]} size={[.045, .055, .04]} color="#bcc5ce" />
      <Block position={[.198, .05, .349]} size={[.045, .055, .04]} color="#bcc5ce" />
      <Block position={[.13, .066, .333]} size={[.038, .016, .008]} color="#72fed4" glow />
      {serverParts.map(({ id }) =>
        <ComponentPart key={id} id={id} exploded={exploded} reducedMotion={reducedMotion}
          selected={exploded && part === id} onSelect={() => onPart(id)} />,
      )}
    </group>
  )
}

const portRows: Box[] = [1.35, 1.5, 1.68].flatMap(y =>
  Array.from({ length: 10 }, (_, i): Box => [i * .047 - .209, y, .515, .026, .029, .03]),
)
const cordColors = ['#64e9df', '#76aef3', '#e5bf63', '#b1a5ed']

function PatchCord({ index }: { index: number }) {
  const x = -.2 + index * .047
  const curve = [
    new Vector3(x, 1.68, .53),
    new Vector3(x, 1.65, .61),
    new Vector3(x * .8 + .025, 1.52, .62),
    new Vector3(x * .8 + .025, 1.36, .53),
  ]
  return <group>{curve.slice(1).map((point, i) => {
    const start = curve[i]
    const axis = point.clone().sub(start)
    const center = start.clone().lerp(point, .5)
    const angle = Math.atan2(axis.z, axis.y)
    const tilt = Math.atan2(-axis.x, Math.hypot(axis.y, axis.z))
    return <mesh key={i} position={center} rotation={[angle, 0, tilt]}>
      <cylinderGeometry args={[.009, .009, axis.length(), 6]} />
      <meshStandardMaterial color={cordColors[index % cordColors.length]} roughness={.75} />
    </mesh>
  })}</group>
}

export function NetworkRack({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      <Rack reducedMotion={reducedMotion} accent="#66bfed" />
      <Block position={[0, 1.51, .49]} size={[.51, .43, .055]} color="#4b5868" />
      <Boxes boxes={portRows} color="#161d25" metalness={.1} />
      {Array.from({ length: 8 }, (_, i) => <PatchCord index={i} key={i} />)}
      <Block position={[0, 1.82, .51]} size={[.42, .06, .015]} color="#77d7ef" />
    </>
  )
}

export function SecurityTerminal({ status }: { status: string }) {
  const indicator = status === 'error' ? '#f3787e' : status === 'complete' ? '#64ebaa' : '#e6b46d'
  return (
    <>
      <Block position={[0, .07, 0]} size={[.48, .14, .56]} color="#535b65" />
      <Block position={[0, .72, 0]} size={[.23, 1.32, .27]} color="#56646e" />
      <Block position={[0, 1.42, .02]} size={[.66, .48, .25]} color="#363f4d" />
      <Block position={[0, 1.45, .151]} size={[.56, .34, .02]} color="#162635" />
      <Block position={[0, 1.48, .166]} size={[.33, .031, .009]} color={indicator} glow />
      <Block position={[0, 1.406, .166]} size={[.23, .012, .008]} color="#7c9bab" />
      <Block position={[0, 1.13, .05]} size={[.27, .092, .21]} color="#687887" />
      <Block position={[0, 1.12, .166]} size={[.18, .024, .014]} color={indicator} glow />
      <Block position={[-.59, .51, .09]} size={[.23, 1.02, .32]} color="#3d4c57" />
      <Block position={[-.59, 1.03, .09]} size={[.24, .028, .34]} color={indicator} glow />
    </>
  )
}

export function StackRack({ step, reducedMotion }: { step: number; reducedMotion: boolean }) {
  return (
    <>
      <group position={[0, 0, -.06]}>
        <Block position={[0, .26, 0]} size={[.59, .5, .86]} color="#465567" />
        <Block position={[0, .15, .445]} size={[.5, .097, .049]} color="#7c90a5" />
        <Block position={[-.19, .17, .475]} size={[.06, .015, .01]} color="#71e0bf" glow />
      </group>
      {[0, 1, 2, 3, 4].map(index => {
        const y = .72 + index * .28
        const color = index === step ? '#bbacff' : '#7883b7'
        return <group key={index}>
          <Block position={[0, y, 0]} size={[.82 - index * .062, .068, .6]} color={new Color(color).lerp(new Color('#223145'), .35).getStyle()} />
          <Block position={[0, y + .003, .31]} size={[.76 - index * .062, .025, .015]} color={color} glow={index === step} />
          <Block position={[0, y + .12, 0]} size={[.025, .18, .025]} color={index === step ? '#c1b8ff' : '#637090'} glow={index === step && !reducedMotion} />
        </group>
      })}
    </>
  )
}

export function CoolingUnit({ animate }: { animate: boolean }) {
  const blades = useRef<Group>(null)
  const invalidate = useThree(state => state.invalidate)
  useFrame((_, delta) => {
    if (!animate || document.hidden || !blades.current) return
    blades.current.rotation.z -= delta * 4
    invalidate()
  })
  return (
    <>
      <Block position={[0, .87, 0]} size={[1.58, 1.74, .71]} color="#70828c" />
      <Block position={[0, 1.12, .37]} size={[1.45, 1.07, .055]} color="#243342" />
      <mesh position={[0, 1.13, .411]}>
        <torusGeometry args={[.465, .043, 8, 32]} />
        <meshStandardMaterial color="#6c8190" metalness={.3} roughness={.57} />
      </mesh>
      <group position={[0, 1.13, .421]} ref={blades}>
        {Array.from({ length: 7 }, (_, i) => <group key={i} rotation={[0, 0, i * 2 * Math.PI / 7]}>
          <Block position={[.23, 0, 0]} size={[.35, .092, .023]} color="#7b94a7" />
        </group>)}
        <mesh><cylinderGeometry args={[.108, .108, .12, 20]} /><meshStandardMaterial color="#b4c4cc" /></mesh>
      </group>
      <Boxes boxes={Array.from({ length: 14 }, (_, i) => [-.57 + i * .088, .37, .37, .03, .22, .031])} color="#1a2734" />
      <Block position={[.57, 1.61, .38]} size={[.1, .022, .024]} color="#72d5ed" glow />
    </>
  )
}

export function PowerRack() {
  return (
    <>
      <Block position={[-.28, .63, 0]} size={[.64, 1.26, .67]} color="#626c79" />
      <Block position={[-.28, .63, .355]} size={[.57, 1.16, .058]} color="#2a3845" />
      <Block position={[-.28, 1.055, .389]} size={[.41, .124, .02]} color="#151f2a" />
      <Block position={[-.28, 1.057, .405]} size={[.32, .041, .012]} color="#78d493" glow />
      <Boxes boxes={Array.from({ length: 8 }, (_, i) => [-.28, .25 + i * .072, .394, .42, .018, .027])} color="#586b78" />
      <Block position={[.27, .83, 0]} size={[.22, 1.66, .32]} color="#536070" />
      <Boxes boxes={Array.from({ length: 7 }, (_, i) => [.27, .3 + i * .17, .175, .115, .072, .04])} color="#18222b" />
      <Block position={[.27, 1.5, .178]} size={[.1, .019, .01]} color="#f6c571" glow />
    </>
  )
}

export function Device({ zone, selected, facilityFlow, exhibit, exploded, part, reducedMotion, step, status, onPick, onPart }: {
  zone: Zone; selected: boolean; facilityFlow: boolean; exhibit: boolean; exploded: boolean; part: PartId; reducedMotion: boolean
  step: number; status: string; onPick: (event: ThreeEvent<MouseEvent>) => void; onPart: (part: PartId) => void
}) {
  return (
    <group onClick={onPick}>
      {selected && <Block position={[0, .014, .26]} size={[zone.id === 'Z05' ? 1.63 : 1.18, .022, 1.32]} color={zone.color} glow />}
      {zone.id === 'Z01' && <>
        <Rack detail doorOpen={exhibit} reducedMotion={reducedMotion} />
        {exhibit && <ServerModel exploded={exploded} reducedMotion={reducedMotion} part={part} onPart={onPart} />}
      </>}
      {zone.id === 'Z02' && <NetworkRack reducedMotion={reducedMotion} />}
      {zone.id === 'Z03' && <SecurityTerminal status={status} />}
      {zone.id === 'Z04' && <StackRack step={step} reducedMotion={reducedMotion} />}
      {zone.id === 'Z05' && <CoolingUnit animate={selected && facilityFlow && !reducedMotion} />}
      {zone.id === 'Z06' && <PowerRack />}
    </group>
  )
}
