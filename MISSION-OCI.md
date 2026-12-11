# B3-1 — OCI 클라우드 배포 수행 기준

- 원본: [MISSION.md](MISSION.md), [EVALUATION.md](EVALUATION.md) (AWS 원본 보존)
- 이전 대체안: [MISSION-RAILWAY.md](MISSION-RAILWAY.md), [EVALUATION-RAILWAY.md](EVALUATION-RAILWAY.md) (이력 보존, 현행 기준 아님)
- 전환: 2026-12-11 사용자 결정, AWS → OCI. Railway는 신규 배포 대상에서 제외.
- 학습 시간 40시간, 필수 미션, P01~P06 및 기존 세부 작업 28개, M00+A01~A12, 평가 17개, 제출물 4개, 보너스 2개 유지.

## 1. 목적
OCI의 VCN, 서브넷, 인터넷 게이트웨이, 경로 테이블, 컴퓨트, 보안 목록 및 IAM을 이용해 기존 AI Cloud Lab 3D V2.0을 인터넷에 공개한다. AWS와 OCI의 대응 관계를 실습하고 플랫폼 차이를 설명한다. 공식 AWS 평가의 대체 인정은 평가자 확인 전까지 미확인이다.

## 2. 필수 제출물 (4개)
| 결과물 | 증빙 |
| --- | --- |
| 아키텍처 | docs/architecture.png 또는 PDF: 실제 OCI VCN, 공개 서브넷, IGW, 라우팅, VM, 보안 목록과 트래픽 흐름 |
| 외부 접속 | README의 실제 제품 URL, A/B 방식, 시각, 배포 커밋, 화면 1장 이상 |
| 장애 해결 | docs/troubleshooting.md 또는 PDF: 증상, 가설, 검증, 조치, 결과, 재발 방지 |
| 자원 정리 | docs/cleanup-checklist.md: 자원별 종료·삭제·보존 승인 및 확인 근거 |

## 3. 학습 목표 (5개)
1. VCN/서브넷/라우팅/IGW 및 외부 트래픽 흐름.
2. 보안 목록·NSG와 IAM의 차이 및 최소 권한.
3. 공개 IP, 방화벽, 서버 프로세스와 HTTP 통신.
4. 로그와 증상에 근거한 가설·검증·조치.
5. 과금 요인 및 자원 정리 순서.

## 4. 필수 기능 (6개)
### F01 네트워크
기존 codyssey-vcn(10.0.0.0/16), 퍼블릭 서브넷(10.0.0.0/24), 프라이빗 서브넷(10.0.1.0/24), IGW/NAT/서비스 게이트웨이 재사용. 퍼블릭 경로 0.0.0.0/0 → IGW 및 아웃바운드 통신을 실제 확인한다. 신규 VCN 생성 금지.

### F02 컴퓨트 및 웹 서버
기존 codyssey-b3-1 (VM.Standard.E2.1.Micro, AMD x86_64, 1GB RAM, Ubuntu 24.04.5 LTS, Nginx 1.24.0)을 재사용한다. iMac OrbStack에서 npm ci, 검사·빌드·시험을 수행하고 dist를 SSH/SCP 또는 rsync로 전달한다. 서버에서 Nginx 정적 파일과 SPA 경로, GET /health → HTTP 200, text/plain, OK를 구성한다. 기존 Dockerfile 및 로컬 Docker 검증은 유지하며 서버의 Docker 실행은 보너스 재현 또는 기존 요구 충족에 필요한 경우만 별도 확인한다. 1GB 서버에서 무거운 빌드를 수행하지 않는다. 배포 전 기존 파일·설정을 보존하고 nginx -t 후 reload 및 실패 시 롤백한다.

### F03 접근 제어
OCI 보안 목록·NSG와 Ubuntu iptables를 모두 확인한다. HTTP TCP 80은 공개, SSH TCP 22는 승인된 관리자 출발지 IP/CIDR만 허용한다. 관리자 출발지에서의 신규 접속과 허용 범위 밖에서의 차단을 시험한다. HTTPS 443은 인증서 구성 시 허용한다. 불필요한 포트, DB, 전체 포트 공개 금지. 현재 적용 상태와 판정은 [OCI 평가표](EVALUATION-OCI.md)를 따른다.

