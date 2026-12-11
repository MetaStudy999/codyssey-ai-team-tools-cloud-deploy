# codyssey-ai-team-tools-cloud-deploy

## B3-1 — 내가 만든 웹사이트를 인터넷에 올려 누구나 쓰게 하기

이 프로젝트는 코디세이 B3-1 클라우드 배포 미션을 수행하기 위한 저장소이다.

### 웹사이트 주제 — AI Cloud Lab 3D V2.0

**인공지능 실감형 클라우드 학습·체험관**  
지식에서 경험으로, 경험에서 이해로 — Learn · Build · Deploy · Experience

2D 클라우드 기술 학습, 3D 가상 데이터센터 탐색, 교육용 실습과 실제 인터넷 서비스 체험을 통합하는 무료 공개 웹사이트를 개발한다.

| 메뉴 | 주요 콘텐츠 |
| --- | --- |
| 홈 | 브랜드·학습 및 3D 체험 시작 |
| 클라우드 기초 | IaaS·PaaS·SaaS, AWS/OCI 비교 |
| 네트워크 | IP·DNS·PORT·Proxy·HTTP/HTTPS |
| 컨테이너 | 가상 머신·Docker·Nginx |
| 정보보호 | TLS·접근 제어·최소 권한·비밀정보 |
| 배포 실습 | GitHub → iMac 빌드 → OCI Nginx → 인터넷 |
| 실감형 체험관 | 데이터센터 1개·6개 구역·3개 시나리오, 실제 /health |
| 프로젝트 소개 | B3-1·AI 전문팀·기술·실제 개발 결과 |

6개 구역: 서버실·네트워크실·정보보호·컨테이너·냉각·전력. 가이드 투어·자유 탐색·조감도·미니맵·장비 선택·대표 서버 분해도·가상 통신/보안/컨테이너 배포 실습을 제공한다. 가상 체험은 실제 인프라를 조작하지 않으며 실제 /health 요청은 버튼을 누를 때만 발생한다.

React·TypeScript·Vite·Three.js·R3F·Drei 기반 단일 웹 서비스로 구성한다. OCI VM의 Nginx로 제공하며 기존 Docker 빌드 및 로컬 재현 시험은 유지한다. 3D는 방문자 브라우저에서 렌더링하며 GPU 서버를 사용하지 않는다. 2D와 실제 서버 상태는 3D와 독립 동작한다. 로그인·DB·챗봇·유료 API·관리자·결제·VR·다중 사용자·실제 디지털 트윈은 제외한다.

상세 설계와 품질 목표는 [ROADMAP.md](ROADMAP.md) 8장, 업무 분장은 [AI-TEAM.md](AI-TEAM.md)를 따른다. [3D-DESIGN.md](3D-DESIGN.md)는 공간 배치, 3D 그래픽·애니메이션, 접근성 및 성능 검증의 세부 기준이다. 8~10절의 디지털 트윈 상용화는 후속 기획으로 보존한다.

### 배포 플랫폼 전환 (AWS → OCI)

AWS 무료 이용 기간 만료에 따른 이전 Railway 대체안을 종료하고, 2026-12-11 사용자 결정에 따라 OCI를 현행 배포 플랫폼으로 변경한다. 원본 AWS 문서와 Railway 이력을 보존한다. 코디세이 공식 평가에서 대체 인정 여부는 별도로 확인한다.

| 문서 | 용도 |
| --- | --- |
| [MISSION-OCI.md](MISSION-OCI.md) | **현행 개발 기준**: OCI 요구사항 및 제출물 |
| [EVALUATION-OCI.md](EVALUATION-OCI.md) | **현행 평가 기준**: AWS 원본 대비 OCI 17개 항목 |
| [AI-TEAM.md](AI-TEAM.md) | **AI 전문팀 조직 V2.0**: 13개 역할, 3개 실무팀, P01~P06 및 완료 조건 |
| [ROADMAP.md](ROADMAP.md) | **최종 수행 로드맵 V2.0**: P01~P06, 학습 40시간, 세부 작업 및 증빙·완료 기준 |
| [3D-DESIGN.md](3D-DESIGN.md) | **3D 최종 설계**: 애니메이션·경량화·상용 라이선스 및 후속 디지털 트윈 기획 | 
| [MISSION.md](MISSION.md) | 기존 AWS 미션 요구사항 |
| [EVALUATION.md](EVALUATION.md) | 기존 AWS 평가 체크리스트 17개 |

### 개발 환경 및 수행 범위

| 항목 | 내용 |
| --- | --- |
| 로컬 개발 환경 | 학교 iMac OrbStack Ubuntu |
| 배포 플랫폼 | OCI 무료 계층 · 오사카 |
| 웹사이트 | AI Cloud Lab 3D V2.0 — 8개 콘텐츠·6구역·3개 시나리오 및 실제 /health |
| 권장 구성 | React·TypeScript·Vite·Three.js·R3F·Drei, Docker·Nginx, GitHub 연동, 단일 서비스 |
| 외부 접근 | OCI 공인 IPv4 HTTP, HTTPS는 선택 보너스 |
| 비용 | 계정의 실제 무료 이용 범위 확인 후 수행, 추가 유료 사용은 별도 승인 |
| 원본 미션 | AWS / 40시간 / 필수 |

필수 기능 6개 영역, 결과물 4개, 대체 평가 기준 17개로 범위를 유지한다. 보너스 2개는 선택 사항이다. AWS 자원 생성 및 유료 전환은 이번 실습 범위에 포함하지 않는다.

### AI 전문팀 운영

총괄 M00과 전문가 A01~A12의 13개 역할을 기획·설계팀, 개발·배포팀, 운영·평가팀으로 구성한다. [AI-TEAM.md](AI-TEAM.md)의 6단계(P01~P06), 비용·보안 통제, 증빙 및 종료 기준을 따른다. 실제 작업자는 Codex 가용 한도에 맞추며 A12는 독립 평가를 담당한다.

### 최종 수행 로드맵

