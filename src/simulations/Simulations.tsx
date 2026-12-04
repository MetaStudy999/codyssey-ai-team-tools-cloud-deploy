import { useEffect, useReducer, useRef } from 'react';
import {
  createSimulation,
  outcome,
  policyChoices,
  scenarios,
  statusLabels,
  updateSimulation,
  type ScenarioId,
  type SimulationState,
} from './scenarios';
import './simulations.css';

export type ScenarioRequest = { type: 'select'; id: ScenarioId } | { type: 'pause' };

interface Props {
  onChange: (state: SimulationState) => void;
  reducedMotion: boolean;
  requestedAction?: ScenarioRequest;
}

const primaryActions = {
  idle: { type: 'start', label: '시작' },
  running: { type: 'pause', label: '일시정지' },
  paused: { type: 'resume', label: '재개' },
  complete: { type: 'start', label: '다시 시작' },
  error: { type: 'start', label: '다시 시작' },
} as const;

export default function Simulations({ onChange, reducedMotion, requestedAction }: Props) {
  const [state, dispatch] = useReducer(updateSimulation, 'S01', createSimulation);
  const { id, step, status, portMatch, policyPort } = state;
  const lastNotice = useRef<SimulationState | null>(null);
  const scenario = scenarios[id];
  const active = status === 'running' || status === 'paused';
  const primary = primaryActions[status];
  const result = outcome(state);

  useEffect(() => {
    if (requestedAction) dispatch(requestedAction);
  }, [requestedAction]);

  useEffect(() => {
    const last = lastNotice.current;
    if (last?.id === id && last.step === step && last.status === status) return;
    const snapshot = { id, step, status };
    lastNotice.current = snapshot;
    onChange(snapshot);
  }, [id, step, status, onChange]);

  useEffect(() => {
    if (status !== 'running') return;
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      if (!document.hidden) {
        timer = window.setTimeout(() => dispatch({ type: 'next' }), 1350);
      }
    };
    schedule();
    document.addEventListener('visibilitychange', schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [id, step, status]);

  return (
    <section
      className="sim-lab"
      aria-labelledby="sim-heading"
      data-testid="simulations"
      data-status={status}
      data-step={step}
      data-motion={reducedMotion ? 'reduced' : 'full'}
    >
      <div className="sim-header">
        <h3 id="sim-heading" tabIndex={-1}>모의실습</h3>
        <p>브라우저 안에서 동작하는 교육용 실습입니다.</p>
      </div>
      <div className="sim-tabs" role="group" aria-label="시나리오 선택">
        {Object.values(scenarios).map((entry) => (
          <button
            type="button"
            key={entry.id}
            aria-pressed={id === entry.id}
            onClick={() => dispatch({ type: 'select', id: entry.id })}
          >
            <span>{entry.id}</span> {entry.title}
          </button>
        ))}
      </div>

      <div className="sim-exercise">
        <header className="sim-exercise-intro">
          <h4>{scenario.title}</h4>
          <p>{scenario.summary}</p>
        </header>
        {id === 'S01' && (
          <fieldset className="sim-options">
            <legend>대상 포트 설정</legend>
            <label>
              <input type="radio" name="target-port" checked={portMatch} disabled={active} onChange={() => dispatch({ type: 'targetPort', matches: true })} />
              포트 일치
            </label>
            <label>
              <input type="radio" name="target-port" checked={!portMatch} disabled={active} onChange={() => dispatch({ type: 'targetPort', matches: false })} />
              포트 불일치
            </label>
          </fieldset>
        )}
        {id === 'S02' && (
          <fieldset className="sim-options">
            <legend>요청할 연결</legend>
            {policyChoices.map(({ name, port }) => (
              <label key={port}>
                <input type="radio" name="policy-port" checked={policyPort === port} disabled={active} onChange={() => dispatch({ type: 'policyPort', port })} />
                {name}
              </label>
            ))}
          </fieldset>
        )}
        {id === 'S01' && (
          <div className="sim-route-labels" aria-label="네트워크 경로 범례">
            <span>이름 해석 ↔ DNS</span>
            <span>요청 → 웹 서버</span>
            <span>응답 ← 웹 서버</span>
          </div>
        )}
        <ol className="sim-flow" data-scenario={id} aria-label="진행 단계">
          {scenario.steps.map(({ name }, index) => (
            <li
              key={name}
              aria-current={index === step ? 'step' : undefined}
              className={index === step ? 'sim-step current' : index < step ? 'sim-step visited' : 'sim-step'}
            >
              <span className="sim-step-number" aria-hidden="true">{index + 1}</span>
              <span>{name}</span>
            </li>
          ))}
        </ol>
        <div className="sim-result" role="status" aria-live="polite" aria-atomic="true">
          <span className="sim-status" data-state={status}>{statusLabels[status]}</span>
          <p>{result ?? scenario.steps[step]?.detail ?? '시작하면 각 단계의 역할을 확인할 수 있습니다.'}</p>
        </div>
        <div className="sim-actions">
          <button className="sim-primary" type="button" onClick={() => dispatch({ type: primary.type })}>{primary.label}</button>
          <button type="button" disabled={!active} onClick={() => dispatch({ type: 'next' })}>다음</button>
          <button type="button" onClick={() => dispatch({ type: 'reset' })}>초기화</button>
        </div>
      </div>
    </section>
  );
}