### F04 최소 권한
OCI IAM 사용자/그룹 또는 역할에 필요한 범위의 권한만 부여한다. 실제 IAM 실습 전 완료 선언 금지. SSH 개인키, API 서명키, 토큰은 로컬 보호 경로에 보관하고 공개 저장소·로그·채팅에 포함하지 않는다. 기존 MCP 관리자 승인 정책 유지.

### F05 외부 접속 A/B
A: 외부 브라우저에서 실제 제품 페이지 정상 표시, 또는 B: 외부에서 GET /health HTTP 200 및 고정 응답. 원본처럼 하나를 필수 증빙으로 선택한다. 가능하면 둘 다 확인한다. 서버 자체에서 공인 IP로 실행한 curl 200은 외부 클라이언트 검증을 대신하지 않는다. Nginx 기본 환영 페이지는 제품 배포 성공이 아니다.

### F06 운영·비용·정리
무료 계층 및 홈 리전 오사카의 실제 Always Free 사용량, 부트/블록 볼륨 합산 한도, 예상 비용과 실제 청구를 확인한다. 사용자 승인 없이 유료 전환, 추가 인스턴스·유료 자원·유료 API를 생성하지 않는다. 무료 자원 부족이나 회수 가능성을 기록하고 기존 Git 소스를 보존한다. 평가 증빙 확보 전 운영 서버를 삭제하지 않는다. 승인된 종료 시 인스턴스, 부트/블록 볼륨, 공개 IP, IGW, VCN/서브넷/경로 및 추가 게이트웨이를 의존성 순서로 정리하고 실제 비용을 확인한다.

## 5. 보너스 (2개, 선택)
- HTTPS: 보유 또는 무료 도메인과 인증서 연결, 유효성 검증. 비용 발생 시 진행 금지. HTTP 기본 미션과 별도 판정.
- Docker: 기존 Dockerfile, 이미지, 포트 매핑을 활용한 실행 재현, docker ps 및 외부 응답 2장 이상. 추가 서버 생성 금지.

## 6. AWS → OCI 대응
| AWS | OCI |
| --- | --- |
| VPC | VCN |
| Public Subnet / Route Table / IGW | Public Subnet / Route Table / Internet Gateway |
| EC2 | Compute Instance |
| Security Group | Security List / Network Security Group |
| IAM | IAM 사용자·그룹·정책 |
| EBS | Boot / Block Volume |
| Elastic IP | Reserved Public IP (현재 실제 유형 미확인) |
| ALB | Load Balancer (확장 개념 설명만) |
| Billing | Cost Analysis / Usage |

## 7. 기존 제품 범위와 상태
AI Cloud Lab 3D V2.0: 8개 콘텐츠, 6구역, 3개 시나리오, 2D 독립 실행 및 실제 /health 확인 유지. 신규 기능·단계·평가 추가 금지. 기존 3D 설계와 로컬 컨테이너 시험 유지. Railway 전용 교육 설명은 OCI 실제 VCN, 보안 목록, VM, Nginx 및 SSH 배포 설명으로 변경할 대상으로 기록한다.

2026-12-11 사용자 제공 화면/터미널 근거: 무료 계층 계정, 오사카 VCN 생성, AMD VM 실행, SSH 접속, Nginx 설치·localhost 200, OCI 및 Ubuntu TCP 80 허용, 서버 내부에서 공인 IP HTTP 200 확인. ARM A1 용량 부족으로 AMD 선택. 실제 제품 배포, 외부 클라이언트 확인, /health, SSH 출발지 제한, IAM 최소 권한, 실제 청구 및 최종 평가 미완료. SSH 개인키와 공인 IP는 승인된 운영 환경에서 관리하고 제품 공개 URL은 검증 후 README에 기록한다.

현행 평가: [EVALUATION-OCI.md](EVALUATION-OCI.md).
공식 자료: [OCI 무료 자원](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm), [OCI Compute](https://docs.oracle.com/en-us/iaas/Content/Compute/home.htm), [OCI Networking](https://docs.oracle.com/en-us/iaas/Content/Network/home.htm).
