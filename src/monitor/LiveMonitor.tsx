import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'

type Reading = {
  http: number | null
  elapsed: number
  completedAt: Date
}

type MonitorState =
  | { status: 'idle' | 'loading' }
  | { status: 'healthy'; reading: Reading }
  | { status: 'error'; reading: Reading; error: 'http' | 'body' | 'network' | 'timeout' }

const statusText = { idle: '확인 전', loading: '확인 중', healthy: '정상', error: '오류' }
const errors = {
  http: '서버가 HTTP 200 이외의 코드로 응답했습니다.',
  body: '응답 본문이 헬스 체크 규약(OK)과 일치하지 않습니다.',
  network: '서버에 연결하지 못했거나 응답을 읽을 수 없습니다.',
  timeout: '10초 안에 응답 수신을 완료하지 못했습니다.',
}

export default function LiveMonitor() {
  const active = useRef<AbortController | null>(null)
  const [state, setState] = useState<MonitorState>({ status: 'idle' })
  const reading = 'reading' in state ? state.reading : null
  const protocol = window.location.protocol === 'https:' ? 'HTTPS' : 'HTTP'

  useEffect(() => () => {
    const request = active.current
    active.current = null
    request?.abort()
  }, [])

  async function checkService() {
    if (active.current) return

    const request = new AbortController()
    active.current = request
    setState({ status: 'loading' })
    const start = performance.now()
    const deadline = window.setTimeout(() => request.abort(), 10_000)
    let http: number | null = null
    const snapshot = (): Reading => ({
      http,
      elapsed: performance.now() - start,
      completedAt: new Date(),
    })

    try {
      const response = await fetch('/health', {
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
        redirect: 'error',
        signal: request.signal,
      })
      http = response.status
      const body = await response.text()
      if (active.current !== request) return

      const reading = snapshot()
      if (http !== 200) {
        setState({ status: 'error', reading, error: 'http' })
      } else if (body !== 'OK') {
        setState({ status: 'error', reading, error: 'body' })
      } else {
        setState({ status: 'healthy', reading })
      }
    } catch {
      if (active.current === request) {
        setState({ status: 'error', reading: snapshot(), error: request.signal.aborted ? 'timeout' : 'network' })
      }
    } finally {
      window.clearTimeout(deadline)
      if (active.current === request) active.current = null
    }
  }

  return (
    <aside className="monitor" aria-labelledby="monitor-title" data-testid="health-monitor"
      data-status={state.status} data-error={state.status === 'error' ? state.error : undefined}>
      <div className="monitor-heading">
        <span className="icon-tile monitor-icon"><Icon name="pulse" /></span>
        <div>
          <h3 id="monitor-title">Live Cloud Monitor</h3>
          <p>현재 접속한 웹 서비스</p>
        </div>
        <span className="monitor-state" role="status"><span />{statusText[state.status]}</span>
      </div>
      <dl className="monitor-data">
        <div><dt>HTTP 코드</dt><dd>{reading?.http ?? '—'}</dd></div>
        <div><dt>응답 본문</dt><dd>{state.status === 'healthy' ? 'OK' : '—'}</dd></div>
        <div><dt>요청 시간</dt><dd>{reading ? `${reading.elapsed.toFixed(1)} ms` : '—'}</dd></div>
        <div><dt>접속 프로토콜</dt><dd>{protocol}</dd></div>
        <div><dt>확인 시각</dt><dd>{reading?.completedAt.toLocaleTimeString('ko-KR') ?? '—'}</dd></div>
      </dl>
      {state.status === 'error' && <p className="monitor-error" role="alert">{errors[state.error]}</p>}
      <button className="button ghost monitor-button" type="button" onClick={checkService}
        disabled={state.status === 'loading'}>서비스 상태 확인 <Icon name="arrow" size={17} /></button>
      <p className="monitor-footnote">요청 시간에는 브라우저에서 응답 본문을 받기까지의 통신 시간이 포함됩니다.</p>
    </aside>
  )
}
