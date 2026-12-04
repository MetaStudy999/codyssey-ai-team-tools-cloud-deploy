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
| 클라우드 기초 | IaaS·PaaS·SaaS, AWS/Railway 비교 |
| 네트워크 | IP·DNS·PORT·Proxy·HTTP/HTTPS |
| 컨테이너 | 가상 머신·Docker·Nginx |
| 정보보호 | TLS·접근 제어·최소 권한·비밀정보 |
| 배포 실습 | GitHub → 이미지 빌드 → Railway → 인터넷 |
| 실감형 체험관 | 데이터센터 1개·6개 구역·3개 시나리오, 실제 /health |
| 프로젝트 소개 | B3-1·AI 전문팀·기술·실제 개발 결과 |

6개 구역: 서버실·네트워크실·정보보호·컨테이너·냉각·전력. 가이드 투어·자유 탐색·조감도·미니맵·장비 선택·대표 서버 분해도·가상 통신/보안/컨테이너 배포 실습을 제공한다. 가상 체험은 실제 인프라를 조작하지 않으며 실제 /health 요청은 버튼을 누를 때만 발생한다.

React·TypeScript·Vite·Three.js·R3F·Drei 및 Docker·Nginx 기반 웹 서비스 1개·복제본 1개로 구성한다. 3D는 방문자 브라우저에서 렌더링하며 GPU 서버를 사용하지 않는다. 2D와 실제 서버 상태는 3D와 독립 동작한다. 로그인·DB·챗봇·유료 API·관리자·결제·VR·다중 사용자·실제 디지털 트윈은 제외한다.

상세 설계와 품질 목표는 [ROADMAP.md](ROADMAP.md) 8장, 업무 분장은 [AI-TEAM.md](AI-TEAM.md)를 따른다. [3D-DESIGN.md](3D-DESIGN.md)는 공간 배치, 3D 그래픽·애니메이션, 접근성 및 성능 검증의 세부 기준이다. 8~10절의 디지털 트윈 상용화는 후속 기획으로 보존한다.

### 배포 플랫폼 전환 (AWS → Railway)

원본 미션은 AWS에서 VPC, EC2, Security Group, IAM 등을 구성하도록 요구한다. AWS 무료 서비스 이용 기간이 만료되어 이번 실습은 **Railway**로 전환한다. 사용자 정의 AWS 인프라를 직접 구축하는 실습과 Railway 관리형 배포의 차이는 문서와 평가 결과에 명시한다.

원본 AWS 미션 및 평가 기준은 보존한다. Railway 대체 수행은 학습자의 선택이며 코디세이 공식 평가에서 인정되는지는 별도로 확인해야 한다.

| 문서 | 용도 |
| --- | --- |
| [MISSION-RAILWAY.md](MISSION-RAILWAY.md) | **이번 개발 기준**: Railway 전용 요구사항 및 제출 결과물 |
| [EVALUATION-RAILWAY.md](EVALUATION-RAILWAY.md) | **이번 평가 기준**: AWS 변경 전·Railway 변경 후 17개 항목 비교, 확인 근거 및 판정 |
| [AI-TEAM.md](AI-TEAM.md) | **AI 전문팀 조직 V2.0**: 13개 역할, 3개 실무팀, P01~P06 및 완료 조건 |
| [ROADMAP.md](ROADMAP.md) | **최종 수행 로드맵 V2.0**: P01~P06, 학습 40시간, 세부 작업 및 증빙·완료 기준 |
| [3D-DESIGN.md](3D-DESIGN.md) | **3D 최종 설계**: 애니메이션·경량화·상용 라이선스 및 후속 디지털 트윈 기획 | 
| [MISSION.md](MISSION.md) | 기존 AWS 미션 요구사항 |
| [EVALUATION.md](EVALUATION.md) | 기존 AWS 평가 체크리스트 17개 |

### 개발 환경 및 수행 범위

| 항목 | 내용 |
| --- | --- |
| 로컬 개발 환경 | 학교 iMac OrbStack Ubuntu |
| 배포 플랫폼 | Railway |
| 웹사이트 | AI Cloud Lab 3D V2.0 — 8개 콘텐츠·6구역·3개 시나리오 및 실제 /health |
| 권장 구성 | React·TypeScript·Vite·Three.js·R3F·Drei, Docker·Nginx, GitHub 연동, 단일 서비스 |
| 외부 접근 | Railway 제공 HTTPS 도메인 |
| 비용 | 계정의 실제 무료 이용 범위 확인 후 수행, 추가 유료 사용은 별도 승인 |
| 원본 미션 | AWS / 40시간 / 필수 |

