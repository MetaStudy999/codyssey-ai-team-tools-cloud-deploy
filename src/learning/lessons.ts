type DiagramNode = {
  icon: 'server' | 'layers' | 'window' | 'route' | 'shield' | 'lock' | 'box' | 'code' | 'globe';
  name: string;
  detail: string;
};

export type Lesson = {
  id: 'cloud' | 'network' | 'container' | 'security' | 'deployment';
  name: string;
  english: string;
  summary: string;
  concepts: { name: string; detail: string }[];
  application: string;
  diagram: {
    title: string;
    description: string;
    nodes: [DiagramNode, DiagramNode, DiagramNode];
    flow?: boolean;
  };
  question: string;
  choices: [string, string, string];
  correct: number;
  explanation: string;
  references: { name: string; url: string }[];
};

export const lessons: Lesson[] = [
  {
    id: 'cloud',
    name: '클라우드 기초',
    english: 'Cloud computing · IaaS · PaaS · SaaS',
    summary: '컴퓨팅·저장소·네트워크를 필요한 만큼 빌려 씁니다. 서비스 유형에 따라 공급자와 사용자가 관리하는 범위가 달라집니다.',
    concepts: [
      { name: '서비스형 인프라 (Infrastructure as a Service, IaaS)', detail: '가상 서버와 네트워크를 제공받습니다. AWS EC2와 OCI Compute에서는 운영체제, 웹 서버, VPC 또는 VCN 및 서브넷 경로를 학습자가 구성합니다.' },
      { name: '서비스형 플랫폼 (Platform as a Service, PaaS)', detail: '공급자가 실행 환경과 배포 도구를 관리합니다. 관리형 배포 플랫폼에서는 개발자가 앱, 환경 변수, 서비스 공개 범위와 사용량을 책임집니다.' },
      { name: '서비스형 소프트웨어 (Software as a Service, SaaS)', detail: '공급자가 운영하는 완성된 앱을 사용합니다. 사용자는 브라우저의 문서 편집기처럼 필요한 기능과 계정 설정을 이용합니다.' },
    ],
    application: 'B3-1은 OCI Compute 가상 머신에 웹 서비스를 배포하는 IaaS 실습입니다. AWS VPC에 대응하는 OCI VCN, 서브넷, 인터넷 게이트웨이와 경로 테이블을 직접 구성하는 방법을 학습합니다.',
    diagram: {
      title: '서비스 유형별 사용자 관리 범위',
      description: 'IaaS에서는 인프라 구성을, PaaS에서는 앱 배포를, SaaS에서는 앱 사용을 중심으로 관리합니다.',
      nodes: [
        { icon: 'server', name: 'IaaS', detail: '서버·망 구성' },
        { icon: 'layers', name: 'PaaS', detail: '앱 배포' },
        { icon: 'window', name: 'SaaS', detail: '완성 앱 사용' },
      ],
    },
    question: 'OCI 가상 서버 배포에서 개발자가 직접 책임지는 일은 무엇인가요?',
    choices: ['데이터센터의 물리 서버 조립', '운영체제·웹 서버·서비스 공개 범위 관리', '공급자 내부 라우터 설치'],
    correct: 1,
    explanation: 'OCI가 물리 인프라를 관리하고 개발자가 VM 내부 운영체제, 웹 서버, 네트워크 공개 범위와 사용량을 관리합니다.',
    references: [
      { name: 'AWS 클라우드 컴퓨팅 유형', url: 'https://aws.amazon.com/types-of-cloud-computing/' },
      { name: 'Amazon VPC 안내', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html' },
      { name: 'OCI 네트워크', url: 'https://docs.oracle.com/en-us/iaas/Content/Network/home.htm' },
    ],
  },
  {
    id: 'network',
    name: '네트워크',
    english: 'Networking · DNS · IP · HTTP · HTTPS · Proxy · PORT',
    summary: '브라우저가 공개 IP에 연결하면 OCI 인터넷 게이트웨이와 서브넷 경로, 방화벽을 거쳐 웹 서버의 수신 포트로 요청이 전달됩니다. 도메인을 사용할 때는 DNS 이름 해석도 수행합니다.',
    concepts: [
      { name: '도메인 이름 시스템 (Domain Name System, DNS)과 IP', detail: 'DNS는 도메인에 해당하는 주소 정보를 조회합니다. IP(Internet Protocol) 주소는 네트워크에서 통신할 상대를 식별하는 주소입니다.' },
      { name: 'HTTP와 HTTPS', detail: 'HTTP(Hypertext Transfer Protocol)는 웹 요청과 응답 형식을 정의합니다. HTTPS에서는 전송 계층 보안(TLS)을 통해 HTTP 연결을 보호합니다.' },
      { name: '역방향 프록시 (Reverse Proxy)와 포트 (Port)', detail: '프록시는 공개 요청을 받아 내부 서비스로 전달합니다. 포트는 같은 주소에서 요청을 받을 프로그램을 구분하는 번호입니다. OCI 실습에서는 보안 목록과 Ubuntu 방화벽이 허용하는 포트에서 Nginx가 수신해야 합니다.' },
    ],
    application: '공개 배포 설계에서는 공인 IP의 HTTP 80번 요청이 OCI 인터넷 게이트웨이와 퍼블릭 서브넷을 거쳐 Nginx에 도달합니다. 보안 목록과 Ubuntu 방화벽이 모두 허용해야 합니다. HTTPS는 인증서를 구성한 경우 사용합니다.',
    diagram: {
      title: '이름 해석 후 이어지는 웹 요청 경로',
      description: '브라우저는 공개 IP 또는 DNS 주소를 사용합니다. OCI 인터넷 게이트웨이, 서브넷 경로와 방화벽을 거쳐 Nginx에 연결합니다.',
      nodes: [
        { icon: 'window', name: '브라우저', detail: '공개 IP 또는 DNS' },
        { icon: 'route', name: 'OCI VCN', detail: 'IGW·경로·방화벽' },
        { icon: 'server', name: 'Nginx', detail: 'HTTP 수신 포트' },
      ],
      flow: true,
    },
    question: '공개 IP의 웹 서버에 연결하지 못할 때 무엇을 확인하나요?',
    choices: ['웹페이지의 글꼴 크기', '경로·방화벽 허용 포트와 Nginx 수신 포트', 'DNS 이름에 포함된 한글 문자의 개수'],
    correct: 1,
    explanation: '인터넷 경로, OCI 및 Ubuntu 방화벽, Nginx의 실제 수신 포트를 차례로 확인합니다.',
    references: [
      { name: 'MDN HTTP 개요', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview' },
      { name: 'OCI 인터넷 게이트웨이', url: 'https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingIGs.htm' },
      { name: 'OCI 보안 목록', url: 'https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securitylists.htm' },
    ],
  },
  {
    id: 'container',
    name: '컨테이너',
    english: 'Containers · VM · Docker · Nginx',
    summary: '컨테이너 이미지는 앱을 실행할 때 필요한 파일과 설정을 담습니다. 실행하면 호스트의 커널을 공유하는 격리된 프로세스가 만들어집니다.',
    concepts: [
      { name: '가상 머신 (Virtual Machine, VM)', detail: '가상 하드웨어 위에 별도의 게스트 운영체제와 커널을 실행합니다. 커널은 CPU, 메모리, 입출력을 관리하는 운영체제의 핵심입니다.' },
      { name: 'Docker 이미지와 컨테이너 (Image and Container)', detail: '이미지는 여러 읽기 전용 파일 계층을 쌓은 배포 패키지입니다. 컨테이너는 그 이미지로 실행한 인스턴스이며 실행 환경과 별도의 쓰기 계층을 가질 수 있습니다.' },
      { name: 'Nginx 웹 서버', detail: '브라우저가 요청한 HTML·CSS·JavaScript와 그래픽 파일을 반환합니다. 지정한 경로에는 상태 확인용 고정 텍스트를 제공할 수 있습니다.' },
    ],
    application: '다단계 Dockerfile의 Node.js 단계가 Vite로 정적 페이지를 빌드합니다. Nginx 런타임 단계는 정적 산출물과 설정을 받아 웹 요청과 /health에 응답하도록 구성합니다.',
    diagram: {
      title: '이미지에서 서비스 응답까지',
      description: 'Docker 이미지에서 컨테이너를 시작합니다. 컨테이너 안의 Nginx가 정적 파일과 헬스 체크를 제공합니다.',
      nodes: [
        { icon: 'layers', name: '이미지', detail: '파일·설정 계층' },
        { icon: 'box', name: '컨테이너', detail: '격리된 실행' },
        { icon: 'server', name: 'Nginx', detail: '정적 파일 제공' },
      ],
      flow: true,
    },
    question: '같은 Docker 이미지에서 컨테이너 두 개를 시작하면 각 컨테이너는 무엇이 되나요?',
    choices: ['서로 다른 운영체제 설치 파일', '하나의 실행 프로세스를 가리키는 두 이름', '같은 이미지를 기반으로 하는 별도의 실행 인스턴스'],
    correct: 2,
    explanation: '각 컨테이너는 같은 이미지의 파일을 기반으로 별도의 실행 상태를 가집니다.',
    references: [
      { name: 'Docker Learn 컨테이너 개요', url: 'https://docs.docker.com/learn/content/what-is-a-container/' },
      { name: 'Nginx 공식 초보자 가이드', url: 'https://nginx.org/en/docs/beginners_guide.html' },
    ],
  },
  {
    id: 'security',
    name: '정보보호',
    english: 'Information security · TLS · Access control · Least privilege',
    summary: '전송되는 데이터를 보호하고, 공개할 연결과 관리 업무의 권한을 필요한 범위로 제한합니다.',
    concepts: [
      { name: '전송 계층 보안 (Transport Layer Security, TLS)', detail: '인증서로 브라우저가 연결하는 서버의 신원을 확인하고, 데이터가 전송 중에 읽히거나 변조되기 어렵도록 보호합니다.' },
      { name: '접근 제어 (Access control)', detail: '물리적 출입 통제는 사람의 장비 접근을, 논리적 접근 제어는 네트워크 요청이나 사용자 작업을 제한합니다. AWS Security Group과 OCI 보안 목록·NSG는 네트워크 트래픽을 제어하는 수단입니다. VM 내부 방화벽도 별도로 확인합니다.' },
      { name: '최소 권한 (Least privilege)', detail: '배포 담당자는 배포에 필요한 범위, 평가자는 조회에 필요한 범위를 사용합니다. OCI IAM 정책과 SSH 접근 범위를 필요한 자원 및 작업으로 제한하고 실습 종료 후 불필요한 권한을 철회합니다.' },
    ],
    application: '기본 실습은 HTTP 80번 공개, SSH 22번은 승인된 관리 IP만 허용하는 것을 목표로 합니다. HTTPS는 인증서 구성 후 활성화합니다. S02의 HTTPS 전용 교육용 정책은 실제 OCI 설정과 구분합니다.',
    diagram: {
      title: '서로 다른 세 가지 보호 지점',
      description: 'TLS는 전송을 보호합니다. 접근 제어는 연결을 허용하거나 차단합니다. 최소 권한은 운영자가 할 수 있는 작업을 제한합니다.',
      nodes: [
        { icon: 'lock', name: 'TLS', detail: '전송 데이터' },
        { icon: 'shield', name: '접근 제어', detail: '허용할 연결' },
        { icon: 'server', name: '최소 권한', detail: '관리자 작업' },
      ],
    },
    question: '배포 결과만 확인하는 평가자에게 어떤 접근 권한이 적절한가요?',
    choices: ['필요한 자원의 조회 권한', '프로젝트 소유자 권한', '서비스 삭제와 결제 관리 권한'],
    correct: 0,
    explanation: '배포 결과 확인에는 조회 범위가 적절합니다. OCI IAM 정책의 실제 권한과 적용 범위를 확인합니다.',
    references: [
      { name: 'AWS IAM 보안 모범 사례', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html' },
      { name: 'OCI IAM', url: 'https://docs.oracle.com/en-us/iaas/Content/Identity/home.htm' },
      { name: 'OCI 보안 목록', url: 'https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securitylists.htm' },
    ],
  },
  {
    id: 'deployment',
    name: '배포 실습',
    english: 'Deployment · GitHub · SSH · OCI · Nginx',
    summary: '소스코드의 특정 버전으로 실행 환경을 빌드하고, 웹 서버가 요청을 받을 준비가 됐는지 확인한 뒤 서비스에 연결합니다.',
    concepts: [
      { name: '소스 버전 (GitHub)', detail: 'Git 커밋은 소스의 특정 버전을 식별합니다. 같은 커밋과 잠금 파일로 빌드를 시작하면 어떤 코드와 의존성을 사용했는지 추적할 수 있습니다.' },
      { name: '빌드와 배포 (Build and Deploy)', detail: 'iMac에서 Vite로 정적 파일을 만들고 SSH를 통해 OCI VM으로 전송합니다. Nginx는 파일을 제공하고 HTTP 80번에서 수신합니다. 기존 Docker 빌드는 별도 재현 실습으로 유지합니다.' },
      { name: '배포 준비 확인 (Health Check)', detail: '배포 준비 확인은 새 웹 서비스가 올바른 응답을 반환하는지 검사합니다. 공개 URL로 별도 요청을 보내면 외부 브라우저가 실제로 연결되는지도 확인할 수 있습니다.' },
    ],
    application: 'B3-1은 기존 OCI 무료 VM 한 대와 Nginx 웹 서비스 한 개를 사용합니다. 로컬 빌드와 시험을 거쳐 공개 IP에서 홈과 /health를 검증하고 실제 사용량을 확인합니다.',
    diagram: {
      title: 'Git 커밋부터 공개 서비스까지',
      description: 'GitHub 소스를 iMac에서 빌드해 산출물을 OCI VM으로 전송합니다. Nginx 설정을 검증한 뒤 외부에서 공개 서비스에 접속합니다.',
      nodes: [
        { icon: 'code', name: 'GitHub', detail: '검증한 커밋' },
        { icon: 'box', name: 'Vite · SSH', detail: '빌드 및 전송' },
        { icon: 'globe', name: 'OCI', detail: 'Nginx 공개 서비스' },
      ],
      flow: true,
    },
    question: '배포 준비 확인이 끝난 뒤 외부 접속을 어떻게 확인하나요?',
    choices: ['Dockerfile 이름이 대문자로 시작하는지 확인', '공개 주소로 접속해 홈페이지 또는 /health 응답 확인', '문제가 생길 때까지 기다렸다가 서버 시간 확인'],
    correct: 1,
    explanation: '공개 IP 또는 도메인에 외부에서 연결해 홈을 열거나 /health의 HTTP 200과 OK 응답을 확인합니다.',
    references: [
      { name: 'GitHub 시작 가이드', url: 'https://docs.github.com/en/get-started/start-your-journey/what-is-github' },
      { name: 'OCI Compute', url: 'https://docs.oracle.com/en-us/iaas/Content/Compute/home.htm' },
      { name: 'Nginx 초보자 가이드', url: 'https://nginx.org/en/docs/beginners_guide.html' },
    ],
  },
];
