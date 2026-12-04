import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { Icon } from './components/Icon'
import type { IconName } from './components/Icon'
import ZoneMap from './components/ZoneMap'
import Learning from './learning/Learning'
import LiveMonitor from './monitor/LiveMonitor'
import Simulations from './simulations/Simulations'
import type { ScenarioRequest } from './simulations/Simulations'

const navigation = [
  ['home', '홈'], ['cloud', '클라우드 기초'], ['network', '네트워크'], ['container', '컨테이너'],
  ['security', '정보보호'], ['deployment', '배포 실습'], ['demo', '실감형 체험관'], ['about', '프로젝트 소개'],
] as const
type Section = typeof navigation[number][0]

const cards: { id: Section; title: string; english: string; description: string; icon: IconName; color: string }[] = [
  { id: 'cloud', title: '클라우드 기초', english: 'Cloud Computing', description: 'IaaS·PaaS·SaaS를 비교하고 클라우드 서비스의 기본 구조를 이해합니다.', icon: 'cloud', color: 'violet' },
  { id: 'network', title: '네트워크', english: 'Networking', description: 'DNS부터 HTTPS와 프록시까지 웹 요청이 이동하는 경로를 따라갑니다.', icon: 'network', color: 'cyan' },
  { id: 'container', title: '컨테이너', english: 'Containers', description: 'Docker 이미지와 실행 중인 컨테이너, Nginx가 맡는 역할을 알아봅니다.', icon: 'layers', color: 'mint' },
  { id: 'security', title: '정보보호', english: 'Security', description: 'TLS, 접근 제어, 최소 권한이 서비스에 적용되는 방식을 배웁니다.', icon: 'shield', color: 'amber' },
  { id: 'deployment', title: '배포 실습', english: 'Deployment', description: 'GitHub의 소스가 Docker와 Railway를 거쳐 공개되는 과정을 익힙니다.', icon: 'deploy', color: 'blue' },
]

type SimulationSnapshot = {
  id: 'S01' | 'S02' | 'S03'
  step: number
  status: 'idle' | 'running' | 'paused' | 'complete' | 'error'
}

const loadExperience = () => lazy(() => import('./datacenter/Experience'))

