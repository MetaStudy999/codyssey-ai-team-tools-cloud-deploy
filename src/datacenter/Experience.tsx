import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { Canvas } from '@react-three/fiber'
import { WebGLRenderer } from 'three'
import { zones, serverParts, type PartId, type Zone } from './catalog'
import { CameraRig, entrance, motionKeys, useViewInput, type CameraCommand, type Pose, type ViewMode } from './controls/camera'
import { devicePosition } from './layout'
import { GraphicsLifecycle, Scene, type Quality, type SimulationCue } from './Scene'
import './experience.css'

type Props = {
  onExit: () => void
  onError: (message: string) => void
  onScenarioSelect?: (id: SimulationCue['id']) => void
  simulation: SimulationCue
  reducedMotion: boolean
}

const presets: Record<Quality, number> = { low: .85, standard: 1, high: 1.5 }
const motionPad = [
  { key: 'forward', label: '앞으로', arrow: '↑' },
  { key: 'left', label: '왼쪽으로', arrow: '←' },
  { key: 'backward', label: '뒤로', arrow: '↓' },
  { key: 'right', label: '오른쪽으로', arrow: '→' },
]
const relatedScenario = { Z02: 'S01', Z03: 'S02', Z04: 'S03' } as const
const tourStatus = { free: '자유 탐색', tour: '가이드 투어', overview: '전체 조감도', detail: '장비 상세' }

class WebGLInitializationError extends Error {
  name = 'WebGLInitializationError'
}

function startingQuality(): Quality {
  return window.matchMedia('(pointer: coarse), (max-width: 720px)').matches ? 'low' : 'standard'
}