필수 기능 6개 영역, 결과물 4개, 대체 평가 기준 17개로 범위를 유지한다. 보너스 2개는 선택 사항이다. AWS 자원 생성 및 유료 전환은 이번 실습 범위에 포함하지 않는다.

### AI 전문팀 운영

총괄 M00과 전문가 A01~A12의 13개 역할을 기획·설계팀, 개발·배포팀, 운영·평가팀으로 구성한다. [AI-TEAM.md](AI-TEAM.md)의 6단계(P01~P06), 비용·보안 통제, 증빙 및 종료 기준을 따른다. 실제 작업자는 Codex 가용 한도에 맞추며 A12는 독립 평가를 담당한다.

### 최종 수행 로드맵

[ROADMAP.md](ROADMAP.md)를 기준으로 P01 개발 준비 → P02 설계 → P03 구현 → P04 Railway 실제 배포 → P05 시험·문서화 → P06 독립 평가·종료를 수행한다. 학습 시간은 2·4·12·8·10·4시간(총 40시간)으로 배분하며 실제 개발 진행률과 구분한다. 미션 요구사항과 평가 기준은 기존 Railway 문서를 우선한다. 기획 범위는 고정하며 무료 이용과 필요한 승인 확인 전에는 실제 배포를 시작하지 않는다.

기본 B3-1 완료와 V2.0 완성은 별도 판정한다. 3D 미완성으로 기본 미션 배포를 불필요하게 막지 않되 V2.0 전체 완료로 보고하지 않는다. 기존 평가 17개는 유지한다.

### 필수 제출 결과물

| 결과물 | 예정 경로 / 증빙 | 상태 |
| --- | --- | --- |
| 아키텍처 다이어그램 | docs/architecture.png 또는 PDF | 미작성 |
| 외부 접속 증빙 | README.md의 실제 URL 및 스크린샷 | 미검증 |
| 장애 해결 보고서 | docs/troubleshooting.md 또는 PDF | 미작성 |
| 리소스 정리 | docs/cleanup-checklist.md | 미작성 |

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

### 현재 상태 및 배포 정보

2026-12-04 기준 P01 개발 준비와 P02 설계는 각각 4/4를 완료했고 A12 독립 검토를 통과했다. P04 Railway 배포는 **BLOCKED (0/5)** 상태다. Railway 인증과 프로젝트 목록을 확인했고 P03 소스의 GitHub 반영을 승인받았다. 현재 무료 이용 범위와 전용 프로젝트 확인 또는 신규 생성 승인이 필요하다. [P04 실행 결과](ROADMAP.md#p04-실행-결과-2026-12-04-kst).

| 항목 | 상태 |
| --- | --- |
| Railway 미션 문서 | 작성 완료 |
| Railway 평가 비교 문서 | 작성 완료 (17개 항목, 미평가) |
| AI 전문팀 조직 설계 V2.0 | 작성 완료 (P02 실제 참여 M00·A12) |
| 최종 수행 로드맵 V2.0 | P01·P02 PASS, P03 결과는 ROADMAP 16장 참조 |
| AI Cloud Lab 3D 웹사이트 V2.0 | 8개 콘텐츠, 6개 체험 구역, 3개 실습, 실제 서버 모니터 구현 |
| 3D 그래픽·애니메이션 | WebGL 2 탐색·조감도·장비 선택·대표 서버 분해 및 2D 복구 확인 |
| AI Cloud Lab 3D V2.0 통합 검증 | OrbStack 컨테이너 및 iMac 실측. 모바일 실기 성능은 환경 미확보 |
| AWS 원본 문서·평가표 | 보존 |
| Railway 프로젝트/서비스 | 커넥터 인증 확인, B3-1 전용 프로젝트·환경·서비스 미확인 |
| 공개 URL 및 `/health` | 배포 차단으로 미확보 |
| 배포 소스 | 지정 GitHub 저장소의 `main`. 배포 직전에 제품 소스가 반영된 전체 SHA를 확인 |
| 배포 Git 커밋 및 ID | 미확보 |
| 외부 접속 검증 A/B | 공개 URL 미확보로 미실시. 로컬 접속은 위의 [로컬 실행](#로컬-실행) 참조 |
| Railway 대체 평가 17개 | 미실시 |
| 공식 AWS 평가의 대체 인정 | 미확인 |

실제 배포 후 URL, 검증 방식(A: 브라우저 / B: /health), 검증 시각, 배포 커밋, 증빙 이미지 및 자원 정리 상태를 기록한다. 증빙 없이 완료 또는 PASS를 선언하지 않는다.