[ROADMAP.md](ROADMAP.md)를 기준으로 P01 개발 준비 → P02 설계 → P03 구현 → P04 OCI 실제 배포 → P05 시험·문서화 → P06 독립 평가·종료를 수행한다. 학습 시간은 2·4·12·8·10·4시간(총 40시간)으로 배분하며 실제 개발 진행률과 구분한다. 미션 요구사항과 평가 기준은 OCI 문서를 우선하며 이전 Railway 계획은 이력으로 보존한다. 기획 범위는 고정하며 무료 이용과 필요한 승인 확인 전에는 실제 배포를 시작하지 않는다.

기본 B3-1 완료와 V2.0 완성은 별도 판정한다. 3D 미완성으로 기본 미션 배포를 불필요하게 막지 않되 V2.0 전체 완료로 보고하지 않는다. 기존 평가 17개는 유지한다.

### 필수 제출 결과물

| 결과물 | 예정 경로 / 증빙 | 상태 |
| --- | --- | --- |
| 아키텍처 다이어그램 | [OCI 구성도](docs/architecture.pdf) | 작성 완료, 콘솔 확인 대기 항목 표시 |
| 외부 접속 증빙 | [운영 제품 화면](docs/screenshots/oci-live-product.jpg), [운영 3D 화면](docs/screenshots/oci-live-3d.jpg), [운영 상태 확인](docs/screenshots/oci-live-health.jpg) | 외부 A/B 접속 확인 완료 |
| 장애 해결 보고서 | [트러블슈팅 보고서](docs/troubleshooting.md) | 작성 완료 |
| 리소스 정리 | [정리 체크리스트](docs/cleanup-checklist.md) | 체크리스트 및 운영 유지 결정 완료. 1-5의 삭제·반환 기준은 미충족 |

### 발표 자료 (연구 발표 및 상세 평가)

- 연구 발표: 40매 (PPTX·PDF)
- 상세 평가 발표: 46매 (PPTX·PDF, 필수 평가 17개와 선택 보너스 2개)
- [발표 자료 폴더 및 원본 검증 목록](docs/presentations/README.md) — 원본 4개 등록 대상·파일 크기·SHA-256 확인 기준. 실제 파일 등록 여부는 해당 폴더에서 확인한다.

### B3-1 상세 평가 기준 및 평가 준비

현행 기준은 [EVALUATION-OCI.md](EVALUATION-OCI.md)와 [MISSION-OCI.md](MISSION-OCI.md)이다. 원본 AWS 평가 17개를 OCI 환경에 대응시킨다. 아래의 확인 방법·예상 답변은 평가 준비용 설명이며, 새로운 평가 항목이나 필수 조건을 추가하지 않는다. 실제 판정은 증빙과 독립 평가에 따른다. 코디세이 공식 AWS 평가에서 OCI 대체 인정 여부는 별도 확인이 필요하다.

| 평가 영역 | 번호 | 수량 |
| --- | --- | ---: |
| 기능 동작 검증 | 1-1~1-5 | 5 |
| 구현 구조 설명 | 2-1~2-4 | 4 |
| 핵심 개념 이해 | 3-1~3-4 | 4 |
| 확장 사고 및 트러블슈팅 | 4-1~4-4 | 4 |
| 필수 평가 합계 | | 17 |
| 선택 보너스 | B01~B02 | 2 |
| 필수 제출물 | | 4 |

#### 1. 기능 동작 검증 (5개)

##### 1-1. 클라우드 네트워크 구성

- **평가 질문:** VCN(가상 클라우드 네트워크), 퍼블릭 서브넷, 인터넷 게이트웨이(IGW), 기본 경로 테이블이 올바르게 구성되었는가?
- **목적:** 클라우드 네트워크를 직접 구성하여 인터넷과 가상 서버 간 통신이 가능하도록 하는 역량을 평가한다.
- **확인 사항:** `codyssey-vcn` (10.0.0.0/16), 퍼블릭 서브넷(10.0.0.0/24), 프라이빗 서브넷(10.0.1.0/24, 현재 구성 참고), 서버의 퍼블릭 서브넷 연결, IGW와 해당 서브넷에 연결된 경로 테이블의 `0.0.0.0/0 → IGW` 규칙, 외부 통신.
- **평가 방법:** OCI 콘솔에서 연결 관계와 경로표를 확인한다. VM에서 아래 명령으로 통신을 확인한다. VM 내부의 경로 조회만으로 OCI 경로표 확인을 대체하지 않는다.

```bash
ip addr
ip route
curl -I https://example.com
```

- **PASS 기준:** 필수 네트워크 구성 및 연결 관계와 정상 외부 통신을 실제 증빙으로 확인한다.
- **예상 답변:** “VCN 안에 서브넷을 분리하고 웹 서버를 퍼블릭 서브넷에 배치합니다. 인터넷 게이트웨이와 기본 경로를 연결하고 공인 IP 및 방화벽 설정을 확인하여 외부 통신이 가능하게 구성합니다.”

##### 1-2. 가상 서버 및 웹 서버 정상 동작

- **평가 질문:** OCI Compute 가상 서버에 SSH(보안 원격 접속)로 접속할 수 있으며 Nginx 웹 서버가 정상 실행 중인가?
- **목적:** 가상 서버 생성, 운영체제 접속, 웹 서버 설치와 운영 능력을 평가한다.
- **확인 사항:** 오사카 `codyssey-b3-1`, AMD E2.1.Micro, Ubuntu 24.04.5 LTS, 1GB RAM, Nginx 1.24.0, 등록된 SSH 호스트 지문.
- **평가 방법:** SSH로 접속한 VM에서 다음 명령을 실행한다.

```bash
hostname
uname -m
lsb_release -a
free -h
df -h /
nginx -v
sudo nginx -t
systemctl is-active nginx
curl -I http://localhost
```

- **PASS 기준:** SSH 접속 성공, 웹 서버 설정 검사 통과, 서비스 active, HTTP 200 확인.
- **예상 답변:** “OCI 무료 VM에 SSH로 접속하고 Nginx를 설치했습니다. 설정 검사와 서비스 상태 및 HTTP 응답을 확인하여 정상 동작 여부를 판단합니다.”

