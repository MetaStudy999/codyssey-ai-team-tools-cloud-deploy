export type ScenarioId = 'S01' | 'S02' | 'S03';
type Status = 'idle' | 'running' | 'paused' | 'complete' | 'error';
type PolicyPort = 443 | 80 | 22;

export interface SimulationState {
  id: ScenarioId;
  step: number;
  status: Status;
}

interface Scenario {
  id: ScenarioId;
  title: string;
  summary: string;
  steps: readonly { name: string; detail: string }[];
  outcome: string;
}

export const scenarios: Record<ScenarioId, Scenario> = {
  S01: {
    id: 'S01',
    title: '네트워크 데이터 이동',
    summary: '브라우저의 HTTP 요청이 OCI 인터넷 게이트웨이와 퍼블릭 서브넷, 방화벽을 거쳐 Nginx에 도달합니다. 포트 일치 여부를 바꿔 가상 오류를 확인하세요.',
    steps: [
      { name: '브라우저', detail: '사용자가 공개 IP 또는 도메인을 입력합니다.' },
      { name: 'DNS 조회', detail: '도메인을 사용하면 DNS에서 주소를 확인합니다. 공인 IP 직접 접속은 DNS 조회가 필요하지 않습니다.' },
      { name: 'HTTP 연결', detail: '브라우저가 공개 IP의 80번 포트로 HTTP 연결을 요청합니다.' },
      { name: 'OCI IGW · VCN', detail: '인터넷 게이트웨이와 퍼블릭 서브넷 경로를 통해 가상 서버로 전달합니다.' },
      { name: '방화벽 · PORT', detail: 'OCI 보안 목록과 Ubuntu 방화벽이 허용한 포트와 Nginx 수신 포트를 확인합니다.' },
      { name: 'OCI VM · Nginx', detail: '가상 서버의 Nginx가 정적 파일 또는 상태 응답을 준비합니다.' },
      { name: 'HTTP 응답', detail: '응답이 허용된 경로를 통해 브라우저로 돌아갑니다.' },
    ],
    outcome: '가상 응답이 브라우저에 도착했습니다.',
  },
  S02: {
    id: 'S02',
    title: '정보보호 및 접근 제어',
    summary: '교육용 HTTPS 전용 정책에 연결을 요청해 보세요. 이 모형의 결과는 실제 OCI 보안 목록·Ubuntu 방화벽 설정과 구별됩니다.',
    steps: [
      { name: '연결 요청', detail: '사용자가 교육용 정책에 적용할 프로토콜과 포트를 선택합니다.' },
      { name: '정책 평가', detail: '선택한 연결을 교육용 허용 규칙과 대조합니다.' },
      { name: '접근 결과', detail: '허용 또는 차단 이유를 표시합니다.' },
    ],
    outcome: '가상 허용. 교육용 정책이 HTTPS 443 연결을 허용합니다.',
  },
  S03: {
    id: 'S03',
    title: '컨테이너 배포',
    summary: 'Docker 이미지와 실행 컨테이너를 이용한 별도 배포 실습 모형입니다. 실제 OCI 기본 배포는 호스트 Nginx에 정적 파일을 전송합니다.',
    steps: [
      { name: 'GitHub 소스', detail: '배포에 사용할 커밋에서 소스, 잠금 파일, Dockerfile을 준비합니다.' },
      { name: 'Docker 이미지', detail: 'Docker가 소스를 빌드해 정적 파일과 Nginx 런타임을 하나의 이미지에 담습니다.' },
      { name: '컨테이너 실행', detail: '이미지로 컨테이너를 시작하고 수신 포트와 호스트 포트를 연결합니다.' },
      { name: 'Nginx 준비', detail: 'Nginx가 지정 포트에서 듣기 시작하고, 모의 /health 확인에 응답할 준비를 마칩니다.' },
      { name: 'OCI 공개 (모형)', detail: '준비 상태와 방화벽·포트 매핑이 맞으면 공개 IP로 컨테이너에 접속할 수 있습니다.' },
    ],
    outcome: '가상 배포가 완료되었습니다. 가상 공개 IP가 실행 중인 컨테이너에 연결되었습니다.',
  },
};

interface Exercise extends SimulationState {
  portMatch: boolean;
  policyPort: PolicyPort;
}

type Action =
  | { type: 'select'; id: ScenarioId }
  | { type: 'targetPort'; matches: boolean }
  | { type: 'policyPort'; port: PolicyPort }
  | { type: 'start' | 'pause' | 'resume' | 'next' | 'reset' };

export const policyChoices = [
  { name: 'HTTPS 443', port: 443 },
  { name: 'HTTP 80', port: 80 },
  { name: 'SSH 22', port: 22 },
] as const;

export const statusLabels: Record<Status, string> = {
  idle: '시작 전',
  running: '실행 중',
  paused: '일시정지',
  complete: '정상 완료',
  error: '모의 오류',
};

export function createSimulation(id: ScenarioId): Exercise {
  return { id, step: -1, status: 'idle', portMatch: true, policyPort: 443 };
}

function advance(state: Exercise): Exercise {
  if (state.status !== 'running' && state.status !== 'paused') return state;

  const last = scenarios[state.id].steps.length - 1;
  const step = Math.min(state.step + 1, last);
  const wrongTarget = state.id === 'S01' && step === 4 && !state.portMatch;
  const blockedAccess = state.id === 'S02' && step === last && state.policyPort !== 443;

  if (wrongTarget || blockedAccess) return { ...state, step, status: 'error' };
  if (step === last) return { ...state, step, status: 'complete' };
  return { ...state, step };
}

export function updateSimulation(state: Exercise, action: Action): Exercise {
  switch (action.type) {
    case 'select':
      return state.id === action.id ? state : createSimulation(action.id);
    case 'reset':
      return createSimulation(state.id);
    case 'targetPort':
      if (state.id !== 'S01' || state.status === 'running' || state.status === 'paused') return state;
      return {
        ...state,
        portMatch: action.matches,
        status: state.status === 'error' && action.matches ? 'paused' : state.status,
      };
    case 'policyPort':
      if (state.id !== 'S02' || state.status === 'running' || state.status === 'paused') return state;
      return { ...createSimulation(state.id), policyPort: action.port };
    case 'start':
      if (state.status === 'running' || state.status === 'paused') return state;
      return { ...state, step: 0, status: 'running' };
    case 'pause':
      return state.status === 'running' ? { ...state, status: 'paused' } : state;
    case 'resume':
      return state.status === 'paused' ? { ...state, status: 'running' } : state;
    case 'next':
      return advance(state);
  }
}

export function outcome(state: Exercise): string | undefined {
  if (state.status === 'complete') return scenarios[state.id].outcome;
  if (state.id === 'S01' && state.status === 'paused' && state.step === 4 && state.portMatch) {
    return '대상 포트가 일치합니다. 재개하면 요청을 Nginx로 전달합니다.';
  }
  if (state.status !== 'error') return undefined;
  if (state.id === 'S01') {
    return '가상 포트 오류. 방화벽에서 허용한 대상 포트와 Nginx의 수신 포트가 다릅니다. 포트 일치를 선택하고 재개하세요.';
  }
  const request = policyChoices.find(({ port }) => port === state.policyPort)?.name;
  return `가상 차단. 교육용 정책의 허용 규칙은 HTTPS 443입니다. ${request} 요청을 차단했습니다. 요청을 다시 선택하거나 초기화하세요.`;
}
