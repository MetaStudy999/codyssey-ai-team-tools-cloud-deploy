export const zones = [
  {
    id: 'Z01', name: '서버실', english: 'SERVER ROOM',
    x: -3, z: -8.5, color: '#9baeff', deviceId: 'server', device: '대표 랙 서버',
    description: '랙은 서버와 케이블을 표준 규격으로 정리합니다. 서버 모델을 열어 연산·저장·전력·통신 부품을 확인해 보세요.',
    deviceDescription: '서버의 전면에서는 전원과 상태를 확인하고, 후면에서는 네트워크와 전원을 연결합니다. 대표 모델 안에는 CPU·GPU·RAM·SSD·PSU·NIC가 있습니다.',
    question: '전원이 꺼진 뒤에도 운영체제를 보관하는 부품은 무엇인가요?',
    answer: 'SSD입니다. RAM은 처리 중인 데이터를 잠시 저장합니다.',
  },
  {
    id: 'Z02', name: '네트워크실', english: 'NETWORK ROOM',
    x: 3, z: -8.5, color: '#62dae9', deviceId: 'switch', device: '라우터·스위치 랙',
    description: '패치 패널이 케이블을 정리하고, 스위치가 내부 장비를 연결하며, 라우터가 다른 네트워크로 트래픽을 전달합니다.',
    deviceDescription: 'DNS는 이름을 주소로 바꿉니다. OCI의 공개 IP 요청은 인터넷 게이트웨이·서브넷 경로·방화벽을 거쳐 Nginx 수신 포트에 도달합니다.',
    question: '방화벽에서 허용한 포트와 Nginx가 수신하는 포트가 다르면 어떻게 될까요?',
    answer: '방화벽에서 허용한 포트와 Nginx의 수신 포트가 다르면 연결이 실패할 수 있습니다.',
  },
  {
    id: 'Z03', name: '정보보호', english: 'ACCESS CONTROL',
    x: -3, z: -1.5, color: '#ffbc76', deviceId: 'access', device: '출입 및 접근 제어 패널',
    description: '출입 통제는 설비에 접근하는 사람을 제한합니다. 논리적 정책은 네트워크에서 허용할 연결을 평가합니다.',
    deviceDescription: '교육용 정책에서 HTTPS 443은 허용하며 HTTP 80과 SSH 22는 차단합니다. 이 표시는 실습 규칙의 결과입니다.',
    question: '출입증으로 서버실에 들어갈 수 있으면 서버 연결도 허용되나요?',
    answer: '서버 연결에는 별도의 네트워크 접근 정책과 권한이 적용됩니다.',
  },
  {
    id: 'Z04', name: '컨테이너', english: 'CONTAINER LAB',
    x: 3, z: -1.5, color: '#b3a0ff', deviceId: 'stack', device: '컨테이너 소프트웨어 계층',
    description: '랙 위에 소프트웨어 계층을 펼쳐 GitHub 소스, Docker 이미지, 컨테이너, Nginx와 공개 서비스의 관계를 확인합니다.',
    deviceDescription: 'Docker 이미지는 실행에 필요한 파일과 설정을 묶은 패키지입니다. 컨테이너는 그 이미지에서 실행된 프로세스 환경이며 안에서 Nginx가 응답합니다.',
    question: '이미지를 빌드하면 웹 서버가 바로 실행되나요?',
    answer: '빌드한 이미지로 컨테이너를 시작해야 Nginx가 수신 포트에서 요청을 처리합니다.',
  },
  {
    id: 'Z05', name: '냉각 설비', english: 'COOLING SYSTEM',
    x: -3, z: 5.5, color: '#64badf', deviceId: 'air', device: '냉각기와 송풍구',
    description: '차가운 공기는 서버 흡입구로 공급되고, 부품을 지나 데워진 공기는 반대편으로 배출됩니다.',
    deviceDescription: '파란 경로는 냉기 공급, 주황 경로는 온기 회수를 나타냅니다. 흐름은 열을 배출하는 원리를 단순화한 모형입니다.',
    question: '냉기 공급 경로와 온기 회수 경로를 분리하는 이유는 무엇인가요?',
    answer: '데워진 공기가 다시 서버 흡입구로 들어가는 것을 줄여 효율적으로 열을 배출할 수 있습니다.',
  },
  {
    id: 'Z06', name: '전력 설비', english: 'POWER SYSTEM',
    x: 3, z: 5.5, color: '#efca73', deviceId: 'power', device: 'UPS와 PDU',
    description: 'UPS는 정전 때 배터리로 잠시 전력을 공급합니다. PDU는 랙 장비의 전원 입력으로 전력을 분배합니다.',
    deviceDescription: '교육용 전력 경로는 외부 전원 → UPS → PDU → 서버입니다. UPS는 전원을 유지하고 PDU는 연결된 장비에 전력을 전달합니다.',
    question: '정전 직후 서버를 잠시 켜 두는 장비는 무엇인가요?',
    answer: 'UPS입니다. PDU는 UPS에서 받은 전력을 서버에 분배합니다.',
  },
] as const

export type Zone = (typeof zones)[number]
export type ZoneId = Zone['id']

export const serverParts = [
  { id: 'cpu', name: 'CPU', description: '중앙 처리 장치가 운영체제와 프로그램의 명령을 실행합니다.' },
  { id: 'gpu', name: 'GPU', description: '그래픽 처리 장치가 AI 연산처럼 동시에 처리할 수 있는 계산을 수행합니다.' },
  { id: 'ram', name: 'RAM', description: '주기억 장치가 현재 실행 중인 프로그램과 데이터를 잠시 저장합니다.' },
  { id: 'ssd', name: 'SSD', description: '반도체 저장 장치가 전원이 차단되어도 운영체제와 데이터를 보관합니다.' },
  { id: 'psu', name: 'PSU', description: '전원 공급 장치가 입력 전력을 각 부품이 사용하는 직류 전력으로 변환합니다.' },
  { id: 'nic', name: 'NIC', description: '네트워크 인터페이스 카드가 서버와 스위치 사이에서 데이터를 송수신합니다.' },
] as const

export type PartId = (typeof serverParts)[number]['id']