export default function Experience({ onExit, onError, simulation, reducedMotion, onScenarioSelect }: Props) {
  const [quality, setQuality] = useState<Quality>(startingQuality)
  const [mode, setMode] = useState<ViewMode>('free')
  const [command, setCommand] = useState<CameraCommand>(entrance)
  const [zone, setZone] = useState<Zone | null>(null)
  const [device, setDevice] = useState('')
  const [exploded, setExploded] = useState(false)
  const [part, setPart] = useState<PartId>('cpu')
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(false)
  const [facilityFlow, setFacilityFlow] = useState(true)
  const manualQuality = useRef(false)
  const [controlNotice, setControlNotice] = useState('')
  const [fullScreen, setFullScreen] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const marker = useRef<SVGGElement>(null)
  const location = useRef<HTMLDivElement>(null)
  const mapCaption = useRef<HTMLElement>(null)
  const zoomButton = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)
  const beforeZoom = useRef<{ pose: Pose; mode: ViewMode } | null>(null)
  const pose = useRef<Pose>({ position: [...entrance.position], yaw: 0, pitch: 0 })
  const { input, render, drag } = useViewInput(viewport, mode)

  const graphicsReady = useCallback(() => setReady(true), [])
  const reduceQuality = useCallback(() => {
    if (manualQuality.current) return
    setQuality('low')
    setControlNotice('원활한 탐색을 위해 저품질로 전환했습니다. 그래픽 설정에서 변경할 수 있습니다.')
  }, [])
  useEffect(() => {
    if (!viewport.current || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(viewport.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = stage.current
    const status = () => setFullScreen(document.fullscreenElement === element)
    document.addEventListener('fullscreenchange', status)
    return () => {
      document.removeEventListener('fullscreenchange', status)
      if (element && document.fullscreenElement === element) void document.exitFullscreen().catch(() => {})
    }
  }, [])

  useEffect(() => {
    if (mode !== 'detail' && restoreFocus.current) {
      restoreFocus.current = false
      zoomButton.current?.focus({ preventScroll: true })
    }
  }, [mode])

  function snapshot(): Pose {
    return { ...pose.current, position: [...pose.current.position] }
  }

  function goTo(current: Zone, viewMode: ViewMode = 'free') {
    setMode(viewMode)
    setFacilityFlow(true)
    setZone(current)
    setDevice(current.deviceId)
    setExploded(false)
    setPart('cpu')
    const [x, , z] = devicePosition(current)
    setCommand({ position: [current.x, 1.6, current.z], lookAt: [x, 1.52, z] })
  }

  function selectDevice(current: Zone, id: string = current.deviceId) {
    if (mode === 'overview') return goTo(current)
    if (mode === 'detail' && device !== id) setMode('free')
    if (zone?.id !== current.id) setFacilityFlow(true)
    setZone(current)
    setDevice(id)
    setExploded(false)
  }

  function zoom() {
    if (!zone) return
    beforeZoom.current = { pose: snapshot(), mode }
    const [x, , z] = devicePosition(zone)
    const secondary = /^server-rack-([1-4])$/.exec(device)
    const offset = secondary ? Number(secondary[1]) - 1 : -1
    const rackXs = [-.9, -.9, 0, 0]
    const rackZs = [1.5, -1.5, 1.3, -1.3]
    const aimX = x + (rackXs[offset] ?? 0)
    const aimZ = z + (rackZs[offset] ?? 0)
    const near = aimX - Math.sign(aimX) * 1.69
    setMode('detail')
    setCommand({ position: [near, 1.78, aimZ + .13], lookAt: [aimX - Math.sign(aimX) * .43, 1.18, aimZ], animate: true })
  }

  function toggleExploded() {
    if (!zone || device !== 'server') return
    const [x, , z] = devicePosition(zone)
    const near = x - Math.sign(x) * (exploded ? 1.69 : 2.53)
    setCommand({
      position: [near, exploded ? 1.78 : 1.83, z + .08],
      lookAt: [x - Math.sign(x) * .54, exploded ? 1.18 : 1.62, z],
      animate: true,
    })
    setExploded(!exploded)
  }

  function restore() {
    restoreFocus.current = true
    setExploded(false)
    setMode(beforeZoom.current?.mode ?? 'free')
    setCommand(beforeZoom.current?.pose ?? entrance)
    beforeZoom.current = null
  }

  function reset() {
    setMode('free')
    setZone(null)
    setDevice('')
    setExploded(false)
    setCommand({ ...entrance })
  }

  async function toggleFullScreen() {
    const element = stage.current
    if (!element) return
    try {
      if (document.fullscreenElement === element) {
        await document.exitFullscreen()
      } else if (element.requestFullscreen) {
        await element.requestFullscreen()
      } else {
        setControlNotice('이 브라우저에서는 전체 화면을 사용할 수 없습니다.')
      }
    } catch {
      setControlNotice('전체 화면을 열지 못했습니다.')
    }
  }

  async function lockMouse() {
    if (!viewport.current) return
    const element = viewport.current
    element.focus({ preventScroll: true })
    if (!element.requestPointerLock) {
      setControlNotice('포인터 잠금이 지원되지 않습니다. 화면을 드래그해 둘러보세요.')
      return
    }
    try {
      await element.requestPointerLock()
    } catch {
      setControlNotice('포인터를 잠그지 못했습니다. 화면을 드래그해 둘러보세요.')
    }
  }

  function dragLook(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (!start || start.id !== event.pointerId || mode !== 'free') return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!event.currentTarget.hasPointerCapture(event.pointerId) && Math.hypot(dx, dy) < 4) return
    event.currentTarget.setPointerCapture(event.pointerId)
    input.current.dx += dx
    input.current.dy += dy
    start.x = event.clientX
    start.y = event.clientY
    render.current()
  }

  const zoneIndex = zone ? zones.indexOf(zone) : -1
  const activePart = serverParts.find(candidate => candidate.id === part)
  const displayDevice = /^server-rack-[1-4]$/.test(device) ? `보조 서버 랙 ${device.slice(-1)}` : zone?.device
  const scenario = zone && zone.id in relatedScenario ? relatedScenario[zone.id as keyof typeof relatedScenario] : undefined

  return (
    <section className="dc-shell" ref={stage} data-testid="datacenter" data-mode={mode}
      data-zone={zone?.id ?? ''} data-device={device} data-exploded={exploded}>
      <header className="dc-toolbar" aria-label="탐색 도구">
        <div className="dc-tool-buttons">
          <button type="button" onClick={() => goTo(zones[0], 'tour')} aria-pressed={mode === 'tour'}>가이드 시작</button>
          <button type="button" onClick={() => {
            setExploded(false)
            setMode('free')
            setCommand(snapshot())
            viewport.current?.focus({ preventScroll: true })
          }} aria-pressed={mode === 'free'}>자유 탐색</button>
          <button type="button" onClick={() => { setExploded(false); setMode('overview'); setCommand(snapshot()) }}
            aria-pressed={mode === 'overview'}>전체 조감도</button>
          <button type="button" onClick={reset}>시점 초기화</button>
        </div>
        <div className="dc-tool-buttons">
          <label className="dc-quality">그래픽
            <select aria-label="그래픽" value={quality} onChange={event => {
              manualQuality.current = true
              setControlNotice('')
              setQuality(event.target.value as Quality)
            }}>
              <option value="low">저품질</option>
              <option value="standard">표준</option>
              <option value="high">고품질</option>
            </select>
          </label>
          <button type="button" onClick={() => void toggleFullScreen()}>{fullScreen ? '전체 화면 종료' : '전체 화면'}</button>
        </div>
      </header>
      <div className="dc-panels">
        <nav aria-label="데이터센터 구역" className="dc-nav">
          <span className="dc-label">체험 구역</span>
          {zones.map(current => (
            <button type="button" key={current.id} data-zone={current.id}
              aria-pressed={zone?.id === current.id} onClick={() => goTo(current, mode === 'tour' ? 'tour' : 'free')}>
              <small>{current.id}</small><span>{current.name}</span>
            </button>
          ))}
        </nav>
        <div className="dc-view-frame">
          <div className="dc-viewport" ref={viewport} data-testid="viewport-3d" data-ready={ready} data-quality={quality}
            role="region" aria-label="3D 데이터센터 이동 화면" aria-describedby="dc-instructions" tabIndex={0}
            onKeyDown={event => {
              const key = motionKeys.get(event.key.toLowerCase())
              if (!key || mode !== 'free' || event.target !== viewport.current) return
              event.preventDefault()
              input.current.keys.add(key)
              if (!event.repeat) input.current.taps.add(key)
              render.current()
            }}
            onKeyUp={event => {
              const key = motionKeys.get(event.key.toLowerCase())
              if (key) input.current.keys.delete(key)
            }}
            onBlur={() => input.current.keys.clear()}
            onPointerDown={event => {
              if (mode !== 'free' || event.button !== 0 || document.pointerLockElement === viewport.current) return
              drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
              viewport.current?.focus({ preventScroll: true })
            }}
            onPointerMove={dragLook}
            onPointerUp={() => { drag.current = null }}
            onPointerCancel={() => { drag.current = null }}>
            <Canvas camera={{ fov: 56, near: .035, far: 65, position: entrance.position }} frameloop="demand"
              dpr={presets[quality]} gl={parameters => {
                const attributes: WebGLContextAttributes = {
                  alpha: false, antialias: quality !== 'low',
                  powerPreference: quality === 'low' ? 'low-power' : 'default',
                  depth: true, failIfMajorPerformanceCaveat: false,
                }
                let context: WebGL2RenderingContext | null
                try {
                  context = parameters.canvas instanceof HTMLCanvasElement ? parameters.canvas.getContext('webgl2', attributes) : null
                } catch {
                  context = null
                }
                if (!context) throw new WebGLInitializationError('WebGL 2 그래픽 컨텍스트를 만들 수 없습니다.')
                return new WebGLRenderer({ ...parameters, ...attributes, context })
              }}
              fallback={<span className="dc-render-note">WebGL 2를 사용할 수 없습니다.</span>}>
              <CameraRig mode={mode} command={command} reducedMotion={reducedMotion} input={input}
                pose={pose} marker={marker} viewport={viewport} location={location} caption={mapCaption} />
              <Scene mode={mode} zone={zone} deviceId={device} part={part} exploded={exploded} quality={quality}
                reducedMotion={reducedMotion} facilityFlow={facilityFlow} visible={visible} simulation={simulation} onPick={selectDevice} onPart={setPart} />
              <GraphicsLifecycle invalidateRef={render} onError={onError} onReady={graphicsReady}
                autoReduce={quality === 'standard' && !manualQuality.current ? reduceQuality : undefined} />
            </Canvas>
            {!ready && <p className="dc-render-note" role="status">3D 장면을 준비하고 있습니다…</p>}
            <div className="dc-viewport-label" aria-hidden="true"><i /> 교육용 가상 데이터센터</div>
            <div className="dc-viewport-location" aria-hidden="true" ref={location}>ENT · 입구</div>
          </div>
          {mode === 'free' && <div className="dc-pad" aria-label="이동 키">
            {motionPad.map(({ key, label, arrow }) =>
              <button type="button" key={key} data-move={key} aria-label={label}
                onPointerDown={event => {
                  event.currentTarget.setPointerCapture(event.pointerId)
                  input.current.keys.add(key)
                  input.current.taps.add(key)
                  render.current()
                }}
                onLostPointerCapture={() => input.current.keys.delete(key)}
                onPointerUp={() => input.current.keys.delete(key)}
                onPointerCancel={() => input.current.keys.delete(key)}
                onClick={event => {
                  if (event.detail !== 0) return
                  input.current.taps.add(key)
                  render.current()
                }}>{arrow}</button>,
            )}
          </div>}
        </div>
        <aside className="dc-detail" aria-label="시설 상세">
          <span className="dc-label">{zone?.english ?? 'DATA CENTER'}</span>
          <h3>{zone?.name ?? '중앙 통로'}</h3>
          <p>{zone?.description ?? '시설 구역을 선택하거나 중앙 통로를 따라 걸어 보세요.'}</p>
          {zone && <>
            <h4>{displayDevice}</h4>
            <p>{displayDevice?.startsWith('보조') ? '서버 섀시와 냉각을 위한 전면 통풍구, 상태 표시를 살펴보세요.' : zone.deviceDescription}</p>
            {mode === 'detail' ? (
              <div className="dc-tool-buttons">
                {device === 'server' && (
                  <button type="button" onClick={toggleExploded} aria-pressed={exploded}>
                    {exploded ? '조립 상태로' : '서버 분해'}
                  </button>
                )}
                <button type="button" onClick={restore}>이전 시점으로</button>
              </div>
            ) : (
              <button type="button" ref={zoomButton} onClick={zoom}>장비 확대</button>
            )}
            {exploded && (
              <div className="dc-parts">
                <div className="dc-tool-buttons">
                  {serverParts.map(item => <button type="button" key={item.id} aria-pressed={item.id === part}
                    onClick={() => setPart(item.id)}>{item.name}</button>)}
                </div>
                <p role="status">{activePart?.description}</p>
              </div>
            )}
            {scenario && onScenarioSelect && <button type="button" className="dc-scenario" onClick={() => onScenarioSelect(scenario)}>
              {scenario} 실습 열기
            </button>}
            {zone.id === 'Z05' && <p className="dc-legend"><i className="dc-cold" /> 냉기 공급 <i className="dc-hot" /> 온기 회수</p>}
            {zone.id === 'Z06' && <p className="dc-legend"><i className="dc-power" /> UPS → PDU → 서버</p>}
            {(zone.id === 'Z05' || zone.id === 'Z06') && !reducedMotion &&
              <button type="button" onClick={() => setFacilityFlow(!facilityFlow)}>
                {facilityFlow ? '흐름 정지' : '흐름 재생'}
              </button>}
          </>}
        </aside>
      </div>
      <div className="dc-footer">
        <figure className="dc-map">
          <svg viewBox="-10.1 -12.6 20.2 25.2" aria-label="위쪽이 북쪽인 데이터센터 미니맵">
            <rect x="-9" y="-12" width="18" height="24" rx=".58" fill="#0c131f" stroke="#8494aa" strokeWidth=".13" />
            {zones.map(current => (
              <g key={current.id} className="dc-map-zone" onClick={() => goTo(current, mode === 'tour' ? 'tour' : 'free')}>
                <rect x={current.x < 0 ? -8.7 : 1.7} y={current.z - 3.3} width="7" height="6.6" rx=".36"
                  fill={current.color} fillOpacity={zone?.id === current.id ? '.35' : '.12'} stroke={current.color}
                  strokeOpacity={zone?.id === current.id ? '1' : '.26'} strokeWidth=".13" />
                <text x={current.x < 0 ? -5.2 : 5.2} y={current.z + .42} fill="#ebf1ff" fontSize="1.22" textAnchor="middle">{current.id}</text>
              </g>
            ))}
            <path d="M0 9.3V-10.7" stroke="#6c829f" strokeWidth=".13" strokeDasharray=".4 .5" />
            <g ref={marker} data-testid="camera-marker" transform="translate(0,10)" pointerEvents="none">
              <circle r=".6" fill="#fff" stroke="#3a4b80" strokeWidth=".22" />
              <path d="M0-1.67L-.61-.55H.61Z" fill="#b4beff" />
            </g>
          </svg>
          <figcaption ref={mapCaption}>입구 · 북 방향</figcaption>
        </figure>
        <div className="dc-instructions">
          <strong>{tourStatus[mode]}</strong>
          <p id="dc-instructions">
            {mode === 'free' && '화면에 초점을 두고 WASD 또는 방향키로 이동합니다. 화면 드래그로 방향을 바꿀 수 있습니다.'}
            {mode === 'tour' && `가이드 ${zoneIndex + 1} / 6. 다음 구역을 선택해 이동합니다.`}
            {mode === 'overview' && '장면이나 목록에서 구역을 선택해 이동합니다.'}
            {mode === 'detail' && '장비와 부품은 장면 또는 상세 버튼에서 선택할 수 있습니다.'}
          </p>
          <p className="dc-control-notice" role="status">{controlNotice}</p>
          <div className="dc-tool-buttons">
            {mode === 'free' && <button type="button" onClick={() => void lockMouse()}>마우스로 둘러보기</button>}
            {mode === 'tour' && <>
              <button type="button" disabled={zoneIndex >= zones.length - 1}
                onClick={() => goTo(zones[zoneIndex + 1], 'tour')}>다음 구역</button>
              <button type="button" onClick={() => { setMode('free'); setCommand(snapshot()) }}>가이드 정지</button>
            </>}
            <button type="button" onClick={onExit}>2D 학습으로</button>
          </div>
        </div>
      </div>
    </section>
  )
}
