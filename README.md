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
| 외부 접속 증빙 | [외부 배포 전 화면](docs/screenshots/oci-before-deploy.png), [로컬 제품 화면](docs/screenshots/oci-local-product.jpg) | 외부 제품 접속 증빙 대기 |
| 장애 해결 보고서 | [트러블슈팅 보고서](docs/troubleshooting.md) | 작성 완료 |
| 리소스 정리 | [정리 체크리스트](docs/cleanup-checklist.md) | 작성 완료, 사용자 지시에 따라 운영 자원 유지 |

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
| OCI 계정/리전 | 사용자가 Free 확인, VM 리전 Osaka 확인. 홈 리전과 계정 전체 사용량·비용 확인 대기 |
| VCN 및 Compute | `codyssey-vcn` 사용자 제공 기록, `codyssey-b3-1` SSH 및 VM 메타데이터 확인 |
| 서버 | AMD E2.1.Micro · Ubuntu 24.04.5 LTS · RAM 952 MiB |
| SSH와 HTTP 80 | SSH 성공, Nginx 1.24.0 active와 Ubuntu TCP 80 허용 확인 |
| SSH 22 | Ubuntu TCP 22 전체 IPv4 허용 상태 확인. 승인된 관리 IP 제한 및 재접속 검증 대기 |
| 외부 A/B | 2026-12-11 09:58 KST 독립 Chromium에서 홈 HTTP 200 및 제목 `Welcome to nginx!`, /health HTTP 404. 실제 제품의 공개 URL과 배포 SHA는 적용 후 확인 필요 |
| 로컬 제품 | 로컬 Ubuntu Nginx에서 홈 HTTP 200, /health HTTP 200 및 본문 `OK` 2바이트. Playwright 18건 통과 |
| OCI 평가 17개 및 공식 인정 | 독립 A12 검토 12 PASS · 3 FAIL · 2 BLOCKED. 공식 AWS 대체 인정 미확인 |
| 실제 비용 | 0원 목표. OCI Cost Analysis 및 계정 전체 부트·블록 사용량 확인 대기 |

제품 적용 후에는 외부 A 방식(실제 제품 브라우저 확인)과 B 방식(`GET /health`의 HTTP 200·`OK`)을 모두 기록한다. 이전 Railway 기준은 [MISSION-RAILWAY.md](MISSION-RAILWAY.md) 및 [EVALUATION-RAILWAY.md](EVALUATION-RAILWAY.md)에 보존한다.