##### 1-3. 네트워크 보안 및 접근 제어

- **평가 질문:** OCI 보안 목록(Security List), 네트워크 보안 그룹(NSG) 및 Ubuntu 방화벽에서 필요한 포트만 허용하고 SSH를 지정된 IP로 제한했는가?
- **목적:** 불필요한 외부 노출을 줄이고 관리 접속을 보호한다.

| 포트 | 용도 | 목표 정책 |
| --- | --- | --- |
| TCP 22 | SSH 관리 | 승인된 관리자의 고정 공인 IPv4(`/32`)에서 등록된 공개키로만 접속 허용 |
| TCP 80 | HTTP | 공개 웹 서비스에 필요한 범위 허용 |
| TCP 443 | HTTPS | 인증서 적용 시 공개 허용 |
| TCP 3306/5432 | DB | 외부 직접 공개 금지 |
| 기타 | 미사용 서비스 | 불필요한 외부 공개 금지 |

```bash
sudo iptables -L INPUT -n -v --line-numbers
sudo ss -lntp
sudo ufw status
```

- **평가 방법:** OCI 콘솔의 실제 적용 보안 목록/NSG와 OS 방화벽을 함께 확인한다. SSH 제한은 기존 연결을 유지한 채 승인된 IP에서 신규 연결을 시험하고, 복구 수단을 확보한 뒤 적용한다. 전체 포트 허용이나 방화벽 비활성화를 하지 않는다.
- **PASS 기준:** 필요한 웹 포트만 공개하고 SSH의 전체 인터넷 공개가 해소되었음을 실제 규칙 및 접속 시험으로 확인한다.
- **예상 답변:** “OCI와 Ubuntu 방화벽에서 웹 서비스에 필요한 포트를 허용합니다. SSH는 승인된 관리자의 고정 공인 IPv4에 한해 열고 등록된 공개키로 접속합니다.”

##### 1-4. 실제 외부 인터넷 접속

- **평가 질문:** 외부에서 실제 제품 페이지가 표시되거나 GET /health가 HTTP 200과 고정 응답을 반환하는가?
- **목적:** 로컬 실행과 실제 인터넷 공개를 구별하고 외부 사용 가능성을 확인한다.

| 방식 | 검증 | 합격 기준 |
| --- | --- | --- |
| A | 외부 브라우저 | 실제 AI Cloud Lab 3D 페이지 정상 로딩 |
| B | 외부 HTTP 클라이언트 | GET /health → 200, 고정 본문 OK |

원본 필수 기준은 A 또는 B 중 하나이며, 본 프로젝트는 가능하면 두 방식 모두 검증한다. Nginx 기본 환영 화면은 제품 배포 증빙이 아니다. OCI VM 자체에서 공인 IP를 호출한 결과도 외부 클라이언트 검증을 대체하지 않는다.

```bash
URL='http://129.225.173.242'
curl -I "$URL/"
curl -i "$URL/health"
```

- **PASS 기준:** 선택한 검증 방식의 실제 성공을 공개 URL, 검증 시각, 배포 커밋, 스크린샷과 함께 기록한다. 본 프로젝트의 /health 계약은 HTTP 200, text/plain, 정확한 OK 2바이트이다.
- **예상 답변:** “외부 브라우저로 실제 제품을 확인하고 /health의 HTTP 200 및 OK 응답으로 서버 상태를 확인합니다. Playwright 시험 결과는 기능 동작에 대한 추가 증빙입니다.”

##### 1-5. 클라우드 자원 정리

- **평가 질문:** 최소 5종의 OCI 대응 자원 정리 완료를 확인할 수 있는가?
- **목적:** 자원 수명 주기 관리 및 불필요한 과금 방지 능력을 평가한다.

| AWS 원본 | OCI 대응 자원 | 정리 시 확인 |
| --- | --- | --- |
| EC2 | Compute Instance | 종료/삭제 상태 |
| EBS | Boot/Block Volume | 미사용 볼륨 및 필요 없는 백업 |
| Elastic IP | Reserved Public IP | 예약한 경우 반환 여부 |
| IGW | Internet Gateway | 연결 해제 및 삭제 |
| VPC | VCN | 종속 서브넷·경로·보안 설정 정리 후 삭제 |
| NAT Gateway, ALB 등 | NAT Gateway, Load Balancer 등 | 생성한 경우 승인된 범위 정리 |

- **평가 방법:** [자원 정리 체크리스트](docs/cleanup-checklist.md)에 자원별 상태와 근거를 남긴다. 종료·삭제는 사용자 승인 후 의존성 순서에 따라 수행한다.
- **PASS 기준:** 최소 5종의 실제 정리 완료 증빙을 확인한다. 미생성 자원이나 운영 유지 자원을 정리 완료로 계산하지 않는다.
- **예상 답변:** “자원 목록과 연결 관계를 추적하여 사용하지 않는 자원을 정리하고 비용을 확인합니다. 운영 유지가 필요한 자원은 삭제하지 않고 유지 사유와 상태를 기록합니다.”
- **현재 제약:** 사용자 요청에 따라 운영 서버 및 연결 자원을 유지한다. 정리 기준의 대체 인정은 평가자가 결정하며, 유지 자체를 PASS로 처리하지 않는다.

#### 2. 구현 구조 설명 (4개)

##### 2-1. 전체 네트워크 흐름

- **평가 질문:** 인터넷에서 OCI VM/Nginx까지 요청이 전달되는 구조를 설명할 수 있는가?
- **목적·확인 사항:** 공개 IP 또는 DNS, IGW, VCN·퍼블릭 서브넷·경로표, 보안 목록/NSG, OS 방화벽, 웹 서버의 역할과 요청·응답 경로를 이해한다.