class ExperienceBoundary extends Component<{ children: ReactNode; onFailure: (error: Error) => void }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error) {
    this.props.onFailure(error)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function sectionFromHash(): Section {
  const fragment = window.location.hash.slice(1)
  if (fragment === 'simulations') return 'demo'
  return navigation.find(([id]) => id === fragment)?.[0] ?? 'home'
}

function Brand() {
  return <><img src="/assets/cloud-lab.svg" width="39" height="39" alt="" /><strong>AI Cloud Lab <span>3D</span></strong></>
}

export default function App() {
  const [section, setSection] = useState(sectionFromHash)
  const [menuOpen, setMenuOpen] = useState(false)
  const [Experience, setExperience] = useState(loadExperience)
  const [active, setActive] = useState(false)
  const [problem, setProblem] = useState('')
  const [simulation, setSimulation] = useState<SimulationSnapshot>({ id: 'S01', step: 0, status: 'idle' })
  const [scenario, setScenario] = useState<ScenarioRequest>()
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const navMenu = useRef<HTMLElement>(null)
  const startButton = useRef<HTMLButtonElement>(null)
  const activeHeader = useRef<HTMLHeadingElement>(null)
  const fallbackAlert = useRef<HTMLParagraphElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const focusSection = useCallback((id: Section, moveFocus: boolean) => {
    const region = document.getElementById(id)
    if (!region) return
    region.scrollIntoView({ block: 'start' })
    if (!moveFocus) return
    const heading = region.querySelector<HTMLElement>('h1,h2') ?? region
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const handleHash = () => {
      const id = sectionFromHash()
      setSection(id)
      if (window.location.hash === `#${id}` || !window.location.hash) focusSection(id, false)
    }
    window.addEventListener('hashchange', handleHash)
    if (window.location.hash) handleHash()
    return () => window.removeEventListener('hashchange', handleHash)
  }, [focusSection])

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (menuOpen) navMenu.current?.querySelector<HTMLElement>('a')?.focus()
  }, [menuOpen])

  useEffect(() => {
    if (active) activeHeader.current?.focus({ preventScroll: true })
    if (problem) fallbackAlert.current?.focus({ preventScroll: true })
  }, [active, problem])

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: Section) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    if (window.location.hash !== `#${id}`) history.pushState(null, '', `#${id}`)
    setSection(id)
    setMenuOpen(false)
    focusSection(id, true)
  }

  function startExperience(source: HTMLElement) {
    opener.current = source
    if (window.location.hash !== '#demo') history.pushState(null, '', '#demo')
    setSection('demo')
    setMenuOpen(false)
    focusSection('demo', false)
    setProblem('')
    if (active) {
      activeHeader.current?.focus({ preventScroll: true })
      return
    }
    setExperience(loadExperience)
    setActive(true)
  }

  async function showSimulation(id: SimulationSnapshot['id']) {
    setScenario({ type: 'select', id })
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen()
      } catch {
        // The simulation can also be accessed after leaving fullscreen with Escape.
      }
    }
    const panel = document.getElementById('sim-heading')
    panel?.scrollIntoView({ block: 'start' })
    panel?.focus({ preventScroll: true })
  }

  function stopExperience() {
    setActive(false)
    setScenario({ type: 'pause' })
    requestAnimationFrame(() => {
      const previous = opener.current
      const target = previous?.isConnected ? previous : startButton.current
      target?.focus()
    })
  }

  const failExperience = useCallback((message: string) => {
    setActive(false)
    setScenario({ type: 'pause' })
    setProblem(message)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">본문 바로가기</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#home" onClick={(event) => navigate(event, 'home')} aria-label="AI Cloud Lab 3D 홈"><Brand /></a>
          <nav id="site-nav" ref={navMenu} className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="주 메뉴"
            onKeyDown={(event) => {
              if (event.key === 'Escape' && menuOpen) {
                setMenuOpen(false)
                document.getElementById('menu-toggle')?.focus()
              }
            }}>
            {navigation.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={id === section ? 'location' : undefined}
                onClick={(event) => navigate(event, id)}>{label}</a>
            ))}
          </nav>
          <button className="button header-cta" type="button" onClick={(event) => startExperience(event.currentTarget)}>
            체험 시작 <Icon name="external" size={15} />
          </button>
          <button id="menu-toggle" className="menu-toggle" type="button" aria-expanded={menuOpen}
            aria-controls="site-nav" aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
      </header>

      <main id="main-content" className="shell" tabIndex={-1}>
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-imagery" aria-hidden="true" />
          <div className="hero-body">
            <p className="eyebrow hero-kicker"><span /> 인공지능 실감형 클라우드 학습·체험관</p>
            <h1 id="hero-title">클라우드의 세계를<br /><span>직접 탐험하다.</span></h1>
            <p className="hero-intro">지식에서 경험으로, 경험에서 이해로</p>
            <p className="hero-description">클라우드, 네트워크, 컨테이너의 원리를 배우고<br className="desktop-only" /> 가상 데이터센터에서 직접 연결해 보세요.</p>
            <div className="hero-actions">
              <button className="button primary" type="button" onClick={(event) => startExperience(event.currentTarget)}>
                <Icon name="box" size={20} /> 3D 데이터센터 입장 <Icon name="arrow" size={18} />
              </button>
              <a className="button ghost" href="#cloud" onClick={(event) => navigate(event, 'cloud')}><Icon name="book" size={19} /> 학습 시작</a>
            </div>
            <p className="hero-tagline" lang="en">Learn · Build · Deploy · Experience</p>
          </div>
          <span className="hero-caption"><Icon name="box" size={15} /> 데이터센터 콘셉트 이미지</span>
        </section>

        <div className="lab-summary" aria-label="학습관 구성">
          <a href="#cloud" onClick={(event) => navigate(event, 'cloud')}><span className="icon-tile"><Icon name="book" /></span><span><strong>8개</strong><small>학습 영역</small></span><Icon name="external" size={16} /></a>
          <a href="#demo" onClick={(event) => navigate(event, 'demo')}><span className="icon-tile"><Icon name="box" /></span><span><strong>6개</strong><small>데이터센터 체험 구역</small></span><Icon name="external" size={16} /></a>
          <a href="#simulations"><span className="icon-tile"><Icon name="pulse" /></span><span><strong>3개</strong><small>인터랙티브 실습</small></span><Icon name="external" size={16} /></a>
        </div>

        <section className="learning-index" aria-labelledby="learning-index-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Learning modules</p>
              <h2 id="learning-index-title">기술 학습관</h2>
            </div>
            <p>개념을 익히고, 실제 웹 서비스가 동작하는 구조를 살펴보세요.</p>
          </div>
          <div className="module-grid">
            {cards.map(({ id, title, english, description, icon, color }) => (
              <a className="module-card" data-color={color} key={id} href={`#${id}`} onClick={(event) => navigate(event, id)}>
                <div className="module-icons"><span className="icon-tile"><Icon name={icon} /></span><Icon name="external" size={18} /></div>
                <p lang="en">{english}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            ))}
          </div>
        </section>

        <Learning />

        <section id="demo" className="demo-section" aria-labelledby="demo-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Virtual data center</p>
              <h2 id="demo-title">실감형 체험관</h2>
            </div>
            <p>교육용 가상 데이터센터에서 장비를 살펴보고 통신과 배포 흐름을 실험합니다.</p>
          </div>
          <div className={active ? 'demo-columns experience-active' : 'demo-columns'}>
            <div className="experience-shell">
              {active ? (
                <>
                  <div className="experience-bar">
                    <h3 ref={activeHeader} tabIndex={-1}>교육용 가상 데이터센터</h3>
                    <button className="button ghost" type="button" onClick={stopExperience}><Icon name="close" size={18} /> 3D 체험 종료</button>
                  </div>
                  <ExperienceBoundary onFailure={(error) => failExperience(error.name === 'WebGLInitializationError'
                    ? error.message
                    : '3D 모듈을 불러오거나 장면을 표시하는 중 문제가 발생했습니다.')}>
                    <Suspense fallback={<p className="scene-loading" role="status">3D 공간을 불러오는 중입니다…</p>}>
                      <Experience onExit={stopExperience} onError={failExperience} simulation={simulation} reducedMotion={reducedMotion}
                        onScenarioSelect={showSimulation} />
                    </Suspense>
                  </ExperienceBoundary>
                </>
              ) : (
                <>
                  {problem && <p className="experience-alert" role="alert" ref={fallbackAlert} tabIndex={-1}>{problem} 아래 2D 구역도와 실습을 이용할 수 있습니다.</p>}
                  <div className="experience-bar">
                    <h3><Icon name="box" size={22} /> 데이터센터 탐험</h3>
                    <button ref={startButton} className="button primary" type="button" onClick={(event) => startExperience(event.currentTarget)}>3D 체험 시작 <Icon name="arrow" size={18} /></button>
                  </div>
                  <ZoneMap />
                </>
              )}
            </div>
            <LiveMonitor />
          </div>
          <div id="simulations">
            <Simulations onChange={setSimulation} reducedMotion={reducedMotion} requestedAction={scenario} />
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="section-heading">
            <div><p className="eyebrow">Codyssey mission B3-1</p><h2 id="about-title">프로젝트 소개</h2></div>
            <p>직접 만든 웹사이트를 누구나 이용할 수 있게 배포하는 학습 미션입니다.</p>
          </div>
          <div className="about-grid">
            <article><span className="icon-tile"><Icon name="box" /></span><h3>AI Cloud Lab 3D V2.0</h3>
              <p>React·TypeScript 학습관과 Three.js 가상 데이터센터를 구현했습니다. Docker로 빌드한 정적 파일을 Nginx가 제공하도록 구성합니다.</p>
              <a href="https://github.com/MetaStudy999/codyssey-ai-team-tools-cloud-deploy" className="text-link">GitHub 저장소 <Icon name="external" size={15} /></a>
            </article>
            <article><span className="icon-tile"><Icon name="network" /></span><h3>AI 전문팀</h3>
              <p>총괄 M00과 A01~A12의 전문 역할이 설계, 구현, 운영 검증에 참여합니다.</p>
              <ol className="team-flow" aria-label="AI 전문팀 작업 흐름"><li>기획·설계</li><li>개발·배포</li><li>운영·평가</li></ol>
            </article>
            <article><span className="icon-tile"><Icon name="code" /></span><h3>개발 현황</h3>
              <p>로컬에서 2D 학습, 3D 탐험과 세 가지 교육용 모의실험을 실행할 수 있습니다. 공개 Railway 서비스 검증은 배포 단계에서 진행합니다.</p>
              <a href="#demo" onClick={(event) => navigate(event, 'demo')} className="text-link">실감형 체험관 <Icon name="arrow" size={16} /></a>
            </article>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="brand" href="#home" onClick={(event) => navigate(event, 'home')}><Brand /></a>
          <span>Codyssey B3-1 · AI Cloud Lab 3D V2.0</span>
          <a href="#about" onClick={(event) => navigate(event, 'about')}>프로젝트 소개 <Icon name="external" size={14} /></a>
        </div>
      </footer>
    </>
  )
}