```mermaid
flowchart TD
  U["외부 사용자 브라우저"] --> IP["공인 IPv4 / DNS(선택)"]
  IP --> IGW["Internet Gateway"]
  IGW --> VCN["VCN · 퍼블릭 서브넷 · 경로"]
  VCN --> SL["OCI 보안 목록 / NSG"]
  SL --> VM["Ubuntu VM · OS 방화벽"]
  VM --> N["Nginx · 정적 파일 / health"]
  N --> R["브라우저에서 React · Three.js 실행"]
```

- **평가 방법·PASS 기준:** [OCI 구성도](docs/architecture.pdf)를 기준으로 구성 요소와 실제 연결 관계를 설명한다. 설계와 확인된 설정을 구분한다.
- **예상 답변:** “사용자가 공개 IP로 웹 요청을 보내면 OCI 네트워크와 보안 규칙을 거쳐 Ubuntu의 Nginx가 응답합니다. React와 Three.js 렌더링은 사용자 브라우저에서 이루어집니다.”

##### 2-2. 방화벽 최소화 기준

- **평가 질문:** 허용 및 미허용 포트를 어떤 기준으로 정했는가?
- **목적:** 공격 표면(외부에 노출된 접근 지점)을 최소화하는 설계 이유를 설명한다.
- **평가 방법·PASS 기준:** 실제 공개 포트와 목표 정책을 구분하여 HTTP/HTTPS, 제한된 SSH, DB 비공개 및 미사용 포트 차단의 이유를 설명한다. 기능 검증 1-3의 실제 판정과 설명 능력은 별개다.
- **예상 답변:** “웹 서비스에 필요한 포트만 공개하고 관리 접속은 지정 IP로 제한합니다. OCI와 Ubuntu의 두 보안 경계에서 불필요한 접근을 줄입니다.”

##### 2-3. 외부 접속 검증 방식

- **평가 질문:** A(브라우저) 또는 B(헬스 체크) 중 어떤 방식을 선택했고 어떻게 구성했는가?
- **목적:** 실제 서비스 공개 및 검증 방법의 선택 이유를 이해한다.
- **평가 방법·PASS 기준:** 공개 IP, 경로, 포트, Nginx 설정과 선택한 검증 방식, 실제 응답 및 증빙을 설명한다.
- **예상 답변:** “브라우저로 사용자 화면을 확인하고 curl로 /health의 HTTP 200과 OK를 확인합니다. Playwright로 UI, 3D와 모의실습의 기능을 추가 검증합니다.”

##### 2-4. 자원 추적 및 관리

- **평가 질문:** 자원 이름, 태그 및 체크리스트를 어떤 기준으로 관리했는가?
- **목적:** 실습 자원의 식별·추적·정리 방법을 이해한다.
- **확인 사항:** 프로젝트 `tools.cloud-deploy`, VM `codyssey-b3-1`, VCN `codyssey-vcn`, VNIC `codyssey-b3-1-vnic`, 리전 및 연결 관계. 태그는 실제 사용 여부를 확인하고 필요 시 미션 번호·목적을 기준으로 설명한다.
- **PASS 기준:** 자원 목록과 정리 또는 유지 근거를 [체크리스트](docs/cleanup-checklist.md)로 설명한다.
- **예상 답변:** “미션 번호와 목적을 자원 이름에 반영하고 자원별 연결 상태, 운영 목적, 정리 여부를 기록하여 다른 프로젝트에 영향을 주지 않도록 관리합니다.”

#### 3. 핵심 개념 이해 (4개)

##### 3-1. 기본 경로와 인터넷 게이트웨이

- **평가 질문:** 퍼블릭 서브넷의 기본 경로 `0.0.0.0/0 → IGW`가 필요한 이유는 무엇인가?
- **목적:** 경로 선택과 인터넷 연결 조건을 이해한다.
- **핵심 설명:** 0.0.0.0/0은 더 구체적인 IPv4 경로가 없는 목적지의 기본 경로이다. IGW는 VCN과 인터넷 사이의 연결을 제공한다. VCN 내부 통신은 로컬 경로로 처리되며, 실제 외부 통신에는 공인 IP와 보안 규칙도 필요하다.
- **PASS 기준:** 기본 경로와 IGW 역할 및 실제 통신에 필요한 추가 조건을 설명한다.
- **예상 답변:** “외부 목적지에 대한 별도 경로가 없을 때 기본 경로가 인터넷 게이트웨이를 가리키도록 설정합니다. 공인 IP와 보안 정책도 맞아야 실제 통신이 됩니다.”

##### 3-2. 네트워크 보안과 IAM

- **평가 질문:** 보안 목록/NSG와 IAM(사용자 및 접근 권한 관리)의 책임 범위 및 최소 권한의 필요성을 설명할 수 있는가?

| 구분 | 네트워크 보안 | IAM |
| --- | --- | --- |
| 대상 | 네트워크 트래픽 | 사용자·그룹·정책 |
| 제어 | IP·포트·프로토콜 | 자원 조회·사용·관리 |
| 예시 | SSH 출발지 IP 제한 | 평가자는 필요한 자원 조회만 허용 |

- **PASS 기준:** 패킷 접근 제어와 클라우드 API 권한의 차이를 설명하고 최소 권한의 필요성을 제시한다. 실제 IAM 정책 적용 여부는 별도로 증빙한다.
- **예상 답변:** “보안 목록과 NSG는 네트워크 연결을 제어하고 IAM은 사용자가 클라우드 자원에 대해 할 수 있는 작업을 제한합니다. 필요한 범위의 권한만 부여합니다.”

##### 3-3. SSH·DB 전체 공개 위험

- **평가 질문:** SSH 22번 및 DB 포트를 0.0.0.0/0에 공개하면 왜 위험하며 대안은 무엇인가?
- **목적:** 로그인 공격, 취약점 악용, 인증정보 유출 및 서비스 장애 위험을 이해한다.
- **PASS 기준:** 전체 공개의 위험과 지정 IP·공개키 인증·비공개 네트워크 등 적절한 대안을 설명한다.
- **예상 답변:** “인터넷의 누구나 연결을 시도할 수 있어 공격에 노출됩니다. SSH는 승인된 관리 IP와 공개키 인증으로 제한하고 DB는 필요한 내부 서비스에서만 접근하게 합니다.”

##### 3-4. 가설 → 검증 중심 장애 해결

- **평가 질문:** 장애 해결 시 가설을 검증한 뒤 조치해야 하는 이유와 로그 활용 방법은 무엇인가?
- **평가 방법:** [장애 보고서](docs/troubleshooting.md)에서 증상 → 가설 → 검증 → 최소 수정 → 재검증 → 재발 방지 흐름을 설명한다.
- **사례:** 오사카 ARM A1.Flex 용량 부족 오류(Out of host capacity)를 확인하고 낮은 사양으로 재시도한 뒤 AMD E2.1.Micro 무료 서버를 확보했다. 실제 용량 부족은 요청 시점의 자원 할당 실패이며 전체 리전의 지속적 부족을 단정하지 않는다.
- **PASS 기준:** 실제 증상, 가설, 근거, 조치와 결과를 구분하고 재발 방지 방법을 설명한다.
- **예상 답변:** “정상 설정을 무작정 변경하지 않고 오류와 로그를 확인해 원인을 좁힌 뒤 필요한 부분만 수정합니다. 같은 조건에서 재검증하고 결과를 기록합니다.”

#### 4. 확장 사고 및 트러블슈팅 (4개)

##### 4-1. 외부 접속 장애 해결

- **평가 질문:** 외부 접속이 안 될 때 어떤 순서로 점검하는가?
- **점검 순서:** OCI 경로표/IGW → 보안 목록/NSG → 공인 IP/DNS → Ubuntu 방화벽 → 서버 프로세스·수신 포트 → 로그 → 외부 재접속.
- **평가 명령:**

```bash
ip route
sudo iptables -L INPUT -n -v
sudo ss -lntp
systemctl status nginx --no-pager
sudo nginx -t
sudo journalctl -u nginx -n 50 --no-pager
sudo tail -n 30 /var/log/nginx/error.log
```

- **PASS 기준:** 클라우드 설정과 OS/애플리케이션 원인을 단계적으로 구분하고 실제 또는 통제된 장애 사례의 근거를 설명한다.
- **예상 답변:** “네트워크 경로부터 서버의 프로세스와 로그까지 차례로 확인한 뒤 원인이 확인된 설정만 수정하고 외부 접속을 다시 검증합니다.”

##### 4-2. IAM 권한 부족 문제 해결

- **평가 질문:** 권한 오류 발생 시 권한을 무작정 높이지 않고 필요한 최소 권한을 찾는 방법은?
- **평가 방법:** API 오류 코드·실행 작업·대상 자원·사용자/그룹·컴파트먼트(자원 관리 영역)를 확인하고 OCI 서비스별 정책의 최소 권한을 찾는다. 승인된 변경만 적용하고 실패한 요청을 다시 확인한다.
- **권한 개념:** inspect(목록 중심 조회), read(정보 조회), use(사용 및 일부 조작), manage(넓은 관리 권한). 실제 권한 범위는 서비스별 정책에 따른다.
- **PASS 기준:** 관리자 전체 권한을 부여하지 않고 필요한 정책 범위를 찾는 절차를 설명한다.
- **예상 답변:** “실패한 API와 자원 범위를 먼저 확인하고 해당 작업에 필요한 최소 권한을 찾습니다. 승인된 정책만 수정하고 기존 요청을 다시 검증합니다.”

##### 4-3. 서비스 확장성

- **평가 질문:** 트래픽 증가로 서버를 2대로 늘려야 한다면 어떤 병목과 구성 변경을 고려하는가?
- **확인 사항:** 단일 VM의 CPU·메모리·네트워크 및 단일 장애 지점, 수직 확장(Scale-up), 수평 확장(Scale-out), 부하 분산기(Load Balancer), 헬스 체크, 캐시/CDN.
- **개념 구성도:**

```mermaid
flowchart TD
  U["사용자"] --> LB["OCI Load Balancer (확장 개념)"]
  LB --> A["VM 1 · Nginx"]
  LB --> B["VM 2 · Nginx"]
```

- **PASS 기준:** 예상 병목과 요청 분산, 정상 서버 선택 및 동일 제품 버전 유지 방법을 설명한다. 실제 2대 구성이나 유료 부하 분산기 생성은 요구하지 않는다.
- **예상 답변:** “단일 서버의 자원이 병목이 될 수 있으므로 필요하면 서버를 추가하고 부하 분산기 및 헬스 체크로 정상 서버에 요청을 분배합니다. 정적 파일의 반복 요청은 캐시/CDN으로 줄일 수 있습니다.”

##### 4-4. 클라우드 비용 분석 및 관리

- **평가 질문:** 예상하지 못한 OCI 비용이 발생했을 때 원인 자원을 어떻게 찾고 정리하는가?
- **확인 사항:** Compute 사용량, 부트/블록 볼륨 및 백업, 객체 저장소, 네트워크 전송량, 부하 분산기, DB 등 실제 사용 자원 및 무료 자원 한도.
- **평가 방법:** Cost Analysis(비용 분석) → 서비스/리전/컴파트먼트 필터 → 실제 자원 목록 대조 → 불필요한 자원 확인 → 승인된 정리 → 비용 집계 갱신 후 재확인.
- **PASS 기준:** 비용 추적 및 정리 방법을 설명한다. 실제 월 0원 운영 여부는 비용 분석 증빙으로 별도 검증하며 설명만으로 무과금을 확정하지 않는다.
- **예상 답변:** “비용 분석에서 비용 발생 서비스와 리전을 찾고 실제 자원 목록과 비교합니다. 사용하지 않는 유료 자원을 승인된 범위에서 정리하고 무료 사용 한도와 실제 청구를 확인합니다.”

#### 선택 보너스 (2개)

##### B01. HTTPS 보안 접속

- **목적:** TLS(전송 계층 보안)로 사용자와 서버 간 통신을 암호화하고 신뢰할 수 있는 인증서를 적용한다.
- **구현 확인:** 보유 또는 무료 도메인 연결, DNS 확인, 신뢰할 수 있는 TLS 인증서 발급(예: Let's Encrypt), Nginx HTTPS 설정, OCI 및 Ubuntu TCP 443 허용, 외부 HTTPS 접속과 인증서 신뢰·만료 확인. 갱신 방법도 설명한다.
- **PASS 기준:** 실제 HTTPS 접속과 유효한 인증서를 검증하고 정상 페이지 또는 상태 응답을 증빙한다. 자체 서명 인증서의 경고를 무시하거나 보안 검사를 우회한 접속은 정상 검증으로 간주하지 않는다.
- **예상 답변:** “HTTP는 평문 통신이고 HTTPS는 TLS로 통신을 보호합니다. 실제 도메인과 인증서를 연결하고 웹 서버 및 양쪽 방화벽을 구성하여 외부에서 검증합니다.”
- **현재 상태:** 실제 HTTPS 운영과 인증서 적용 증빙은 확인되지 않았다. 추가 비용이나 유료 계정 전환 없이 진행하며 기존 HTTP 운영을 보호한다.

##### B02. Docker 컨테이너 배포

- **목적:** 동일한 이미지에서 일관된 실행 환경을 재현하고 컨테이너 배포를 검증한다.
- **구현 확인:** Dockerfile, 고정 이미지·태그/다이제스트, Docker build/run, 포트 매핑, 컨테이너 Up/Running 상태, 내부·외부 웹 응답, /health, 이미지명·실행법·포트 기록.
- **목표 구조:** GitHub → iMac에서 linux/amd64 Docker 이미지 빌드 및 시험 → 검증된 이미지 전송 → 기존 OCI VM의 Docker 실행 → 외부 접속. 1GB VM에서 무거운 빌드는 하지 않는다.
- **로컬 시험 예시:** 기존 운영 80번 포트와 충돌하지 않는 별도 시험 포트를 사용한다.

```bash
docker build -t ai-cloud-lab:oci .
docker run --rm --name ai-cloud-lab-b31-verify -e PORT=8080 -p 127.0.0.1:18080:8080 ai-cloud-lab:oci
```

다른 터미널에서:

```bash
docker ps
docker logs ai-cloud-lab-b31-verify
curl -I http://127.0.0.1:18080/
curl -i http://127.0.0.1:18080/health
```

- **PASS 기준:** 실제 OCI 컨테이너 실행 및 외부 응답을 검증하고, docker ps의 실행 상태와 외부 접속 증빙 화면을 각각 남긴다(2장 이상). 기존 운영 Nginx를 무단 중지하지 않고 추가 유료 서버를 생성하지 않는다.
- **예상 답변:** “Dockerfile로 이미지를 재현하고 컨테이너의 수신 포트를 호스트와 연결합니다. 실행 상태 및 HTTP 응답을 확인하여 동일 환경에서 서비스가 동작함을 증명합니다.”
- **현재 상태:** 기존 ROADMAP의 로컬 Docker 이미지 빌드·실행, Nginx 및 /health 시험과 Playwright 18건 통과 기록이 있다. OCI 운영 서버의 컨테이너 배포와 외부 증빙은 별도 확인 전까지 부분 완료로 기록한다.

#### AWS와 OCI 기술 대응 관계

| AWS | OCI |
| --- | --- |
| VPC | VCN |
| EC2 | Compute Instance |
| Public/Private Subnet | Public/Private Subnet |
| Internet Gateway / Route Table | Internet Gateway / Route Table |
| Security Group | NSG / Security List |
| Network ACL | Security List 등 서브넷 보안 통제 (직접 1:1 대응 아님) |
| IAM | OCI IAM |
| EBS | Boot/Block Volume |
| Elastic IP | Reserved Public IP (현재 실제 IP 유형은 별도 확인) |
| ALB | Load Balancer |
| CloudWatch | Monitoring |
| Billing | Cost Analysis / Usage |
| ECR | Container Registry |

각 서비스의 역할은 유사하나 실제 적용 범위와 규칙, 가격 정책은 동일하지 않다.

#### 필수 제출물 및 최종 판정

| 제출물 | 포함 내용 | 저장 경로 |
| --- | --- | --- |
| 아키텍처 구성도 | VCN·서브넷·IGW·경로·VM·보안·요청 흐름 | [docs/architecture.pdf](docs/architecture.pdf) |
| 외부 접속 증빙 | 실제 URL·A/B 방식·화면·검증 시각·배포 커밋 | README.md, [docs/screenshots/](docs/screenshots/) |
| 트러블슈팅 보고서 | 증상·가설·검증·조치·결과·재발 방지 | [docs/troubleshooting.md](docs/troubleshooting.md) |
| 자원 정리 체크리스트 | 실제 자원 목록, 정리 상태·유지 사유·비용 근거 | [docs/cleanup-checklist.md](docs/cleanup-checklist.md) |

<details>
<summary>평가 준비 체크리스트 (필수 17개, 선택 보너스 2개)</summary>

- [ ] 1-1 네트워크 구성
- [ ] 1-2 SSH 및 Nginx 동작
- [ ] 1-3 보안 규칙과 SSH 지정 IP 제한
- [ ] 1-4 제품 외부 A/B 접속 검증
- [ ] 1-5 자원 정리
- [ ] 2-1 네트워크 흐름 설명
- [ ] 2-2 방화벽 최소화 설명
- [ ] 2-3 외부 검증 방식 설명
- [ ] 2-4 자원 추적·관리 설명
- [ ] 3-1 기본 경로와 IGW 이해
- [ ] 3-2 네트워크 보안과 IAM 이해
- [ ] 3-3 SSH/DB 전체 공개 위험 이해
- [ ] 3-4 가설과 검증 중심 장애 해결
- [ ] 4-1 외부 접속 장애 점검
- [ ] 4-2 IAM 최소 권한 문제 해결
- [ ] 4-3 서비스 확장 설명
- [ ] 4-4 비용 분석·정리 설명
- [ ] B01 HTTPS 실제 적용 및 검증 (선택)
- [ ] B02 Docker OCI 배포 및 검증 (선택)

자기 점검용 체크리스트이며, 체크 여부는 독립 평가 판정이 아니다.

</details>

필수 평가 17개와 필수 제출물 4개, 기존 P01~P06 및 세부 작업 28개를 유지한다. 선택 보너스 2개는 별도 판정하고 필수 미션 완료 조건에 새로 포함하지 않는다. 기본 B3-1 결과와 AI Cloud Lab 3D V2.0 품질 결과(실제 모바일 FPS 포함), 공식 AWS 평가의 OCI 대체 인정 여부는 각각 구분한다. 신규 유료 자원 생성, 기존 운영 서버 삭제, 무단 보안 정책 변경은 하지 않는다.

#### 운영 배포 후속 보고 (2026-12-11 10:39 KST)

배포 보고에는 배포 커밋 `8250908e9aad66d67367b3fac1975a6159ea3544`, 운영 URL http://129.225.173.242/, 외부 홈 HTTP 200 및 /health HTTP 200·OK 2바이트, 운영 Playwright 18/18 통과, P04 5/5 PASS, 전체 22/28 완료가 기록되어 있다. 운영 자원은 유지되며 최종 종료는 BLOCKED이다.

배포 후 A12 독립 평가 결과는 14 PASS·2 FAIL·1 BLOCKED다. 이후 Ubuntu SSH의 관리자 IP 제한을 적용했다. OCI 보안 규칙과 경로표·IAM 확인, 실제 휴대전화 30 FPS 측정, 배포 후 비용 집계와 자원 정리 인정 여부가 남아 있다. [OCI 평가표](EVALUATION-OCI.md)

#### AI 사전평가 후속 조치 및 운영 유지 결정 (2026-12-11)

사용자가 제공한 13:12:33 KST AI 사전평가 결과는 14/16 PASS(87.5%, 표시 88%)이며, 미충족 항목은 #3(SSH 접근 제한, 기존 1-3)과 #5(최소 5종 자원 정리, 기존 1-5)이다. 사전평가 16개와 저장소의 기존 평가 17개는 별도 기준으로 기록한다.

사용자 요청에 따라 현재 운영 서비스 및 기존 관리 접속을 유지한다. 두 항목의 원인 분석, 해결 방안 및 운영상 처리 방향은 확정하여 문서화했다. 이는 실제 설정 변경 또는 자원 삭제 완료와 구분한다.

| 항목 | 해결 방안 및 운영 유지 결정 | 조치 현황 |
| --- | --- | --- |
| #3 / 1-3 SSH 접근 제한 | 학교 안팎에서 공통으로 사용하는 승인된 관리자의 고정 공인 IPv4(`/32`)만 OCI와 Ubuntu에서 허용하고 등록된 공개키로 인증한다. | Ubuntu 제한 적용·영구 저장과 승인 주소의 신규 SSH 확인 완료. OCI 적용 규칙 및 허용 범위 밖의 차단 확인 대기 |
| #5 / 1-5 자원 정리 | VM·볼륨·공개 IP·IGW·VCN의 정리 순서와 의존성을 확인하고, 운영 유지 결정을 기록한다. 서비스 종료 승인이 있을 때 실제 정리를 수행하거나 평가자에게 운영 유지형 대체 평가 인정을 요청한다. | 정리 계획 및 유지 결정 문서화 완료 · 실제 삭제/반환 미실시 |

- Ubuntu SSH 제한은 기존 공개키 인증을 유지하며 적용했다. 사용자가 OCI에 관리자 IP를 반영했다고 전달했으며, 서브넷 보안 목록과 VNIC의 NSG에 적용되는 전체 수신 규칙 확인이 남아 있다.
- 운영 자원은 평가 점수만을 위해 삭제하지 않는다. 자원 정리 절차의 이해와 실제 정리 완료는 별개이며, 대체 인정은 평가자 확인이 필요하다.
- 사전평가 및 A12 판정은 평가 당시의 기록이다. Ubuntu 제한 적용 후 1-3의 현재 판정은 OCI 확인 대기(`BLOCKED`)이며, 운영 자원 삭제·반환 기준인 1-5는 `FAIL`이다.
- 상세 근거: [장애 대응 및 SSH 개선 방안](docs/troubleshooting.md), [자원 정리 및 운영 유지](docs/cleanup-checklist.md), [현행 평가표](EVALUATION-OCI.md).

### 로컬 실행

Node.js 24와 npm 11을 사용한다. P03에서 확인한 조합은 Node.js 24.23.0과 npm 11.21.3이다.

```bash
npm ci
npm run dev
```

기본 개발 주소는 `http://127.0.0.1:5173/`이다. 제품 빌드와 미리보기는 `npm run build` 및 `npm run preview`로 실행한다. 미리보기 기본 주소는 `http://127.0.0.1:4173/`이다. 첫 화면은 2D 학습관으로 열리며, 3D 모듈은 체험 시작 버튼을 누르면 로드된다.

공식 Playwright Chromium을 처음 사용하는 경우 `npx playwright install chromium`을 실행한다. `npm run check`로 TypeScript 검사, Vite 빌드와 자동 브라우저 시험을 실행한다. 기본 미리보기 시험에서는 /health UI의 오류 계약을 모의 응답으로 검증하며, Nginx 통합 시험은 다음 절차로 실행한다.

```bash
docker build -t ai-cloud-lab:b31-p03 .
docker run --rm --name ai-cloud-lab-b31-p03 -e PORT=8080 -p 127.0.0.1:18080:8080 ai-cloud-lab:b31-p03
```

다른 터미널에서 실제 HTTP와 브라우저 시험을 실행한다. 시험을 마치면 앞 터미널에서 Ctrl+C로 전용 컨테이너를 종료한다.

```bash
curl -i http://127.0.0.1:18080/
curl -i http://127.0.0.1:18080/health
P03_NGINX=1 P03_TEST_URL=http://127.0.0.1:18080 npm run test:e2e
```

Live Cloud Monitor는 버튼을 누른 뒤 같은 주소의 `GET /health`를 한 번 요청한다. 정상 응답은 HTTP 200, `text/plain`, 본문 `OK`다. 시뮬레이션 상태는 브라우저 안에서 계산하며 Nginx와 통신하지 않는다. [브라우저 캡처](docs/screenshots/) · [P03 검증 기록](ROADMAP.md#p03-실행-결과-2026-12-04-kst).

### 자산과 의존성

- 3D 장비·공간·표지, 2D 도식·아이콘은 프로젝트 소스로 제작했고 시스템 글꼴을 사용한다.
- 첫 화면의 [데이터센터 콘셉트 이미지](public/assets/data-center-hero.webp)는 2026-12-04 내장 ImageGen으로 생성했다. 입력은 어두운 남색 서버실 통로, 오른쪽 검은 서버 랙과 절제된 청록색 LED, 왼쪽 제목용 여백, 인물·문자·브랜드 없는 사진 구도였다. PNG 원본을 WebP로 인코딩했다. [OpenAI 콘텐츠 이용 조건](https://openai.com/policies/row-terms-of-use/).
- 납품 소스의 [npm CycloneDX SBOM](docs/sbom-npm.cdx.json), x86_64 베이스의 [공식 Nginx SPDX SBOM](docs/sbom-nginx-linux-amd64.spdx.json), 보안 패치 적용 후 실제 [런타임 APK SBOM](docs/sbom-runtime-apk.cdx.json), 공개 번들의 [제3자 라이선스 고지](public/THIRD-PARTY-NOTICES.txt)를 기록했다.

<details>
<summary>데이터센터 콘셉트 이미지 생성 프롬프트</summary>

> Generate an original photorealistic cinematic website hero background of a real-looking data center, wide landscape 3:2. Modern narrow aisle with banks of black 42U rack servers, realistic rack perforations, fine cool blue and teal status LEDs, structured brushed steel, subtle cool white ceiling strips, a few floor reflections but matte dark floor. Composition: the vanishing point at 72% of the horizontal width, high-interest illuminated servers on the entire right 57%, near left 43% fades into dark midnight navy near-black clean natural shadows for large overlaid white Korean title. Straight verticals, ground-level wide angle human eye height, atmospheric dark controlled industrial lighting, indigo navy palette with a little cold cyan. Professional architectural technology editorial photography, highly realistic and understated. No people, no wording, no branding, no graphics or overlays. The subject in the right 60% remains readable at 2.45:1 crop.

</details>

### OCI 배포 실행

[OCI 배포 안내](docs/OCI-DEPLOY.md) 및 `scripts/deploy-oci.sh`를 따른다. OCI VM에는 정적 파일만 배포하며 Nginx 설정은 `nginx/oci.conf`를 사용한다. 기존 Dockerfile은 로컬 재현 및 선택 보너스 실습에 유지한다. 실제 배포 전 무료 사용량·권한을 확인한다.

### 현재 상태 및 배포 정보

2026-12-11(KST) 사용자 제공 구축 기록과 iMac OrbStack Ubuntu의 SSH·curl·Chromium 검증 기준. 이전 Railway 작업 기록은 ROADMAP에 보존한다.

| 항목 | 상태 |
| --- | --- |
| OCI 계정/리전 | 무료 계층·무료 체험 확인. 홈 리전 Osaka(`ap-osaka-1`)의 기존 VM 한 대와 부트 볼륨 47 GB에 Always Free 표시 확인. 루트 외 저장소 사용량은 확인 대기 |
| VCN 및 Compute | `codyssey-vcn` 사용자 제공 기록, `codyssey-b3-1` SSH 및 VM 메타데이터 확인 |
| 서버 | AMD E2.1.Micro · Ubuntu 24.04.5 LTS · RAM 952 MiB |
| SSH와 HTTP 80 | SSH 성공, Nginx 1.24.0 active와 Ubuntu TCP 80 허용 확인 |
| SSH 22 | 2026-12-11 15:54:12 KST에 Ubuntu TCP 22를 승인된 고정 공인 IPv4 한 개(`/32`)로 제한하고 영구 저장했다. 승인 주소의 신규 공개키 SSH와 공개 홈·`/health`를 확인했다. 적용된 OCI 보안 목록·NSG는 확인 대기다. |
| 외부 A/B | [AI Cloud Lab 3D](http://129.225.173.242/) 홈 HTTP 200, [/health](http://129.225.173.242/health) HTTP 200 및 정확히 2바이트 `OK`. 2026-12-11 10:39:41 KST 배포 및 10:39:57 KST A12 독립 확인 |
| 운영 배포 커밋 | `8250908e9aad66d67367b3fac1975a6159ea3544` |
| 로컬 제품 | 로컬 Ubuntu Nginx에서 홈 HTTP 200, /health HTTP 200 및 본문 `OK` 2바이트. Playwright 18건 통과 |
| 운영 브라우저 | 공개 주소를 대상으로 Playwright 18건 통과. 모바일 에뮬레이션에서 기능 동작 확인, 실제 모바일 30 FPS 확인 대기 |
| OCI 평가 17개 및 공식 인정 | 독립 A12 검토 14 PASS · 2 FAIL · 1 BLOCKED. 공식 AWS 대체 인정 미확인 |
| 비용 분석 | 2026-12-01~11(UTC)에 표시된 서비스 비용 없음. 최근 사용분의 집계 반영과 체험 크레딧 잔액 확인 대기 |

오사카 VM의 Nginx가 공개 IPv4의 TCP 80에서 정적 빌드를 제공한다. 외부 검증 A는 Chromium에서 실제 제품 홈이 정상 로딩되는지 확인했고, B는 `GET /health`의 상태와 본문을 바이트 단위로 대조했다. [배포 전 외부 화면](docs/screenshots/oci-before-deploy.png)과 [로컬 초기 제품 화면](docs/screenshots/oci-local-product.jpg)은 비교 증빙이다. 이전 Railway 기준은 [MISSION-RAILWAY.md](MISSION-RAILWAY.md) 및 [EVALUATION-RAILWAY.md](EVALUATION-RAILWAY.md)에 보존한다.
