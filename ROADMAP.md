# B3-1 Cloud Deploy — OCI 미션 최종 수행 로드맵 V2.0

확정일: 2026-12-04  
상태: [16장의 OCI 전환 실행 결과](#oci-전환-실행-결과-2026-12-11-kst)를 따른다.

> **2026-12-11 플랫폼 전환:** AWS → OCI가 현행 기준이다. [MISSION-OCI.md](MISSION-OCI.md), [EVALUATION-OCI.md](EVALUATION-OCI.md)가 플랫폼 관련 기존 Railway 지침보다 우선한다. 기존 역할·작업 ID·단계·제품 기능·검증 범위는 유지한다. Railway 특화 설정과 과거 판정은 이력으로만 해석하며 OCI 완료 증빙으로 재사용하지 않는다. 실제 배포는 기존 오사카 AMD VM/Nginx를 재사용하고, iMac에서 빌드한 산출물을 SSH로 전송한다. 실제 제품 배포와 독립 평가 전에는 완료를 선언하지 않는다.

**현행 단계 적용:** P01-04 OCI 계정·무료 사용량 재확인; P02-01·04 OCI VCN/VM 설계와 AWS 대응 갱신; P03 기존 제품·Docker 시험 보존, OCI 관련 교육 문구와 Nginx 경로만 변경; P04-01~05 기존 VM/SSH/비용 확인, iMac 빌드·파일 전송·백업, Nginx 설정과 로그, 공개 IP/80 및 /health, 외부 A/B와 배포 커밋 검증; P05·P06은 기존 제출물 4개 및 OCI 평가 17개를 따른다. 기존 P01~P06 및 28개 작업 ID를 추가하지 않는다. HTTP A/B는 필수, HTTPS/Docker 추가 재현은 원본 기준 선택 보너스. 기존 Railway 전용 세부 본문/결과는 과거 설계·이력으로 보존한다.

## 1. 프로젝트 기본 정보

| 항목 | 내용 |
| --- | --- |
| 프로젝트 | Codyssey AI Team Tools Cloud Deploy |
| 미션 | B3-1 — 내가 만든 웹사이트를 인터넷에 올려 누구나 쓰게 하기 |
| 원본 / 이전 대체안 / 현행 플랫폼 | AWS / Railway / OCI |
| 전환 사유 | AWS 무료 서비스 이용 기간 만료 |
| 개발 환경 | 학교 iMac · OrbStack Ubuntu |
| 로컬 경로 | `~/workspaces/codyssey-ai-team-tools-cloud-deploy` |
| 프로젝트 ID | `tools.cloud-deploy` |
| 관리 도구 | ChatGPT · Codex · MCP |
| GitHub | https://github.com/MetaStudy999/codyssey-ai-team-tools-cloud-deploy |
| 학습 시간 | 원본 기준 40시간 |
| 개발 기준 | [MISSION-OCI.md](MISSION-OCI.md) |
| 평가 기준 | [EVALUATION-OCI.md](EVALUATION-OCI.md) |
| 조직 기준 | [AI-TEAM.md](AI-TEAM.md) |
| 비교 원본 | [MISSION.md](MISSION.md), [EVALUATION.md](EVALUATION.md) |

## 2. 최종 목표 및 고정 범위

기존 무료 OCI VM에서 실제 인터넷으로 접속할 수 있는 웹사이트를 운영하고, 네트워크, 정보보호, 배포, 장애 해결, 비용 관리에 관한 학습 및 평가 자료를 완성한다.

| 항목 | 고정 범위 |
| --- | ---: |
| AI 전문 역할 | 13 (M00 + A01~A12) |
| 전문 실무팀 | 3 |
| 개발 단계 | 6 (P01~P06) |
| 필수 기능 영역 | 6 (F01~F06) |
| 학습 목표 | 5 |
| 평가 항목 | 17 (5+4+4+4) |
| 필수 제출 결과물 | 4 |
| 선택 보너스 | 2 |
| 학습 시간 | 40시간 |
| 웹 서비스 및 복제본 | 각각 1 |
| 2D 콘텐츠 | 8 |
| 데이터센터 / 3D 구역 / 시나리오 | 1 / 6 / 3 |

원본 AWS 미션·평가와 이전 Railway 이력을 보존한다. OCI 자체 평가와 코디세이 공식 AWS 평가의 대체 인정은 별개다. 기존 OCI VM 한 대와 Nginx 서비스 한 개를 사용한다.

## 3. AI 전문팀 조직 및 책임

사용자(최종 의사결정·비용·중요 작업 승인) → ChatGPT(기획·요구사항·지시·결과 관리) → Codex M00(개발 총괄) → 3개 실무팀으로 운영한다.

| 역할 | 소속 및 핵심 책임 |
| --- | --- |
| M00 | 실감형 프로젝트 총괄: 범위·일정·실제 작업자·의존성 관리, 2D/3D 통합, 보고, A12 기반 B3-1과 V2.0의 별도 완료 판단 |
| A01 | 미션·실감형 교육: AWS/OCI 요구사항, RTM, 평가 17개·제출물 4개·학습 목표 5개, 콘텐츠 8개·시나리오 3개·확인 질문 |
| A02 | 클라우드·공간 설계: AWS 비교, 가상 데이터센터 1개·6구역·장비 배치·미니맵, 구성도·확장 설명 |
| A03 | 네트워크·통신 모형: DNS·HTTPS·Proxy·PORT, 데이터 이동·가상 포트 오류, 실제 외부 접속·통신 장애 |
| A04 | 정보보호·권한·저작권: 최소 권한·관리 포트·토큰·모의 보안 정책, 실제 인프라 조작 방지, 정보 노출·라이선스 검사 |
| A05 | 실감형 웹·UI/UX: React·TypeScript·Three.js·R3F, 2D·3D 탐색·가이드·미니맵·장비 상호작용·모바일·접근성 |
| A06 | 그래픽·컨테이너 엔지니어: 대표 모델·분해도·PBR·조명·렌더링·지연 로딩·최적화, Vite·Docker·Nginx·PORT·/health |
| A07 | OCI 배포·복구: 기존 VM 재사용, 승인된 정적 배포·외부 HTTP·실제 상태·로그·장애 해결 |
| A08 | Git·개발 자동화: 동기화·호환 안정 버전·잠금 파일·npm ci·CI/CD·배포 커밋·승인된 변경 |
| A09 | 비용·운영: 실제 무료 범위·CPU·메모리·3D 전송량·과금 위험, 단일 서비스·자원 정리·Billing |
| A10 | 그래픽·기능 시험: 2D/3D 실제 브라우저·장비·시나리오·FPS·전송량·모바일·WebGL 대체·Playwright·HTTP 증빙 |
| A11 | 콘텐츠·기술 문서: 한글/영문/약어·장비 도식·참고 자료·자산 출처·라이선스, README·구성도·장애·정리 문서·발표 |
| A12 | 독립 품질 평가: 기술 정확성·실감형 구현, 필수 기능 6개·제출물 4개·평가 17개, B3-1/V2.0/공식 AWS 인정 구분 |

상세 분장은 [AI-TEAM.md](AI-TEAM.md)를 따른다. 실제 작업자를 Codex 가용 한도 내에서 배정하고 실행하지 않은 작업자를 실행했다고 보고하지 않는다. A12는 평가 대상 구현과 분리한다.

## 4. 전체 개발 로드맵

| 단계 | 내용 | 학습 시간 | 비중 | 핵심 완료 조건 |
| --- | --- | ---: | ---: | --- |
| P01 | 미션 분석 및 개발 준비 | 2시간 | 5% | 저장소·Codex·OCI 계정 및 비용 조건 확인 |
| P02 | 클라우드 및 보안 설계 | 4시간 | 10% | 아키텍처·네트워크·접근 권한·실감형 공간 설계 확정 |
| P03 | 웹사이트 및 컨테이너 구현 | 12시간 | 30% | 로컬 2D/3D 구현·빌드 및 HTTP 정상 응답 |
| P04 | OCI 실제 배포 | 8시간 | 20% | 실제 공개 HTTP 및 제품·상태 경로 정상 응답 |
| P05 | 통합 시험 및 제출 자료 작성 | 10시간 | 25% | 실제 증빙·필수 제출물 4개·자원 정리 확인 |
| P06 | 독립 평가 및 최종 종료 | 4시간 | 10% | A12 독립 평가 17개 및 M00 완료 판단 |
| 합계 | 6단계 | 40시간 | 100% | 원본 미션 학습 시간 유지 |

학습 시간 배분은 제안된 학습 계획이며 Codex의 예상 실행 시간, 완료 예정 시각, 실제 진행률이 아니다.

## 5. 단계별 상세 실행 계획

아래 세부 작업 번호 28개는 6단계의 실행 순서를 관리하기 위한 것이며 새로운 미션 요구사항이나 평가 항목이 아니다.

### P01. 미션 분석 및 개발 준비

담당: M00 · A01 · A08 · A09

- [x] P01-01. GitHub 및 로컬 최신 상태 동기화. **PASS** · 기존 로컬 변경을 보존하고 `main`을 `dd88e82`까지 갱신. [동기화 기록](#p01-01-git-동기화-2026-12-11-kst).
- [x] P01-02. 미션·평가·조직·로드맵 문서 확인.
- [x] P01-03. Codex 작업자, Node.js 24 권장 환경, React/R3F/Three.js/Drei/Vite 호환성, Docker/Nginx/Playwright·WebGL 2 가용성 확인.
- [ ] P01-04. OCI 로그인·실제 무료 이용 범위, 사용량 및 비용 조건 확인. **BLOCKED** · SSH, 무료 계층·체험 상태, 오사카 홈 리전 및 배포 대상 VM·부트 볼륨의 Always Free 확인. 루트 외 저장소 사용량과 체험 크레딧 잔액 확인 대기.

완료 조건: 로컬·GitHub 일치와 실행 환경·비용 조건 확인. 무료 이용 또는 인증에 차단이 있는 경우 P01 전체를 PASS로 처리하지 않고 가능한 로컬 설계·구현은 진행하되 P04 배포는 BLOCKED로 유지한다.

### P02. 클라우드 및 보안 설계

주 담당은 작업별 A02, A03, A04, A01·A02이며 실제 설계는 M00, 독립 검증은 A12가 수행했다.

- [x] P02-01. OCI VCN·VM/Nginx 구조와 기존 가상 데이터센터 1개·6구역·장비 배치·실감형 UI/UX 설계. `PASS` (OCI 구성도, 3D-DESIGN 2·3·5·6절).
- [x] P02-02. 공개/비공개 네트워크·DNS·HTTPS·PORT, 가상 통신 및 컨테이너 시나리오 설계. `PASS` (7장, 8.6~8.7절, 3D-DESIGN 4절).
- [x] P02-03. 최소 권한·비밀정보 보호, 모의 보안 정책과 실제 인프라 분리, 자산 라이선스 설계. `PASS` (14장, 3D-DESIGN 2·7절).
- [x] P02-04. AWS와 OCI의 기술 대응 관계와 차이 정리. `PASS` (MISSION-OCI 6절).

완료 조건은 7~8장의 아키텍처·공간·UI 및 성능, 네트워크·모의실습·실제 상태, 14장의 보안·라이선스·비용, 10~11장의 AWS 비교·평가·증빙 설계 확정이다. 네 작업의 실제 설계 판정과 A12 검토를 16장에 기록한다.

### P03. 웹사이트 및 컨테이너 구현

담당: A05 · A06 · A08 / 지원: A10 · A11

- [x] P03-01. React·TypeScript 기반 AI Cloud Lab 3D의 8개 콘텐츠 및 독립 실행 가능한 2D 학습관 우선 구현(8장).
- [x] P03-02. 프리미엄 UI/UX, Three.js·R3F 6구역·탐색·장비 선택·대표 서버 분해도·미니맵·3개 시나리오, 반응형·2D 대체·최적화 구현.
- [x] P03-03. 안정 버전·package-lock.json 고정, Vite 정적 빌드·Docker 다단계 빌드·Nginx 설정.
- [x] P03-04. 환경 변수 PORT 및 /health 구현, 실제 요청 기반 서비스 체험(상태·응답 시간·오류 표시).
- [ ] P03-05. 로컬 빌드·실행·2D/3D 내부 기능·성능·호환성 시험 및 증빙(8.10절, 외부 시험 P04~P05). **BLOCKED** · 로컬 OCI Nginx Playwright 18건 통과, 실제 모바일 30 FPS 확인 대기. [2026-12-07 기록](#p03-05-로컬-실행-확인-2026-12-07-kst) · [2026-12-08 기록](#p03-05-로컬-실행-확인-2026-12-08-kst).

완료 조건: 독립 2D 학습관, / 및 /health HTTP 200/OK, 재현 가능한 Vite·Docker 빌드, V2.0의 3D 구현 및 기능 시험. 3D 미충족은 별도 기록하고 기본 미션 배포를 불필요하게 차단하지 않는다.

### P04. OCI 실제 배포

담당: A03 · A04 · A07 · A09 / 지원: A08 · A10

- [x] P04-01. 기존 VM·Nginx·SSH·OCI 무료 범위 확인. **PASS** · 기존 VM·부트 볼륨 상시 무료, SSH와 Nginx 정상 확인.
- [x] P04-02. 승인된 main 정적 빌드 산출물 백업·전송·적용. **PASS** · 기존 사이트 백업 및 검증 빌드 배포.
- [x] P04-03. 프로덕션 Nginx 설정 검사·reload·로그 및 복구 확인. **PASS** · 운영 설정 검사 및 reload 정상. 이전 사이트 백업 및 모의 롤백 검증.
- [x] P04-04. 공개 IP·TCP 80 및 실제 /health 확인. **PASS** · 공개 홈 HTTP 200, /health HTTP 200·`OK` 2바이트.
- [x] P04-05. 제품 외부 접속과 공개 URL·배포 SHA·검증 시각 확인. **PASS** · 2026-12-11 10:39:41 KST에 검증 완료, [외부 접속 기록](README.md#현재-상태-및-배포-정보).

완료 조건은 실제 인터넷의 공개 HTTP에서 제품 페이지와 /health 정상 응답 확인이다. 무료 범위를 확인할 수 없거나 초과하면 배포를 차단한다. HTTPS는 선택 보너스다.

### P05. 통합 시험 및 제출 자료 작성

담당: A09 · A10 · A11 / 지원: A07

- [x] P05-01. 실제 외부 접속 통합 시험(A: 브라우저 또는 B: /health 중 최소 1개). **PASS** · 외부 Chromium 제품 홈과 실제 /health 200·`OK` 확인.
- [ ] P05-02. Playwright 실제 2D/3D 화면·상호작용 캡처, FPS·전송량·모바일/2D 대체·자원 해제 확인 및 증빙. **BLOCKED** · 운영 Playwright 18건과 화면 캡처 완료. [실제 모바일 연결용 측정 방법](docs/OCI-DEPLOY.md#실제-android-chrome에서-3d-성능-확인-p05-02) 준비 후 기기 연결 및 30 FPS 실측 대기.
- [x] P05-03. 실제 또는 안전하게 통제된 장애 재현·가설·검증·조치·결과·재발 방지 기록. **PASS** · [장애 해결 보고서](docs/troubleshooting.md).
- [x] P05-04. 필수 제출물 4개 완성 및 평가 항목별 근거 연결. **PASS** · 실제 외부 접속 화면 및 링크, 구성도, 장애 보고서 및 자원 정리 체크리스트.
- [ ] P05-05. 증빙 보존 후 승인된 실습 자원 정리 및 Usage/Billing 확인. **FAIL** · 자원별 체크리스트와 운영 유지 결정 완료. 사용자 지시에 따라 운영 자원을 보존하며 삭제·반환 기준과 실비용 확인은 미충족.

완료 조건: 실제 접속·장애·비용 증빙 및 필수 제출물 4개를 확보한다. 접속 증빙을 확보하기 전에 서비스를 삭제하지 않는다. 종료 후 README의 URL 상태를 갱신한다. 평가를 위해 배포를 유지해야 할 경우 비용과 유지 기간의 별도 승인을 받으며 최종 정리 전에는 전체 완료로 처리하지 않는다.

### P06. 독립 평가 및 최종 종료

담당: M00 · A12 / 지원: A08

- [ ] P06-01. 필수 기능 6개 영역 충족 여부 확인. **BLOCKED** · OCI 경로표·SSH 제한·IAM·계정 전체 비용 확인 대기.
- [x] P06-02. OCI 평가 항목 17개 독립 판정. **PASS** · A12가 배포 후 14 PASS · 2 FAIL · 1 BLOCKED로 갱신.
- [x] P06-03. 필수 제출 결과물 4개 확인. **PASS** · 구성도, 공개 제품·상태 경로 증빙, 장애 보고서, 자원 정리 체크리스트.
- [x] P06-04. GitHub와 로컬 main 커밋 일치 확인. **PASS** · 제품의 운영 배포 SHA 확인은 P04-05에 기록한다.
- [ ] P06-05. B3-1 OCI 미션 및 AI Cloud Lab 3D V2.0의 최종 종료. **BLOCKED** · 두 목표의 필수 증빙 미충족. 공식 AWS 대체 인정 별도 확인.

완료 조건: A12 독립 평가 및 M00 완료 판단. 이미 확보한 증빙을 우선 사용하고 실패하거나 변경된 부분만 필요한 만큼 재검증한다. 공식 AWS 평가 대체 인정 여부는 별개로 보고한다.

## 6. 병렬 작업 및 협업 계획

| 담당 | P01 | P02 | P03 | P04 | P05 | P06 |
| --- | --- | --- | --- | --- | --- | --- |
| M00 총괄 | ● | ● | ● | ● | ● | ● |
| A01 미션 분석 | ● | ● | | | ● | |
| A02~A04 설계·보안 | | ● | | ● | | |
| A05~A06 개발 | | | ● | | | |
| A07 배포 | | | | ● | ● | |
| A08 Git 관리 | ● | | ● | ● | | ● |
| A09 비용·운영 | ● | | | ● | ● | |
| A10 시험·증빙 | | | ● | ● | ● | |
| A11 문서·발표 | | ● | ● | ● | ● | |
| A12 독립 평가 | | | | | | ● |

●는 참여 계획이며 실제 실행 상태가 아니다. M00은 담당 파일과 선후 의존성을 지정한다. 독립 작업은 병렬로 처리하되 동일 파일 동시 수정과 불필요한 동시 작업자 실행을 피한다. A10·A11은 개발 중에 시험과 문서 증빙을 확보한다.

## 7. 기술 아키텍처

```mermaid
flowchart TD
    C["VS Code Codex · M00 / 가용 전문 작업자"] --> L["학교 iMac · OrbStack Ubuntu · Node.js · Vite"]
    L --> G["GitHub · 지정 브랜치"]
    G --> B["Docker 다단계 빌드 · Vite dist"]
    B --> S["Railway 단일 웹 서비스 · Docker/Nginx"]
    U["인터넷 사용자"] -. "이름 해석" .-> D["DNS 리졸버"]
    U -->|"HTTPS 443"| P["공개 도메인 · Edge/Proxy · TLS 종료"]
    P -->|"대상 PORT"| S
    S --> W["React 정적 파일 · GLB/SVG 자산"]
    W --> L2["2D 학습관 · 8개 영역"]
    W --> R["3D 가상 데이터센터 · Three.js / R3F"]
    R --> GPU["WebGL 2 · 사용자 기기의 GPU"]
    S --> H["GET /health · HTTP 200 / OK"]
    S -.-> O["운영자용 Logs · Usage · Billing"]
    L -.-> T["curl · Playwright · 실제 증빙"]
```

이 그림은 P02 목표 구성도다. 브라우저는 먼저 DNS에서 공개 도메인의 주소 정보를 확인하고, 그 주소로 HTTPS를 연결한다. Railway Edge가 TLS를 처리하고 HTTP 요청을 B3-1 전용 환경의 웹 서비스로 전달한다. Nginx가 응답하면 Edge를 거쳐 브라우저로 돌아간다. 플랫폼의 HTTP 리다이렉션 동작, 실제 도메인, 리전 및 대상 포트는 P04에서 확인한다. [Railway 공개 네트워크](https://docs.railway.com/networking/public-networking), [도메인과 대상 포트](https://docs.railway.com/networking/domains/working-with-domains).

복제본 1개의 Nginx는 컨테이너에서 `0.0.0.0:$PORT`에 수신한다. P03-03·04에서 공식 이미지의 템플릿 치환 범위를 `PORT`로 제한하고 실행 시 `nginx -t`로 생성된 설정을 검증한다. 로컬 컨테이너에는 `PORT`와 루프백 호스트 포트를 지정한다. P04-04의 공개 도메인 대상 포트, 서비스의 `PORT` 및 배포 헬스 체크 `/health`는 같은 리스너를 가리킨다. 배포 헬스 체크는 새 배포의 준비 상태를 확인한다. 인증된 운영자는 Logs·Usage·Billing에 필요한 범위로 접근한다. 환경 내부 통신 경계의 용도는 문서로 설명하며 현재 구성에는 추가 내부 서비스나 관리용 TCP 공개를 두지 않는다. [Nginx 공식 이미지의 템플릿 처리](https://github.com/nginx/docker-nginx/blob/master/entrypoint/20-envsubst-on-templates.sh), [Railway 배포 헬스 체크](https://docs.railway.com/deployments/healthchecks), [Railway 비공개 네트워크](https://docs.railway.com/networking/private-networking).

2D 학습관과 Live Cloud Monitor는 기본 React 트리에 유지하고, 체험 시작 시 3D 장면 및 자산을 불러온다. 3D 전용 오류 경계와 2D 대체는 장면 로딩·렌더링 실패에도 학습관과 실제 상태 확인을 유지한다. 렌더링은 사용자 기기의 WebGL 2를 사용한다. VS Code Codex와 로컬 도구가 개발 경로이며 MCP 직접 연결은 선택적인 관리 경로다.

## 8. 웹사이트 개발 방향 — AI Cloud Lab 3D V2.0

[3D-DESIGN.md](3D-DESIGN.md) 2~7절을 3D 그래픽·AN01~AN07 애니메이션·경량화·상용 라이선스의 세부 구현 기준으로 적용한다. 기존 8개 콘텐츠·6개 구역·3개 시나리오·P01~P06·평가 17개를 유지한다. 같은 문서 8~10절의 실제 디지털 트윈 상용화 확장은 후속 기획이며 이번 미션의 실행 범위가 아니다.

### 8.1. 서비스 기획

| 항목 | 확정 내용 |
| --- | --- |
| 서비스명 | AI Cloud Lab 3D |
| 한글명 | 인공지능 실감형 클라우드 학습·체험관 |
| 슬로건 | 지식에서 경험으로, 경험에서 이해로 |
| 영문 | Learn · Build · Deploy · Experience |
| 대상 | AI·소프트웨어 학습자, 개발자, 일반 방문자 |
| 구성 | 2D 기술 학습관 + 3D 가상 데이터센터 + 교육용 실습 + 실제 클라우드 체험 |
| 운영 | 회원가입 없는 무료 공개 웹사이트 / B3-1 / Codyssey AI Team / Railway |
| 구현 | React·TypeScript·Vite·Three.js·React Three Fiber(R3F)·Drei / Docker·Nginx |

기존 8개 콘텐츠 영역을 유지하고 7번 체험관을 확장한다. 실제와 유사한 교육용 공간을 탐색하고 장비 내부 구조 및 데이터 통신을 경험한다. 실제 Railway 물리 시설의 복제나 실제 인프라 조작을 수행하는 디지털 트윈은 아니다.

### 8.2. 사이트맵 — 8개 영역

| 번호 | 메뉴 / ID | 주요 콘텐츠 |
| --- | --- | --- |
| 01 | 홈 / home | 브랜드, 학습 목표, 학습·3D 체험 시작 버튼 |
| 02 | 클라우드 기초 / cloud | IaaS·PaaS·SaaS, AWS와 Railway 비교 |
| 03 | 네트워크 / network | IP·DNS·PORT·HTTP/HTTPS·Proxy, 요청 및 응답 |
| 04 | 컨테이너 / container | VM·Docker 이미지·컨테이너·Nginx |
| 05 | 정보보호 / security | TLS·최소 권한·접근 제어·환경 변수·비밀정보 |
| 06 | 배포 실습 / deployment | GitHub → 이미지 빌드 → 컨테이너 실행 → Railway 공개 |
| 07 | 실감형 체험관 / demo | 3D 데이터센터 6구역·3개 시나리오·실제 /health·2D 대체 |
| 08 | 프로젝트 소개 / about | B3-1·전환 이유·AI 전문팀·실제 개발 결과·GitHub 안내 |

학습 내용은 한글·영문·약어, 개념, 필요성, 동작 원리, 도식·비교, 실제 적용 사례, 확인 질문, 공식 참고 자료의 순서로 구성한다. DNS 이름 해석, 가상 머신과 컨테이너의 차이, TLS/HTTPS 및 실제 플랫폼과 교육 모형의 차이를 정확하게 설명한다. 기존 앵커 이동과 2D 학습 기능을 유지한다.

`#home`에서 학습 시작 → `#cloud` 및 인접 학습 영역 → `#demo`로 이어진다. 메뉴와 앞·뒤 탐색은 위 ID의 앵커를 공유해 직접 링크와 브라우저 히스토리를 지원한다. 체험관에서 3D 시작과 2D 체험을 선택할 수 있으며, 실패 시에도 2D 구역도·실습과 Live Cloud Monitor를 바로 사용할 수 있다. 3D 종료는 `#demo`의 시작 버튼에 초점을 돌려주고 학습관 복귀는 진입 링크 또는 관련 기술 영역으로 이어진다.

### 8.3. 가상 데이터센터 — 1개 공간, 6개 구역

| ID | 구역 | 공간·장비·학습 |
| --- | --- | --- |
| Z01 | 서버실(Server Room) | 랙·슬롯·통풍구·LED, CPU·GPU·RAM·SSD·PSU·NIC의 역할, 대표 서버 1개 분해 및 복귀 |
| Z02 | 네트워크실(Network Room) | 라우터·스위치·패치 패널·광케이블·포트, 데이터 전달 경로 |
| Z03 | 정보보호 구역(Security Zone) | 물리 출입 통제와 논리 접근 제어의 차이, 모의 허용·차단 |
| Z04 | 컨테이너 구역(Container Zone) | Docker 이미지·실행 컨테이너·Nginx 논리 계층을 시각화 |
| Z05 | 냉각 설비(Cooling System) | 냉각 장치와 통풍 설비, 찬 공기(파랑)·뜨거운 공기(주황)의 흐름 |
| Z06 | 전력 설비(Power System) | 무정전 전원 공급 장치(UPS), 전원 분배 장치(PDU), 비상 전력 원리 |

개념 배치도(실제 시설 도면 아님):

```text
┌──────────────────────────────────────────┐
│ Z01 서버실    │ 중앙 통로 │ Z02 네트워크실│
│ Z03 정보보호  │ 중앙 통로 │ Z04 컨테이너 │
│ Z05 냉각 설비 │ 중앙 통로 │ Z06 전력 설비│
│               │ 입구/복귀 │              │
└──────────────────────────────────────────┘
```

실제와 유사한 공간 비율, 랙과 장비 배치, 바닥·천장·통로·안내 표지, 금속·유리·플라스틱 재질, 자연스러운 조명·부드러운 그림자, 정돈된 케이블과 서버 LED를 구현한다. 과도한 네온·후처리를 피하고 물리 기반 렌더링(PBR)과 가벼운 모델을 우선한다. 대표 서버 1개의 주요 부품을 분해도(Exploded View)로 표현한다. 냉각·전력은 가벼운 교육 콘텐츠이며 정밀 물리 시뮬레이션은 제외한다.

### 8.4. 프리미엄 UI/UX 및 디자인 시스템

| 요소 | 구현 방향 |
| --- | --- |
| 브랜드·메인 | AI CLOUD LAB 3D / CODYSSEY AI TEAM / 클라우드의 세계를 직접 탐험하다 |
| 색상 | 배경 #090F1C, 카드 #111B2C, 브랜드 #6366F1, 선택 #A5B4FC, 글자 #F8FAFC, 보조 #AAB6CB |
| 상태 표현 | 실제 정상 상태에만 녹색 계열을 사용하고 문자·아이콘을 병행 |
| 데스크톱 | 최대 콘텐츠 너비 1280px 권장, 넓은 3D 화면·우측 장비 정보창 |
| 태블릿·모바일 | 반응형 화면, 하단 정보창, 터치 조작, 작은 화면 1열 |
| 시각 요소 | 직접 제작한 SVG, 일관된 선형 아이콘, 사실적 공간·재질 |
| 가독성 | 한글 시스템 글꼴, 본문 16px 권장, 여백 4·8·16·24·32·48px, 카드 반경 12~16px |
| 접근성 | WCAG 2.2 AA 설계 목표, 의미 구조·키보드·포커스·명암 대비·움직임 감소 |
| 전환 | 부드러운 선택형 이동; 강제 카메라 이동·자동 재생 금지 |

본문 16px 이상과 실제 선택·실습 상태의 텍스트·아이콘을 기본으로 한다. `#6366F1`은 브랜드 강조에 사용하고, 주요 버튼은 `#A5B4FC` 바탕에 `#090F1C` 글자로 표시한다. 키보드 포커스 표시, 일반 텍스트 4.5:1 대비, 24×24 CSS px 이상 조작 대상과 모바일 터치 여유를 시험한다. 실제 정상 상태는 녹색 및 텍스트로 나타내며 교육용 상태에는 가상 표시와 별도의 아이콘을 사용한다. [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

목표 화면(실제 실행 화면 아님):

```text
AI Cloud Lab 3D | 홈 · 기술 학습 · 3D 체험관 · 배포 · 소개
EXPLORE THE CLOUD
클라우드의 세계를 직접 탐험하다.
[3D 체험 시작] [기술 학습하기]   [데이터센터 대표 그래픽]
[클라우드][네트워크][컨테이너][정보보호][배포][체험]

EXPLORER | 가이드 투어 / 자유 탐색 / 조감도   [전체화면] [종료]
┌──────────────────────┬────────────────────┐
│ 3D 데이터센터        │ 장비 상세 정보     │
│ 서버 랙·네트워크     │ CPU/GPU/RAM/SSD    │
│ [미니맵][현재 구역]  │ [내부 구조 체험]   │
│ [시점 초기화]        │ [확인 질문]        │
└──────────────────────┴────────────────────┘
[그래픽 설정][이동 중지][2D 대체 학습]
교육용 가상 환경 · 실제 인프라 조작 없음

LIVE CLOUD MONITOR (실제 요청)
상태 / HTTP 코드 / 응답 시간 / HTTPS / 응답 본문 / 확인 시각
[서버 상태 확인하기]
```

### 8.5. 탐색 및 장비 상호작용

| 기능 | 구현 기준 |
| --- | --- |
| 가이드 투어 | 사용자가 시작을 선택하면 6구역 순서대로 안내, 정지·다음 구역 |
| 자유 탐색 | 1인칭 시점, WASD·방향키·마우스·모바일 터치, 조작 안내 |
| 전체 조감도 | 공간 전체 배치·구역 선택 |
| 미니맵·빠른 이동 | 현재 위치·방향·구역 표시, 선택 시 구역으로 이동 |
| 장비 선택·확대 | 클릭/터치, 강조, 정보창·용어·확인 질문 |
| 분해도 | 대표 서버의 CPU·GPU·RAM·SSD·PSU·NIC 분해 및 복귀 |
| 충돌 처리 | 간단한 경계/충돌 상자로 벽·장비 통과 방지 |
| 시점·전체 화면 | 카메라 초기화, 전체 화면 전환 및 종료 |
| 그래픽 설정 | 저품질·표준·고품질, 기기 성능에 맞게 조절 |
| 2D 대체 | 미지원 기기·오류·사용자 선택 시 구역도·동일 핵심 학습 |

사용자 동의 후 가이드 이동을 시작하고 언제든 중지·초기화·종료할 수 있게 한다. 포인터 잠금은 사용자 동작에 한하며 쉽게 해제한다. 키보드 조작이 어려운 이용자도 구역 선택과 2D 학습으로 핵심 내용을 이용할 수 있다.

### 8.6. 핵심 실습 시나리오 — 3개

| ID | 시나리오 | 체험 |
| --- | --- | --- |
| S01 | 네트워크 데이터 이동 | DNS 이름 해석 → HTTPS 연결 → Railway Edge/Proxy → 대상 PORT → Nginx → 응답. 빛으로 요청·응답을 표시하고 잘못된 대상 포트의 가상 실패·해결을 체험 |
| S02 | 접근 제어·정보보호 | HTTPS 전용 교육용 정책에서 443 허용, 80/22 차단의 모형. 실제 Railway의 HTTP 리다이렉션·방화벽 동작으로 단정하지 않음 |
| S03 | 컨테이너 배포 | 소스코드 → Docker 이미지 빌드 → 컨테이너 실행 → Nginx → Railway 공개 서비스 |

각 시나리오에 시작·단계 설명·정지·초기화를 제공한다. 모두 브라우저에서 실행되는 교육용 모의실험이다. 실제 패킷 추적, 외부 임의 URL 요청, 포트 검사, 인프라 설정·권한·자원 변경은 발생하지 않는다. 모의 상태와 실제 서비스 측정값을 명확하게 구분한다.

구역·단계·모의 오류·초기화·2D 공유 상태의 구현 계약은 [3D-DESIGN.md](3D-DESIGN.md) 3~4절을 따른다. `src/simulations/`는 단계 데이터와 UI 이벤트만 처리한다.

### 8.7. 실제 클라우드 서비스 체험 (Live Cloud Monitor)

- 초기 상태는 확인 전이다. 임의의 정상 상태·시간·수치를 표시하지 않는다.
- 버튼 클릭 시 동일 출처의 `/health`에 GET 1회 요청한다. `cache: 'no-store'`, `redirect: 'error'`를 사용하고 요청이 끝날 때까지 중복 클릭을 막는다. 자동 폴링·백그라운드 반복 요청은 금지한다.
- HTTP 코드·응답 본문·정상/실패·브라우저 기준 요청 시작부터 본문 수신까지의 실제 시간(performance.now())·현재 페이지 HTTPS 여부·요청 완료 시각을 표시한다.
- HTTP 200 및 고정 응답 `OK`일 때만 정상으로 표시한다. 200/본문 불일치와 200 외 응답에는 실제 코드를 남기고 안내 문구를 표시한다. 예상 밖의 본문은 공개 UI에 표시하지 않는다. 연결 실패와 시간 초과는 별도 상태로 표시한다. `AbortController`로 본문 수신까지 10초 제한을 적용하고, 창을 벗어나 컴포넌트가 해제되면 요청과 타이머를 취소한다. 재시도는 새 버튼 클릭으로 시작한다.
- 요청 시간은 서버 내부 처리 시간만을 뜻하지 않는다. HTTPS 여부는 전체 인증서·보안 적합성 검증과 다르다. Railway 배포용 헬스 체크와 외부 실제 요청도 구분한다.
- Nginx는 정확한 `/health`에 `text/plain`, `Cache-Control: no-store`, 고정 본문 `OK`를 반환한다. 정적 앱 진입점과 분리하고, 없는 자산·경로는 404를 반환한다. UI는 고정 본문을 안전한 텍스트로 표시하고 3D 실패 시에도 독립적으로 동작한다.

### 8.8. 기술 스택

| 기술 후보 | 목적 및 호환 근거 | 라이선스와 적용 |
| --- | --- | --- |
| Node.js 24 LTS · npm 11 | 빌드 런타임. 이번 Codex 환경은 Node `24.23.0`과 npm `11.21.3`을 확인했다. | Node.js MIT 기반, npm CLI Artistic-2.0. P03-03에서 호스트와 빌드 이미지의 버전 및 포함 구성의 라이선스를 기록한다. [Node.js 릴리스](https://nodejs.org/en/about/previous-releases), [Node.js 라이선스](https://github.com/nodejs/node/blob/v24.x/LICENSE), [npm CLI 라이선스](https://github.com/npm/cli/blob/v11.21.3/LICENSE). |
| React · React DOM `19.3.1` | 2D UI와 DOM 렌더링. React DOM의 React peer `^19.3.1`을 같은 패치로 충족한다. | MIT. P03-01부터 적용하고 타입은 19 계열로 맞춘다. [React DOM 패키지](https://github.com/facebook/react/blob/v19.3.1/packages/react-dom/package.json). |
| TypeScript `5.9.3` · Vite `8.4.1` · React 플러그인 `6.0.4` | 타입 검사와 정적 빌드. Vite와 플러그인의 Node 요구 범위에 Node 24가 포함되며, 플러그인 peer는 Vite `^8.0.0`이다. | Apache-2.0·MIT·MIT. P03-03에서 타입 검사와 Vite 빌드를 각각 실행한다. [TypeScript 패키지](https://github.com/microsoft/TypeScript/blob/v5.9.3/package.json), [Vite 패키지](https://github.com/vitejs/vite/blob/v8.4.1/packages/vite/package.json), [React 플러그인 패키지](https://github.com/vitejs/vite-plugin-react/blob/plugin-react%406.0.4/packages/plugin-react/package.json). |
| Three.js `0.180.0` · R3F `9.8.2` · Drei `10.7.8` | WebGL 2 렌더링·React 장면·카메라 도구. R3F 릴리스 태그의 peer는 React·React DOM `>=19 <19.4`, Three `>=0.156`이다. Drei는 React·React DOM `^19`, R3F `^9.0.0`, Three `>=0.159`를 요구한다. | 모두 MIT. P03-02에서 Three 타입을 같은 리비전 계열로 맞추고 3D 경계 내부에서만 로딩한다. [Three.js r180](https://github.com/mrdoob/three.js/tree/r180), [R3F 릴리스](https://github.com/pmndrs/react-three-fiber/releases/tag/v9.8.2), [R3F 호환 조건](https://github.com/pmndrs/react-three-fiber/blob/v9.8.2/packages/fiber/package.json), [Drei 릴리스](https://github.com/pmndrs/drei/releases/tag/v10.7.8), [Drei 호환 조건](https://github.com/pmndrs/drei/blob/v10.7.8/package.json). |
| WebGL 2 · GLB/glTF 2.0 · HTML/CSS/SVG · Blender 선택 | 브라우저 그래픽, 모델 형식, 자체 도식. 코드 기반 모델부터 구현하고 필요한 복합 모델은 저용량 GLB로 제작한다. | 표준 형식과 개별 자산 이용 조건을 구분한다. Blender는 GPL 로컬 제작 도구로 필요 시 사용한다. P03-02에서 자체 모델·도식과 시스템 글꼴을 기본으로 한다. [glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), [Blender 라이선스](https://www.blender.org/about/license/). |
| Docker 다단계 · `node:24-bookworm-slim` · `nginx:1.30-alpine` | P03-03에서 빌드 이미지가 `npm ci`와 Vite 빌드를 수행하고 런타임에는 산출물과 Nginx 설정만 복사한다. P03-04에서 `PORT`와 고정 `/health`를 연결한다. | Nginx BSD-2-Clause. P03에서 공식 이미지의 실제 태그·플랫폼·다이제스트, OS 패키지와 포함 라이선스를 기록한다. [Docker 다단계 빌드](https://docs.docker.com/build/building/multi-stage/), [Node 공식 이미지](https://hub.docker.com/_/node), [Nginx 공식 이미지](https://hub.docker.com/_/nginx), [Nginx 라이선스](https://nginx.org/LICENSE). |
| Playwright Test `1.64.1` · curl | Node 24가 Playwright Test 패키지의 `>=20` 조건을 충족한다. 브라우저용 실행 파일·OS 의존성과 실제 GPU는 P03-05에서 확인한다. | Playwright Apache-2.0, 개발·시험 의존성. P03-05·P05-02에서 브라우저 시험, P03-04·P04-05에서 curl HTTP 검증에 적용한다. [Playwright Test 패키지](https://github.com/microsoft/playwright/blob/v1.64.1/packages/playwright-test/package.json), [Playwright 설치 요건](https://playwright.dev/docs/intro). |

P01-03 후보를 재사용하고 Vite React 플러그인과 런타임 이미지 후보를 연결했다. P03-03에서 선정한 패치의 보안 공지, 실제 레지스트리의 peer·전이 의존성 및 실행 플랫폼을 확인한 뒤 `package.json`, `package-lock.json` 및 이미지 다이제스트를 고정한다. `npm ci`·타입 검사·빌드로 실제 조합을 검증하고 필요 시 지원 범위 안에서 후보를 조정한다.

### 8.9. 그래픽·성능·안정성

| 항목 | 개발 목표 및 구현 |
| --- | --- |
| PC FPS | 60 FPS 목표 |
| 모바일 FPS | 30 FPS 목표 |
| 초기 2D | 3D 모델·렌더러 다운로드 없이 표시 |
| 기본 체험 자산 | 압축 전송량 5~10MB 이내 목표 |
| 지연 로딩(Lazy Loading) | 3D 진입 시 동적 모듈과 모델 로딩 |
| 반복 장비 | 인스턴스 렌더링(Instanced Rendering), 재질·기하 재사용 |
| 정밀도·조명 | 거리별 LOD, 사전 계산 조명, 저용량 텍스처, 과도한 후처리·그림자 제한 |
| 화면 갱신 | 필요 시 렌더링, 이동·애니메이션 동안 갱신하고 정지 시 최소화 |
| 기기 대응 | 해상도·그래픽 품질 조절, WebGL 2 미지원·컨텍스트 손실 시 2D 대체 |
| 자원 해제 | 종료 시 GPU 자원·이벤트·타이머·애니메이션 정리, 공유 자원 사용 상태 고려 |
| 비용 | 모델 전송량 관리, 단일 서비스·복제본, GPU 서버 미사용 |

성능 수치는 실측값이나 보장이 아니다. A10은 학교 iMac 및 이용 가능한 실제 모바일 브라우저에서 기기·브라우저·그래픽 설정·측정 방법·FPS·전송량을 기록한다. 모바일 미확보·소프트웨어 렌더링 등 검증 제한은 명시한다. 목표 미달 시 그래픽 품질 조절 및 영향 범위만 재시험한다.

### 8.10. 내부 품질 시험 — 기존 P03~P05에서 수행

| 시험 영역 | 성공 기준 |
| --- | --- |
| 2D 학습관 | 8개 콘텐츠, 메뉴·설명·참고 링크 정상 |
| 3D 공간 | 1개 데이터센터·6구역·대표 장비 실제 표시 |
| 탐색 | 가이드·자유·조감도·이동·충돌·미니맵·초기화 |
| 상호작용 | 장비 클릭/터치·확대·설명·종료 |
| 서버 내부 | 대표 서버 분해·복귀 정상 |
| 시뮬레이션 | S01~S03 시작·단계·결과·실패 모형·초기화 |
| 모바일 | 터치·반응형 화면·정보창 |
| 접근성 | 키보드·포커스·움직임 감소·2D 대체 |
| 성능 | 실제 FPS·압축 전송량·가능한 메모리 측정·환경 기록 |
| 안정성 | 반복 진입·종료 자원 해제, WebGL 오류 복귀 |
| 실제 서비스 | 외부 HTTPS 및 실제 /health 200/OK·실측·오류 구분 |
| 보안 | 운영정보·토큰·비밀정보 미노출, 모의실험의 실제 조작 없음 |
| 저작권 | 모델·텍스처·아이콘·코드 출처 및 이용·재배포 조건 확인 |

기존 Playwright·curl 시험과 실제 스크린샷·로그를 활용한다. 3D 시안이나 모의 캡처를 실제 실행 증빙으로 사용하지 않는다. A12는 구현 작업과 분리하여 독립 검증한다. 공식 미션 대체 평가 17개는 그대로 유지한다.

| 설계 기준 | 구현·검증 작업 / 책임 역할 | 시험·완료 근거 | 차단 조건 |
| --- | --- | --- | --- |
| 2D·8개 앵커·반응형 | P03-01 A01·A05·A11, P03-05 A10 | Playwright에서 8개 메뉴·직접 링크·키보드·폭별 배치와 2D 첫 진입의 3D 요청 0건을 확인한다. 테스트 결과·네트워크 기록을 남긴다. | 실행 환경 또는 브라우저 미확보 |
| 6구역·탐색·품질·분해도 | P03-02 A02·A05·A06, P03-05·P05-02 A10 | 실제 WebGL 2로 구역·장비·가이드·충돌·미니맵·분해·복귀와 키보드·터치 조작을 확인한다. 캡처·Playwright 결과를 기록한다. | WebGL 2·기기 미확보 시 해당 실기 검증 보류 |
| S01~S03 및 실제 서비스 격리 | P03-02 A01·A03·A04·A05·A06, P03-05 A10 | 정상·일시정지·재개·모의 오류·초기화와 동일한 2D 단계 내용을 확인한다. 브라우저 네트워크 기록에서 모의 제어가 실제 상태 요청·관리 호출을 만들지 않음을 확인한다. | 장면 미가용 시 3D만 보류하며 2D 모의실습은 검증 가능 |
| 의존성·Vite·Docker·Nginx | P03-03 A06·A08, P03-05 A10 | 고정 버전·이미지로 `npm ci`, 타입 검사, Vite 빌드 및 Docker 빌드·실행을 통과한다. 설정 검증·실행 로그와 사용 다이제스트를 남긴다. | 레지스트리 접근, Node 환경 또는 Docker 엔진·이미지 미확보 |
| 실제 `/health` | P03-04 A05·A06, P03-05 A10, P04-04·05 A03·A07 | 로컬 컨테이너의 `/`와 `/health`, 단일 클릭당 GET 1회, 연속 클릭, 200/본문 불일치·비정상 HTTP·연결 실패·10초 제한, 3D 장애 중 독립 동작을 curl·Playwright로 확인한다. 외부에서는 승인된 공개 HTTPS에서 응답을 기록한다. | 로컬 컨테이너·브라우저 또는 외부 배포 미확보에 따라 해당 검증 보류 |
| FPS·전송량·오류·자원 해제 | P03-05·P05-02 A05·A06·A09·A10 | 3D-DESIGN 6절에 따라 FPS·전송량·WebGL 실패/손실·로딩 실패·2D 전환·반복 종료를 확인한다. 실제 기기 조건과 측정·프로파일·캡처를 남긴다. | 실제 GPU/모바일 미확보 시 성능 실측 보류. 에뮬레이션으로 기능 확인 가능 |
| 공개·보안·비용·라이선스 | P03-03~05 A04·A06·A08·A10, P04-01~05 A03·A04·A07·A09, P05-04·05 A04·A09·A11 | 7장·14장 기준을 소스·컨테이너·설정·Usage/Billing으로 확인한다. 실제 공개 URL·HTTPS 응답·노출 설정, 의존성·SBOM·고지·자산 출처와 정리 증빙을 남긴다. | 계정 무료 범위·승인·실제 공개 환경 미확보 또는 필요한 라이선스 근거 미확보 |
| 기존 제출물·평가 | P05-04 A02·A07·A10·A11, P06 A12·M00 | 10~11장의 17개 항목 및 네 제출물을 실제 증빙과 연결한다. A12 독립 검증과 M00 최종 판정을 기록한다. | 필수 근거 또는 독립 평가자 미확보 |

### 8.11. 책임·우선순위·비용 및 범위 통제

M00 통합, A01 교육·시나리오, A02 공간·장비 배치·미니맵, A03 통신 모형, A04 보안·라이선스, A05 3D·UI/UX, A06 모델·재질·조명·렌더링·빌드, A07 배포, A08 Git·자동화, A09 비용·전송량, A10 품질 시험, A11 콘텐츠·문서, A12 독립 평가. 상세 분장은 AI-TEAM.md를 따른다.

우선순위: 1) 독립 실행 가능한 2D 학습관·웹 서버·기본 미션 기능 2) 3D 공간·6구역·탐색·장비 선택 3) 대표 서버 분해도·3개 시나리오·미니맵·재질·조명·최적화. 3D 기능 장애가 기본 B3-1 배포까지 막지 않도록 분리한다. 단, 3D 미완성 상태에서 V2.0 완료를 선언하지 않는다.

자체 제작 모델 우선, 외부 모델·텍스처·아이콘·코드는 상업적 이용 및 재배포 조건을 확인하고 실제 파일/기술 문서에 출처·라이선스를 기록한다. 비공개 저장소 정보 및 실제 인프라·운영 인증정보는 노출하지 않는다. 무료 사용 범위와 필요한 승인 확인 후 배포한다.

GPU 서버, 유료 AI/3D API, 로그인·회원가입, DB, 관리자 시스템, AI 챗봇, 결제, VR, 다중 사용자 메타버스, 실제 디지털 트윈, 정밀 물리 시뮬레이션, 신규 AWS 자원은 제외한다.

콘텐츠 8개, 데이터센터 1개, 구역 6개, 시나리오 3개, 전문 역할 13개, 실무팀 3개, P01~P06 6단계·세부 작업 28개, 학습 40시간, 필수 기능 6개, 학습 목표 5개, 평가 17개, 제출물 4개, 선택 보너스 2개, 웹 서비스·복제본 각 1개로 범위를 고정한다.

## 9. 필수 기능 요구사항 관리

| ID | 기능 | 구현 내용 | 담당 |
| --- | --- | --- | --- |
| F01 | 네트워크 | 프로젝트·환경·공개 도메인·PORT | A02, A03 |
| F02 | 웹 서버 | Docker·Nginx·웹사이트·헬스 체크 | A05, A06 |
| F03 | 접근 제어 | HTTPS·불필요한 관리 포트 미공개 | A03, A04 |
| F04 | 최소 권한 | 프로젝트 권한 및 토큰 보호 | A04, A07 |
| F05 | 외부 접속 | 실제 공개 URL 및 정상 응답 | A07, A10 |
| F06 | 운영 안정성 | 비용 통제 및 실습 자원 정리 | A09 |

세부 요구사항은 MISSION-RAILWAY.md를 우선한다.

## 10. 평가 기준 및 증빙 추적

아래는 요구사항 추적표(RTM, Requirements Traceability Matrix)의 요약이다. 판정은 EVALUATION-RAILWAY.md의 AWS 변경 전·Railway 변경 후 기준을 그대로 사용한다. 개발과 동시에 근거를 확보하고 기존 평가 문서에 실제 증빙 경로를 연결한다. 별도 평가 시스템을 개발하지 않는다.

| 평가 번호 | Railway 평가 요약 | 증빙 수집 작업 및 근거 |
| --- | --- | --- |
| 1-1 | 프로젝트·네트워크 구성 | P04-01·04 실제 설정, P05-04 아키텍처 |
| 1-2 | 컨테이너·웹 서버 실행 | P03-03·04, P04-03 빌드·실행 로그·HTTP 응답 |
| 1-3 | 최소 포트 공개 | P04-04 공개 네트워크 설정으로 노출 범위 확인 |
| 1-4 | 외부 정상 접속 | P04-05, P05-01 실제 URL·선택 A/B·화면 캡처 |
| 1-5 | 자원 정리 | P05-05 정리 체크리스트·실제 근거 |
| 2-1 | 네트워크 흐름 설명 | P04-04 확인값으로 P05-04 아키텍처 구성도 작성 |
| 2-2 | 접근 제어 기준 설명 | P04-04 보안 설정, P05-04 공개 범위와 선택 이유 |
| 2-3 | 외부 접속 방식 설명 | P04-05, P05-04 README의 A/B·도메인·PORT 설정 |
| 2-4 | 자원 추적 기준 설명 | P04-01, P05-05 실습 자원 이름·ID·체크리스트 |
| 3-1 | 프록시·PORT 이해 | P04-04 대상 포트 확인, P05-04 기술 설명·AWS 차이 |
| 3-2 | 권한·최소 권한 이해 | P04-02 승인된 실제 범위·역할과 P05-04 설명 |
| 3-3 | 관리 포트 공개 위험 | P04-04 미공개 설정, P05-04 인증된 관리 접근 설명 |
| 3-4 | 가설·검증·로그 활용 | P05-03 장애 해결 보고서와 검증 로그 |
| 4-1 | 외부 접속 장애 점검 | P05-03 DNS·PORT·배포 상태·로그 점검 기록 |
| 4-2 | 최소 권한 문제 해결 | P05-03·04 필요한 권한 범위 분석·설명 |
| 4-3 | 서비스 확장·부하 분산 | P05-04 병목·복제본·트래픽 분산 및 무료 요금제 제약 설명 |
| 4-4 | 비용 추적·정리 | P05-05 Usage·Billing과 실습 자원 추적 근거 |

설명형 평가를 위해 추가 유료 자원 또는 실제 복제본 확장을 요구하지 않는다. 미검증 항목은 PASS로 기록하지 않는다.

### AWS 원본과 Railway 수행 범위

[MISSION-RAILWAY.md](MISSION-RAILWAY.md) 7절의 대응을 사용자 학습과 제출물에 적용한다. 원본 AWS 요청 흐름과 직접 구성 항목은 개념으로 설명하며 Railway 실제 설정은 확보한 증빙으로 제시한다.

| AWS 원본 | Railway 대응과 설명할 기술 차이 |
| --- | --- |
| VPC · Subnet | 프로젝트 내 환경·관리형 비공개 네트워크를 사용한다. 사용자 정의 CIDR·Subnet 및 내부 서비스 간 통신은 개념으로 다룬다. |
| Internet Gateway · Route Table | 공개 도메인·Edge 및 대상 PORT를 설정한다. `0.0.0.0/0 → IGW`는 AWS 기본 경로를 설명하는 데 사용한다. Railway 대상 PORT는 HTTP 요청 전달 설정이다. |
| EC2 · 퍼블릭 IP | 관리형 컨테이너와 Railway 제공 HTTPS 도메인을 사용한다. VM 운영·SSH·퍼블릭 IP 직접 할당은 원본 AWS 실습의 범위다. |
| Security Group · IAM | 공개 도메인·TCP 노출 최소화와 프로젝트 역할·범위 제한 인증을 설명한다. AWS CIDR 규칙 및 API 권한 정책은 별도 개념이다. |
| EBS · Elastic IP | 정적 서비스는 영구 볼륨 없이 운영하고 공개 이름은 Railway 도메인을 사용한다. 볼륨과 고정 IP는 학습 자료로 설명한다. |
| Billing | Railway Usage·Billing에서 CPU·메모리·송신 트래픽과 잔여 크레딧을 확인한다. 무료 조건은 각 플랫폼·계정 및 리전에 따른다. |

코디세이 공식 AWS 평가의 대체 인정은 평가자 확인이 필요하며 현재 미확인이다.

## 11. 필수 제출 결과물 및 선택 보너스

| 결과물 | 제출 형태 | 수집할 실제 근거 | 담당 / 독립 검증 |
| --- | --- | --- | --- |
| 아키텍처 다이어그램 | `docs/architecture.png` 또는 PDF | P04-04 공개 도메인·Edge·PORT·단일 컨테이너와 관리 경계를 확인한 후 P05-04에서 그림에 반영 | A02·A11 / A12 |
| 외부 접속 증빙 | `README.md` 및 `docs/screenshots/` | P04-05·P05-01 외부에서 A(브라우저) 또는 B(`/health`) 최소 1개를 실행해 실제 HTTPS URL·방식·확인 시각·커밋·캡처 1장 이상 기록 | A07·A10·A11 / A12 |
| 장애 해결 보고서 | `docs/troubleshooting.md` 또는 PDF | P05-03 실제 장애 또는 격리한 로컬 장애 1건 이상. 재현·증상 → 가설 → 검증 → 조치 → 결과 → 재발 방지를 로그·설정과 연결 | A07·A10·A11 / A12 |
| 자원 정리 체크리스트 | `docs/cleanup-checklist.md` | P05-05 외부 증빙 보존 후 승인된 전용 자원의 종료·미생성 여부와 Usage/Billing 확인. 대상·시각·상태 기록 | A09·A11 / A12 |

선택 보너스는 HTTPS 인증서 검증과 Docker 컨테이너 재현 시험 2개를 유지한다. 필수 과제 완료를 지연시키지 않는 범위에서만 수행한다.

## 12. 목표 저장소 구조

```text
codyssey-ai-team-tools-cloud-deploy/
├── README.md
├── AI-TEAM.md
├── ROADMAP.md
├── 3D-DESIGN.md
├── MISSION.md
├── EVALUATION.md
├── MISSION-RAILWAY.md
├── EVALUATION-RAILWAY.md
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── Dockerfile
├── index.html
├── railway.toml                 # 필요 시
├── nginx/
│   └── default.conf.template
├── src/
│   ├── App.tsx
│   ├── components/
│   ├── learning/
│   ├── datacenter/
│   │   ├── Scene.tsx
│   │   ├── ServerRoom.tsx
│   │   ├── NetworkRoom.tsx
│   │   ├── SecurityZone.tsx
│   │   ├── ContainerZone.tsx
│   │   ├── CoolingSystem.tsx
│   │   ├── PowerSystem.tsx
│   │   └── controls/
│   ├── simulations/
│   ├── monitor/
│   └── styles/
├── public/
│   └── assets/
│       ├── models/
│       ├── textures/
│       └── diagrams/
├── tests/
└── docs/
    ├── architecture.png
    ├── troubleshooting.md
    ├── cleanup-checklist.md
    └── screenshots/
        └── deployment.png
```

목표 구조이며 실제 구현 완료나 파일 존재를 뜻하지 않는다. 필요한 파일만 작성하며 기존 파일과 사용자 작업을 보존한다.

| P03 담당 영역 | 파일·경로 | 상태 및 책임 |
| --- | --- | --- |
| P03-01 · A01·A05·A11 | `src/App.tsx`, `components/`, `learning/`, `styles/` | 8개 영역, 공통 내비게이션, 접근성·초점, 기본 2D 체험과 오류 경계. App은 현재 영역과 체험 진입 여부를 보유한다. |
| P03-02 · A01~A06 | `src/datacenter/Scene.tsx`, 구역 컴포넌트 6개, `controls/`, `src/simulations/`, `public/assets/` | A02·A06 좌표·장비·모델, A05 장면·입력·미니맵, A01·A03·A04 실습 단계와 모의 정책. 구역·장비 데이터는 안정적인 ID로 2D·3D가 공유한다. 체험 세션에 모드·구역·장비·품질을 두고 프레임별 카메라 값은 참조로 관리한다. 2D에서 쓰는 텍스트·도식 메타데이터는 3D 모듈과 독립적이다. |
| P03-03 · A06·A08 | `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `Dockerfile`, `nginx/default.conf.template` | 의존성 고정, 정적 빌드, 최소 런타임 이미지와 정적 파일 정책. A04는 공개 파일과 보안 헤더를 검토한다. |
| P03-04 · A05·A06 | `src/monitor/`, `nginx/default.conf.template` | 실제 요청과 상태를 컴포넌트 내부에서 관리한다. 3D 공유 상태와 모의 시간에 의존하지 않는다. Nginx는 `/health` 고정 응답과 `PORT`를 제공한다. |
| P03-05 · A10, 지원 A04·A05·A06·A08 | `tests/` | 8.10절의 Playwright, 로컬 HTTP 및 실제 브라우저 측정. 명령·환경·커밋과 결과를 기존 증빙 위치에 기록한다. |

## 13. 학습 및 시간 배분

P01 2시간(5%), P02 4시간(10%), P03 12시간(30%), P04 8시간(20%), P05 10시간(25%), P06 4시간(10%)으로 총 40시간을 배분한다. 실제 AI 개발 시간과 학습 시간은 분리한다. A01·A11은 학습자가 클라우드·네트워크·보안·장애 해결·비용 관리의 5개 학습 목표를 직접 설명하도록 지원한다.

## 14. 비용·보안·운영 통제

| 항목 | 정책 |
| --- | --- |
| AWS | 신규 자원 생성 금지 |
| Railway | 실제 계정 무료 이용 범위 및 사용량 확인 |
| 유료 사용 | 별도 사용자 승인 없는 요금제 변경·유료 자원·API·Agent 금지 |
| 자원 | 전용 프로젝트·환경·웹 서비스·복제본 각 1개 |
| 제외 | 불필요한 DB·영구 저장장치·예약 작업 |
| 보안 | 최소 권한·필요 포트만 공개·비밀정보 노출 및 GitHub 업로드 금지 |
| Git | 기존 작업 보호·강제 Push/덮어쓰기 금지 |
| MCP | 기존 인증·승인 정책 유지, 우회 금지 |
| 정리 | 실제 접속 증빙 확보 후 승인된 실습 자원만 정리 |
| 배포 유지 | 평가 목적의 유지 기간·비용은 별도 승인 |

무료 이용 범위를 확인할 수 없으면 클라우드 배포를 시작하지 않는다. 기존 프로젝트나 계정 전체의 제한을 임의로 변경하지 않는다.

- **공개 및 운영 권한** 방문자는 정적 파일과 `/health`에 접근한다. GitHub 저장소 및 Railway 운영 화면·로그·사용량·결제 정보는 승인된 사용자에게 필요한 범위로 접근을 제한한다. 배포 인증은 B3-1 프로젝트·환경 및 필요한 작업으로 범위를 좁힌다. SSH·DB·추가 TCP Proxy는 공개하지 않는다. 토큰·키는 보호된 운영 영역에 보관하고 Vite 환경 변수, 번들, 소스맵, 정적 자산 및 공유 증빙에 넣지 않는다. AWS 루트 계정 사용과 신규 AWS 자원 생성은 금지한다.
- **웹과 모의실습** React의 텍스트 렌더링과 고정된 콘텐츠·자산 경로를 사용한다. P03-03~05에서 배포 빌드에 자체 출처 CSP를 적용한다. 기본·스크립트·스타일·연결·글꼴·이미지는 `'self'`를 기준으로 두고 `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'none'`, `form-action 'none'`을 적용한다. GLB·텍스처·CSS·`/health`를 실제 브라우저에서 함께 확인한다. 텍스처는 동일 출처의 외부 파일을 우선하고 Vite의 `build.assetsInlineLimit`은 `0`으로 적용한다. 내장 텍스처에 `blob:`이 필요한 경우 브라우저별 로더가 사용하는 `img-src` 또는 `connect-src`에서 필요한 허용을 시험한다. 디코더 도입 시 필요한 Worker·WASM 지시어도 별도로 시험한다. `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` 및 미사용 센서 권한 제한을 검증한다. P04에서는 실제 HTTPS와 Railway Edge에서 전달된 헤더를 확인한다. 모의 네트워크·보안·컨테이너·냉각·전력 동작은 브라우저 메모리의 교육용 데이터만 변경하며 클라우드 제어·포트 검사·사용자 명령 실행과 연결되지 않는다. [CSP Level 3](https://www.w3.org/TR/CSP3/), [Vite 자산 인라인 설정](https://vite.dev/config/build-options.html#build-assetsinlinelimit), [Three.js r180 이미지 로더](https://github.com/mrdoob/three.js/blob/r180/src/loaders/ImageBitmapLoader.js#L153-L160).
- **라이선스와 공급망** P03-03에서 잠금 파일을 기준으로 직접·전이 의존성의 라이선스·고지·보안 공지를 확인하고 의존성 감사와 `npm sbom`으로 근거를 수집한다. 런타임 이미지 다이제스트, OS 패키지 및 이미지 SBOM을 함께 확인한다. P04는 검증한 커밋과 이미지를 배포 대상으로 사용하고 P05-04는 실제 배포 버전의 구성·고지·근거를 대조한다. 자체 모델·텍스처·SVG 아이콘 및 시스템 글꼴을 기본으로 쓴다. 외부 모델·텍스처·아이콘·글꼴은 출처 URL, 작성자, 버전, 상업 이용·수정·재배포 조건과 표시 의무를 파일별로 기록한다. 권리 근거가 없으면 제품에 포함하지 않는다. [npm SBOM](https://docs.npmjs.com/cli/v11/commands/npm-sbom/), [Docker 이미지 SBOM](https://docs.docker.com/build/metadata/attestations/sbom/).
- **무료 이용 확인** A07·A09는 실제 B3-1 대상 계정의 요금제, 잔여 무료 사용량·크레딧, 현재 사용량, CPU·메모리·전송량 기준 예상 비용 및 결제 조건을 배포 전에 확인한다. 승인과 무료 이용 조건을 충족하면 B3-1 웹 서비스와 복제본을 각 1개로 운영한다. GPU·DB·영구 볼륨·예약 작업·자동 반복 요청·유료 Agent/API는 사용하지 않는다. 확인 불가 또는 한도 초과 시 P04를 `BLOCKED`로 둔다. [Railway 무료 플랜](https://docs.railway.com/pricing/free-plan), [비용 제어](https://docs.railway.com/pricing/cost-control).

## 15. 장애 대응 및 종료 정책

| 발생 상황 | 대응 |
| --- | --- |
| 로컬 동기화 실패 | 기존 파일 보존, 승인·충돌 문제만 해결 |
| Codex 연결 실패 | 해당 연결만 복구 |
| Railway 인증 실패 | 필요한 인증 범위 확인 |
| 무료 이용 불가능 | 가능한 로컬 개발 진행, 배포 BLOCKED |
| 컨테이너 빌드 실패 | 해당 설정·코드 수정 및 필요한 시험만 재실행 |
| 외부 접속 실패 | 도메인·PORT·배포 상태·로그 순서로 점검 |
| 평가 항목 실패 | 해당 항목 보완 및 영향 범위만 재검증 |
| 모든 조건 충족 | 추가 업무를 만들지 않고 종료 |

새로운 단계나 평가 항목을 추가하지 않는다. 불확실한 실행 결과는 기존 요청 ID·실제 증빙으로 확인하며 무단 중복 실행하지 않는다.

## 16. 실제 진행 현황 기록

### P01-01 Git 동기화 (2026-12-11 KST)

- **PASS** · M00(A08 업무)이 원격 `main`의 문서 커밋 3개를 가져와 `8250908`에서 `dd88e82`로 fast-forward했다. 원격 변경 파일은 `README.md`와 `docs/presentations/README.md`다. 기존 로컬 파일 9개를 동기화 전 사본과 대조했고, `README.md`는 양쪽 변경이 반영된 결과와 대조했다. 동기화 결과를 `ROADMAP.md`에 기록했다. M00이 커밋과 파일을 확인했으며 이번 동기화에 대한 A12 독립 검증은 미실시했다. 동기화 차단 사항 및 필요한 사용자 조치는 없다. [GitHub 커밋 `dd88e82`](https://github.com/MetaStudy999/codyssey-ai-team-tools-cloud-deploy/commit/dd88e8278c11ebd77cb4e7bdce7fbbd298f67284)

### OCI 전환 실행 결과 (2026-12-11 KST)

개발과 운영 준비는 M00이 필요한 A01~A11 업무를 수행했다. 별도 A12 실행기가 OCI 설계, 제출 문서, 시험 출력과 실제 캡처를 읽기 전용으로 검토했다. 과거 Railway 실행표는 이력으로 보존한다.

| 단계 | 세부 작업 PASS | 단계 판정 | 실제 근거와 남은 조건 |
| --- | ---: | --- | --- |
| P01 | 3/4 (75%) | BLOCKED | P01-01~03 PASS. GitHub main/PR과 기존 로컬 변경, Node 24.23.0·npm 11.21.3·Git·SSH·Playwright Chromium·OrbStack Docker를 확인. P01-04는 무료 계층·체험 상태, 오사카 홈 리전, 기존 VM·부트 볼륨 Always Free, 루트 저장소 47 GB 및 비용 분석에 표시된 서비스 비용 없음 확인. 루트 외 저장소 사용량과 체험 크레딧 잔액 확인 대기 |
| P02 | 4/4 (100%) | PASS | P02-01~04 A12 독립 설계 검토 PASS. OCI 공개 HTTP, Nginx VM, 교육용 Docker/S02·S03 분리, 보안 설계, AWS 대응을 확인 |
| P03 | 4/5 (80%) | BLOCKED | P03-01~04 PASS. 콘텐츠 8개·6구역·3개 시나리오, Vite 및 OrbStack `linux/amd64` Docker 빌드/실행, 로컬 Ubuntu Nginx /health 계약 확인. P03-05는 Playwright 18/18 통과, WebGL 2 지원 실제 모바일에서 30초·30 FPS 확인 대기 |
| P04 | 5/5 (100%) | PASS | 무료 범위·SSH 재확인, 승인된 main 배포, 기존 사이트 백업·Nginx reload·운영 로그, 외부 제품과 /health 및 배포 SHA 검증 완료 |
| P05 | 3/5 (60%) | BLOCKED | P05-01·03·04 PASS. 운영 Playwright 18건과 제출물 4개 완료. P05-02는 실제 모바일 실측 대기. P05-05는 사용자 지시에 따른 운영 자원 보존으로 FAIL, 계정 비용은 확인 대기 |
| P06 | 3/5 (60%) | BLOCKED | P06-02 A12 독립 판정, P06-03 제출물, P06-04 GitHub·로컬 main 커밋 확인 완료. P06-01·05는 운영 접근·비용 및 최종 증빙 대기. [EVALUATION-OCI.md](EVALUATION-OCI.md)의 17개 판정 참조 |

**진행률.** 완료 단계 2/6 (33.3%), 세부 작업 PASS 22/28 (78.6%). 운영 배포는 `PASS`이며 기본 B3-1 OCI와 V2.0 최종 판정은 각각 `BLOCKED`. 코디세이 공식 AWS 평가의 OCI 대체 인정은 미확인.

- **P01, P04 배포 전 검증.** GitHub의 PR #5 merge `3bd6ef750cee21c5d97596aad164a9e208468c87`, PR #6 초기 head `6d0737114347c366a07b844d86984cca51f8b517` 확인. 원래 작업 트리의 P03-05 기록을 보존해 이번 변경에 포함. SSH는 등록 지문을 검증. OCI VM은 `ap-osaka-1`, `VM.Standard.E2.1.Micro`, Ubuntu 24.04.5, RAM 952 MiB와 약 46.6 GiB 디스크, Nginx 1.24.0 active 확인. 배포 전 09:58 KST 외부 Chromium에서 `Welcome to nginx!` HTTP 200 및 /health 404 확인.
- **P03 검증.** `npm ci`는 기존 캐시와 잠금 파일 사용, `npm run typecheck`, `npm run build`, `P03_NGINX=1 P03_TEST_URL=<로컬 Nginx> npm run test:e2e` 통과. Chromium 156, 18건 약 1분. Ubuntu Nginx 1.24.0으로 /health `text/plain`, HTTP 200, 본문 HEX `4f 4b`, no-store, 정적 자산 캐시 및 CSP·nosniff·Referrer-Policy·Permissions-Policy 확인. 고정 Dockerfile 빌드 이미지 `sha256:964f19df1bdcda1b471817b9a7d9916a388727e0ba1f28a8f1b158cbc4bfc58e`의 Nginx 1.30.8에서 빌드 HTML 일치와 HTTP 200 /health `OK` 확인했다. 3D 시험의 소프트웨어 WebGL과 모바일 에뮬레이션은 기능 증빙이다.
- **P03, P04 변경.** `src/App.tsx`, `src/datacenter/catalog.ts`의 OCI 설명 수정과 기존 PR 제품 전환 반영. `scripts/deploy-oci.sh`에 서버 측 잠금, 기본 사이트 체크섬, 외부 HTTP 확인 뒤 확정 및 실패 시 롤백 적용. `bash -n`, ShellCheck, 임시 파일·모의 SSH/HTTP의 정상 확정·외부 본문 불일치 복구·맞춤 기본 사이트 보호 3건 통과. 운영 Nginx 적용과 서버 측 실제 복구는 배포 시점에 확인한다.
- **P06-04 병합과 동기화.** 사용자가 PR #6 병합을 승인했다. 검증된 PR head `a75a7ff2da87e2dd326b744dfda66c872df6a180`을 GitHub에서 병합했다. 원격과 로컬 main의 커밋은 `8250908e9aad66d67367b3fac1975a6159ea3544`로 일치했다. 두 트리의 제품·문서 파일과 이전 로컬 확인 기록을 대조했다. 병합 후 확인은 이 로컬 ROADMAP에 기록한다.
- **P01-04, P04-01 계정 증빙 추가.** M00이 사용자 제공 OCI 콘솔의 ‘결제 업그레이드 및 관리’ 화면에서 계획 유형 ‘무료 계층’, ‘무료 체험 중’ 배너, 구독 시작일 2026-12-10을 확인했다. ‘비용 분석 → 서비스별 비용’의 2026-12-01~11(UTC) 구간에 표시된 비용이 없다. 화면은 사용량 집계가 통상 약 24시간 지연된다고 안내한다. ‘인프라 리전’ 화면에 Japan Central (Osaka), `ap-osaka-1`이 ‘홈 리전’ 및 ‘가입됨’으로 표시되어 기존 VM 리전과 일치한다. 체험 크레딧 잔액, VM·부트 볼륨의 Always Free 적용과 계정 합산 사용량은 확인 대기다. [Oracle 비용 분석](https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/costanalysisoverview.htm) · [Always Free 한도 안내](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- **P01-04, P04-01 저장소 조회.** 사용자 제공 OCI 콘솔에서 오사카 홈 리전의 루트 컴파트먼트에 블록 볼륨 0개, `codyssey-b3-1 (Boot Volume)` 1개를 확인했다. 부트 볼륨은 47 GB, 상태 ‘사용 가능’이고, 목록에 Always Free 번역 키 `listBootVolumes.alwaysFree`가 표시된다. 해당 컴파트먼트 합계 47 GB는 무료 저장소 한도 200 GB의 23.5%다. 계정 전체 사용량은 다른 컴파트먼트의 저장소 유무 확인까지 대기한다. [Oracle Always Free 저장소](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- **P04-01 운영 대상 확인.** M00(A07·A09)이 OCI 인스턴스 목록에서 오사카 루트의 `codyssey-b3-1` 1대가 AMD E2.1.Micro, ‘상시 무료’, ‘실행 중’인 것을 확인했다. 기존 SSH 지문으로 접속해 Nginx active와 설정 검사 통과, 운영 파일시스템 가용 42 GiB 및 네트워크 인터페이스 부팅 이후 누적 송신 15,833,761 바이트를 재확인했다. 기존 상시 무료 VM과 볼륨에 정적 파일만 교체하므로 체험 크레딧을 사용하는 자원 추가나 변경은 없다. 배포 대상의 예상 추가 인프라 비용은 0이다. 계정 전체 사용량 및 체험 크레딧 잔액은 P01-04 확인 항목으로 남긴다. [Oracle Always Free 리소스](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [체험 종료 시 Always Free 적용](https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/signingup_topic-What_Happens_When_the_Promotion_Expires.htm)
- **P04-02~05, P05-01 운영 배포와 통합 시험.** M00(A07·A08·A10)이 `main` 커밋 `8250908e9aad66d67367b3fac1975a6159ea3544`의 정적 파일을 2026-12-11 10:39:41 KST에 배포했다. 기존 사이트 백업은 운영 VM의 `/var/www/ai-cloud-lab/backups/20261211T013940Z-23649`에 있다. Nginx 설정 검사·reload·서비스 active 및 릴리스 SHA를 SSH로 대조했다. 외부 홈 HTTP 200과 빌드 HTML의 바이트 일치, /health HTTP 200·`text/plain`·`no-store` 및 본문 `4f 4b` 확인. 배포 전 로컬과 배포 후 공개 주소의 Playwright 18개가 각각 통과했다. A12는 10:39:57 KST에 외부 응답을 별도로 확인했다.
- **P05-02 운영 전송량 측정.** M00(A10)이 운영 URL에서 Chromium 156의 새 캐시 컨텍스트, Pixel 7 에뮬레이션(412×839, DPR 2.625), SwiftShader WebGL 2 및 저품질로 `tests/profile.mjs`를 실행했다. 초기 2D 압축 응답 본문 합계 223,863바이트, 초기 3D 요청 0건, 3D 진입 추가 293,156바이트(합계 517,019바이트)를 확인했다. 3D 준비는 959 ms였고, 30.61초 표본 중 활성 29.15초에서 평균 49.37 FPS, p95 프레임 시간 41.3 ms로 측정했다. 이 수치는 에뮬레이션 증빙이며 실제 휴대폰의 30 FPS 실측은 대기다.
- **P04-04, P06-01 운영 재확인.** 2026-12-11 11:15 KST에 동일 운영 SHA, 공개 홈 HTTP 200과 /health 본문 `4f 4b`를 확인했다. VM에서 OCI 메타데이터의 서브넷 `10.0.0.0/24`, OS 기본 경로 게이트웨이 `10.0.0.1`, 외부 Oracle HTTPS 200을 확인했다. 전역 IPv6 주소 0개, 방화벽 영구 저장 서비스 활성, IPv4 SSH 22의 전체 허용 규칙이 확인됐다. 부팅 이후 VM 송신 누계는 25,931,425바이트다. OCI 콘솔에 연결된 경로표와 IGW 대상, 적용 보안 목록·NSG 및 IAM 정책, 배포 후 계정 비용 집계는 확인 대기다. 사용자가 학교 외 장소에서도 SSH로 관리한다고 확인했다. 해당 관리 연결의 출발지와 새 접속을 확인한 뒤 제한한다.
- **SSH 변경 준비.** `sshd -T` 기본 설정에서 공개키 인증이 활성이고 비밀번호·키보드 대화형 인증이 비활성임을 확인했다. 영구 저장된 IPv4·IPv6 방화벽 파일은 각각 `iptables-restore --test`, `ip6tables-restore --test`를 통과했다. 규칙 적용은 학교 외 접속의 출발지 확인 대기다.
- **P05, P06 산출물.** [아키텍처 PDF](docs/architecture.pdf), [README 외부 접속 항목](README.md#현재-상태-및-배포-정보), [운영 홈](docs/screenshots/oci-live-product.jpg), [운영 3D](docs/screenshots/oci-live-3d.jpg), [운영 상태 확인](docs/screenshots/oci-live-health.jpg), [장애 해결 보고서](docs/troubleshooting.md), [정리 체크리스트](docs/cleanup-checklist.md), [OCI 평가표](EVALUATION-OCI.md), [배포 절차](docs/OCI-DEPLOY.md).
- **남은 확인.** 루트 외 저장소 사용 여부와 체험 크레딧 잔액은 계정 전체 운영 증빙으로 남아 있다. 스토리지 → 블록 스토리지에서 각 컴파트먼트의 볼륨 크기를 대조하고, 비용 분석은 배포 이후의 사용량이 반영된 시점에 다시 확인한다. SSH 접근 제한은 관리 출발지와 안전한 재접속 수단을 확인한 뒤 수행한다. [OCI 볼륨 목록 안내](https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/listingvolumes.htm)
- **P05-05, P06-01·02 사전평가 대조.** M00(A04·A10·A11 업무)은 2026-12-11 13:12:33 KST 사전평가(14/16 통과)를 기존 17개 항목에 대조했다. P05-05는 운영 자원 유지에 따라 FAIL이다. P06-01은 OCI 연결 경로표·IGW, 승인된 관리 출발지와 SSH 변경·재접속, IAM·실사용 비용 확인이 남아 BLOCKED다. 13:13:58 KST에 외부 `curl`로 홈 HTTP 200과 `/health` HTTP 200·`text/plain`·본문 `4f 4b`를 재확인했다. [OCI 평가표](EVALUATION-OCI.md#2026-12-11-ai-사전평가-대조), [SSH 검증 절차](docs/troubleshooting.md#ssh-접근-제한-검증-절차), [정리 체크리스트](docs/cleanup-checklist.md)에 근거와 후속 확인을 기록했다. 이번 점검에서 추가 독립 A12 평가는 실시하지 않았다.
- **P05-05 운영 유지 결정.** 사용자는 1-5의 자원별 처리 상태를 정리하고 운영 자원을 계속 유지하도록 지정했다. M00(A09·A11 업무)은 [정리 체크리스트](docs/cleanup-checklist.md), [README](README.md#필수-제출-결과물), [평가표](EVALUATION-OCI.md)의 기록을 갱신했다. 5종 실제 삭제·반환 기준은 미충족이므로 P05-05와 평가 1-5는 FAIL이다.
- **P01-04, P04-04, P06-01 후속 점검.** M00(A04·A07·A09·A10 업무)은 13:17:07 KST에 공개 홈과 `/health` HTTP 200, 본문 `OK` 2바이트 및 외부 TCP 22 연결 수립을 확인했다. 13:18:06 KST에 등록된 SSH 호스트 지문, Nginx active, 기존 배포 SHA, Ubuntu TCP 22 전체 허용 및 TCP 80 허용을 재확인했다. 사용자는 학교 안팎의 관리 접속을 모두 유지하도록 지정했다. 최근 SSH 로그에서 iMac의 출발지만 확인되어 학교 밖의 새 접속 확인을 요청했다. 인증된 OCI 콘솔·CLI 세션이 없어 경로표·IGW, 적용 보안 규칙, IAM 및 실제 비용 확인은 BLOCKED다. [장애 해결 보고서](docs/troubleshooting.md#ssh-접근-제한-검증-절차)
- **P03-05, P05-02 실제 모바일 측정 준비.** M00(A10 업무)은 [기존 프로파일러](tests/profile.mjs)에 Android Chrome CDP 연결을 추가했다. 운영 산출물의 로컬 복사본을 Chromium 156에서 실행하고 연결 모드 30.3초와 기존 Pixel 7 에뮬레이션 30.2초의 WebGL 2 프레임 기록을 확인했다. 연결 모드에서 측정 탭만 닫히고 기존 탭과 브라우저가 유지됐다. iMac에서 연결된 휴대폰이 확인되지 않아 실제 모바일 30 FPS 판정은 BLOCKED다. 기존 독립 A12 판정을 재사용했다. [실측 실행 방법](docs/OCI-DEPLOY.md#실제-android-chrome에서-3d-성능-확인-p05-02)
- **P06-01 관리자 SSH 제한 적용 준비.** M00(A04·A07 업무)은 사용자 요청에 따라 2026-12-11 13:46:32 KST에 등록된 키로 접속해 최근 7일의 성공 기록에서 iMac 관리 경로를 확인했다. 공개 IPv4 SSH 허용 한 줄을 해당 관리 출발지의 `/32`로 바꾼 후보는 `iptables-restore --test`를 통과했다. 공개 홈과 `/health`는 HTTP 200이며 상태 본문은 `OK` 2바이트였다. 학교 밖 접속을 유지하기 위한 출발지 확인과 인증된 OCI 콘솔이 필요해 실제 적용은 BLOCKED다. [README 운영 상태](README.md#현재-상태-및-배포-정보)
- **P04-04, P06-01 관리자 SSH 제한 적용.** 사용자는 학교 안팎에서 승인된 동일 `/32`만 사용한다고 확인했다. M00(A04·A07 업무)은 변경 전 현재·영구 Ubuntu 규칙을 백업하고 자동 복구 대기 상태에서 TCP 22 제한을 적용했다. 새 관리자 공개키 SSH와 공개 홈 HTTP 200 및 `/health` HTTP 200·`OK` 2바이트를 확인한 뒤 15:54:12 KST에 영구 규칙까지 대조했다. Ubuntu 제한은 완료했다. OCI 보안 목록·NSG의 적용 범위와 비허용 출발지 차단 확인은 BLOCKED다. 새 A12 독립 판정은 진행하지 않았다. [운영 조치 근거](docs/troubleshooting.md#ai-사전평가-3--기존-1-3-대응-방안-확정-2026-12-11)


2026-12-04 P01~P04 작업 기록. 판정은 현재 확인한 증빙을 근거로 한다.

| 단계 | 상태 | 실제 담당자 | 변경·증빙·차단 사유 |
| --- | --- | --- | --- |
| P01 준비 | PASS · 4/4 (100%) | M00 총괄·실행, A05 호환성 검토, A12 독립 검증 | 기존 로컬 작업을 보존하며 Git 동기화 완료. 문서·하네스, 환경·호환성 및 Railway Trial 사용량·비용 확인 완료. |
| P02 설계 | PASS (4/4, 100%) | M00 설계, A12 독립 검증 | `ROADMAP.md`, `3D-DESIGN.md`, `AGENTS.md`, `README.md`에 반영. 아래 설계 증빙과 검토 기록 참조. |
| P03 구현 | BLOCKED · 4/5 (80%) | M00, 학습·모의실습 작업자, 3D 작업자, 컨테이너·시험 작업자, 독립 A12 | 구현 및 로컬 기능 시험을 완료했다. 실제 모바일 FPS 확인에 필요한 기기를 확보하지 못했다. |
| P04 배포 | BLOCKED · 0/5 (0%) | M00, 독립 A12 | Railway 커넥터 인증 및 GitHub `main` 조회 완료. P03 소스의 GitHub 반영 승인 확보. 현재 무료 이용 범위와 전용 프로젝트 확인 또는 신규 생성 승인이 필요하다. 아래 P04 실행 결과 참조. |
| P05 시험·문서 | 미보고 | — | — |
| P06 평가·종료 | 미보고 | — | — |

| 집계 | 실제 확인 결과 |
| --- | --- |
| 개발 완료 | 2 / 6 (P01·P02) |
| 필수 기능 충족 | 미보고 / 6 |
| 필수 제출 결과물 | 미보고 / 4 |
| 실제 평가 PASS | 미보고 / 17 |

각 단계의 실제 담당자, 작업 내용, 변경 파일, 실행 결과, 증빙, 남은 작업, 사용자 조치 및 차단 사유를 보고한다. 개발 완료율은 완료 단계 수/6, 평가 PASS율은 실제 PASS 수/17로 따로 관리한다. 학습 시간 비중은 완료율로 사용하지 않는다.

### P01 실행 결과 (2026-12-04 KST)

| 작업 | 실제 담당자 | 진행률 | 판정 | 확인한 증빙과 제한 |
| --- | --- | ---: | --- | --- |
| P01-01 | M00 (A08 업무) | 25% | PASS | `git fetch` 및 `git merge --ff-only --autostash origin/main`으로 `5dce63d`에서 `cf72948`로 fast-forward했다. 기존 `3D-DESIGN.md`, `README.md`, `ROADMAP.md` 수정과 `AGENTS.md`의 로컬 설계 수정을 복원하고 동기화 전 사본과 대조했다. `P01-DEVELOPMENT-PREP.md`도 기존 사본과 일치했다. 로컬 `HEAD`와 `origin/main`의 커밋이 GitHub `main`과 일치한다. [GitHub 커밋 `cf72948`](https://github.com/MetaStudy999/codyssey-ai-team-tools-cloud-deploy/commit/cf7294887de3a95e2da8a5745c853fef16ed1b11) |
| P01-02 | M00 (A01·A11 업무) | 25% | PASS | 기준 문서 8개와 `AGENTS.md`를 읽었다. 6단계·28개 작업, 13개 역할·3개 실무팀, 평가 17개와 기존 콘텐츠·제출 범위를 확인하고 `AGENTS.md`의 기본 운영 규칙을 적용 기준으로 확정했다. |
| P01-03 | M00 (환경·도구·브라우저), A05 (호환성·라이선스) | 25% | PASS | OS·CLI 조회, 공식 패키지 메타데이터 대조, Playwright의 `chrome://gpu` 및 JavaScript 평가 재시도로 가용성을 확인했다. 연결된 Chrome에서 WebGL 2와 Canvas 2D 컨텍스트 생성이 성공했다. SwiftShader 소프트웨어 렌더링으로 확인했다. [Khronos WebGL 2 점검](https://get.webgl.org/webgl2/) |
| P01-04 | M00 (A07·A09 업무) | 25% | PASS | Railway 커넥터 인증에 성공했다. 사용자가 제공한 Usage 화면에서 Trial 요금제, 잔여 기간·크레딧 및 현재·예상 사용량을 확인했다. B3-1 전용 프로젝트는 P04-01에서 준비한다. |

**Railway Trial 비용 조건** 확인 시점에 Trial 크레딧이 남아 있었다. Trial은 30일 경과 또는 일회성 크레딧 소진 시 종료된다. P04-02에서 배포 시점의 잔액과 예상 사용량을 다시 확인한다. [Railway Trial 정책](https://docs.railway.com/pricing/free-plan#trial), [Railway 사용량 항목](https://docs.railway.com/projects/project-usage)

**현재 개발 환경** OrbStack Ubuntu 24.04.5 LTS (`x86_64`, CPU 6개, 메모리 15GiB, 저장 공간 373GiB 가용)에서 터미널과 문서 편집, 전문 작업자 실행을 확인했다. VS Code 원격 CLI 1.148.0, Git 2.43.0, Node.js 24.23.0, npm 11.21.3, Python 3.12.3, curl 8.5.0이 확인됐다. 현재 Codex 작업을 시작한 편집기 세션과 학교 iMac 브라우저의 하드웨어 가속은 별도 확인이 필요하다. 브라우저 캐시의 Chrome 실행 파일과 연결된 Playwright의 Chrome 159.0.8154.6은 확인했다. 제품의 실제 3D 동작, PC·모바일 FPS는 P03 이후 실행 결과로 평가한다.

**P01에서 확인한 호환 후보** React·React DOM `19.3.1`, TypeScript `5.9.3`, Vite `8.4.1`, Three.js `0.180.0`, R3F `9.8.2`, Drei `10.7.8`, Playwright Test `1.64.1`. Node 24.23.0에서 엔진·피어 조건 10개를 대조했다. 후보 기준 React·React DOM·Vite·Three.js·R3F·Drei는 MIT, TypeScript·Playwright Test는 Apache-2.0이다. 선정·고정 및 실제 설치 검증은 기존 설계 후보와 함께 P03에서 진행한다. 외부 3D 자산의 개별 라이선스는 적용 자산을 선정할 때 확인한다. [React DOM](https://raw.githubusercontent.com/facebook/react/v19.3.1/packages/react-dom/package.json), [TypeScript](https://raw.githubusercontent.com/microsoft/TypeScript/v5.9.3/package.json), [Vite](https://github.com/vitejs/vite/blob/v8.4.1/packages/vite/package.json), [Three.js](https://raw.githubusercontent.com/mrdoob/three.js/r180/package.json), [R3F](https://raw.githubusercontent.com/pmndrs/react-three-fiber/v9.8.2/packages/fiber/package.json), [Drei](https://raw.githubusercontent.com/pmndrs/drei/v10.7.8/package.json), [Playwright](https://raw.githubusercontent.com/microsoft/playwright/v1.64.1/packages/playwright-test/package.json)

**누락 도구와 개발 영향**

- Docker CLI·Compose와 기본 Docker 소켓이 없어 현재 작업공간에서 컨테이너 빌드·실행이 차단된다. P03 Docker 작업 전에 기존 OrbStack 엔진 연결 가능 여부를 확인한다. 시스템 설치 또는 권한 변경이 필요하면 관리자 승인 범위를 확인한다. [Docker Ubuntu 설치 가이드](https://docs.docker.com/engine/install/ubuntu/)
- 호스트 Nginx가 없다. P03의 Nginx 컨테이너 계획을 적용할 수 있으며 이 때문에 호스트 설치가 필요하지는 않다.
- 프로젝트 Playwright 모듈이 없어 로컬 제품 자동 시험은 P03의 프로젝트 의존성 구성 후 가능하다. 일반 개발 의존성 설치는 프로젝트 범위에서 처리하고 OS 브라우저 의존성 설치가 필요하면 관리자 승인을 확인한다. [Playwright 설치 가이드](https://playwright.dev/docs/intro)
- Railway CLI와 로컬 인증 설정은 확인되지 않았다. P01에서는 기존 커넥터로 계정·프로젝트 목록을 조회하고 사용자가 제공한 대시보드 화면으로 Usage 값을 확인했다. [Railway CLI 설치 가이드](https://docs.railway.com/cli), [Railway 비용 관리](https://docs.railway.com/pricing/cost-control)

**독립 검증과 종료** V01~V04 모두 `PASS`다. A12는 동기화 후 로컬·원격 커밋의 일치와 기존 작업 파일 5개의 보존을 확인해 V01을 `PASS`로 변경했다. M00이 Usage 화면을 직접 확인했고 A12는 계정 사용량 확인 결과와 Trial 정책을 재검토해 V04를 `PASS`로 변경했다. P01의 네 작업 완료를 확인하고 종료했다.

### P02에 적용한 P01 결과

병행한 P01의 기록을 적용했다. P01-02·03의 문서·Node 환경·호환 후보와 브라우저의 소프트웨어 WebGL 2 확인을 P02 설계 근거로 사용했다. P01-01은 설계 작업을 보존한 상태에서 원격 `main`과 동기화했다. P01-04에서는 Railway Trial 무료 이용 범위를 확인했다. B3-1 전용 프로젝트 준비 및 배포 시점의 비용·승인 확인은 P04-01~02에서 수행한다.

사용자 후속 지시 후 로컬 P03 구현을 시작할 수 있다. 현재 Docker 엔진 미확보로 컨테이너 빌드·실행은 차단되며, PC·모바일 성능 실측에는 실제 하드웨어 가속 기기가 필요하다.

### P02 설계 결과와 독립 검토

| 작업 | 주 담당 / 지원 | M00 설계 증빙 | A12 최종 판정 |
| --- | --- | --- | --- |
| P02-01 | A02 / A05·A06·A07·A08·A10 | 목표 아키텍처, 공식 기술 메타데이터, 8개 메뉴, 6구역 좌표·카메라·미니맵 및 접근성·실기 측정 방법 | PASS |
| P02-02 | A03 / A02·A04·A05·A06 | DNS와 HTTPS 요청 경로, S01~S03 단계·오류·상태, 동일 출처 실제 `/health` 규약 | PASS |
| P02-03 | A04 / A03·A07·A08·A09·A11 | 운영 경계·CSP·정적 자산, 실제 라이선스 및 SBOM 확인 절차, 승인·비용 조건 | PASS |
| P02-04 | A01·A02 / A03·A04·A07·A09·A11 | AWS 원본 대응·한계, 17개 평가 근거와 4개 제출물의 수집 작업 및 공식 인정 미확인 | PASS |

실제 참여자는 설계 통합·문서 수정을 맡은 M00과 읽기 전용으로 검토한 별도 A12 작업자다. A12 지적에 따라 CSS/R3F 전환, 장면 활성 프레임 측정, 브라우저별 CSP와 텍스처 호환 기준을 보완했다. A12는 반영 후 네 작업을 모두 재확인했으며 P01의 기술 후보를 반영한 뒤 P02-01 호환 조건을 다시 확인했다. `git diff --check`, 고정 작업·평가 번호 비교 및 문서 링크 점검을 통과했다. 판정 범위는 P02 설계다. 제품 구현, 성능 실측, Railway 배포 및 17개 항목 평가의 실행 증빙은 후속 단계에서 확보한다.

### P03 실행 결과 (2026-12-04 KST)

작업 기준은 `main`의 `f911757`이다. P01·P02 증빙을 재사용했다. 실제 참여자는 M00, 세 전문 작업자와 구현에 참여하지 않은 별도 A12이다.

| 작업 | 실제 담당과 범위 | 진행률 | 판정 | 증빙과 제한 |
| --- | --- | ---: | --- | --- |
| P03-01 | 학습 작업자(A01·A11), M00(A05·A08) | 20% | PASS | `src/App.tsx`, `src/components/`, `src/learning/`, `src/styles/`, `public/assets/`. 홈·클라우드·네트워크·컨테이너·정보보호·배포·체험관·프로젝트 소개의 앵커, 공식 참고 자료, 도식, 퀴즈, 키보드와 화면 폭을 확인했다. 첫 진입의 3D 청크 요청은 0건이다. |
| P03-02 | 3D 작업자(A02·A05·A06), 학습 작업자(A01·A03·A04), M00 통합 | 20% | PASS | `src/datacenter/`, `src/simulations/`. WebGL 2에서 서버·네트워크·정보보호·컨테이너·냉각·전력 구역, 자유 이동·충돌, 조감도·미니맵, 장비 피킹, 대표 서버 분해와 복귀를 확인했다. S01 포트 불일치, S02 443 허용과 80·22 차단, S03 배포 흐름 및 복구·초기화를 확인했다. CPU·GPU·RAM·SSD·PSU·NIC와 모든 3D 자산은 자체 모델이다. |
| P03-03 | 컨테이너·시험 작업자(A04·A06·A08), M00 의존성·라이선스(A07·A08·A09) | 20% | PASS | `package*.json`, `vite.config.ts`, `tsconfig.json`, `Dockerfile`, `.dockerignore`, `.gitignore`, `nginx/`, [SBOM 및 고지](README.md#자산과-의존성). npm 재현 설치, 타입 검사, Vite 정적 빌드, 공식 베이스 기반 OrbStack Docker 빌드와 Nginx 실행을 확인했다. |
| P03-04 | M00(A05), 컨테이너·시험 작업자(A06·A10) | 20% | PASS | `src/monitor/LiveMonitor.tsx`, `nginx/`, `tests/health.spec.ts`, [실제 결과](docs/screenshots/10-live-monitor.jpg). 실제 Nginx `PORT=18081`과 `/health`, 클릭당 GET 1회, 중복 클릭 방지, 잘못된 본문·HTTP·연결·타임아웃 처리 및 3D 오류 중 요청을 확인했다. |
| P03-05 | 컨테이너·시험 작업자(A10), M00(A04·A05·A09·A11), 독립 A12 | 0% | BLOCKED | `playwright.config.ts`, `tests/`, [브라우저 캡처](docs/screenshots/). Chromium 자동 시험, 실제 iMac GPU 프레임, 전송량, WebGL 미지원·컨텍스트 손실·청크 불러오기 실패, 세 번 입장·종료 후 컨텍스트 해제를 확인했다. 실제 모바일 기기의 30 FPS 확인이 남았다. |

**설치·빌드 및 HTTP.** Node.js `24.23.0`, npm `11.21.3`, React/React DOM `19.3.1`, TypeScript `5.9.3`, Vite `8.4.1`, 플러그인 `6.0.4`, Three.js `0.180.0`, R3F `9.8.2`, Drei `10.7.8`, Playwright Test `1.64.1`을 적용했다. 레지스트리에서 엔진과 피어 조건을 확인했다. `npm ci`, `npm run typecheck`, `npm run build`가 종료 코드 0으로 끝났다. 3D 진입점·Three.js를 초기 앱 번들과 분리했다. OrbStack Docker `28.5.2`에서 Docker 빌드·실행 및 `nginx -t`를 통과했다. `GET /`는 200, `GET /health`는 200과 정확한 2바이트 `OK`, `Content-Type: text/plain`, `Cache-Control: no-store`를 반환했다. `GET /health/`는 404, `POST /health`는 405를 반환했다. [로컬 실행 명령](README.md#로컬-실행).

**라이선스·보안.** `npm audit` 종료 코드 0, 보고된 npm 취약점 0건, 잠금 파일의 117개 패키지 항목을 CycloneDX로 저장했다. 실제 클라이언트 번들에 포함된 12개 패키지 고지를 정적 산출물에 포함했다. Node 및 Nginx 베이스는 linux/amd64와 linux/arm64가 있는 공식 멀티플랫폼 다이제스트로 고정했고 실제 실행은 linux/amd64이다. 최종 이미지 ID는 `sha256:7f4fd20de98b6659231a4e541dbc3c2028f8095dcc80ffef8764f90856b6e52b`다. 런타임 Nginx는 `1.30.8`, Alpine은 `3.24.4`이며 Node.js와 npm은 런타임에 설치되지 않았다. Alpine 보안 DB 기준으로 BusyBox `1.37.0-r32`, OpenSSL `3.5.10-r0`, Expat `2.11.0-r0`, libxml2 `2.13.9-r5`, zlib `1.4-r0`에 해당하는 8개 런타임 패키지를 지정했다. A12가 실제 설치 정보를 Alpine 보안 DB의 수정 버전과 315건 대조했고 수정 버전 미달 0건을 확인했다. [실행 이미지의 71개 APK](docs/sbom-runtime-apk.cdx.json). 자체 출처 CSP·보안 헤더와 없는 자산의 404를 실제 응답에서 확인했다. [공식 Nginx 보안 공지](https://nginx.org/en/security_advisories.html) · [Alpine 보안 DB](https://secdb.alpinelinux.org/v3.24/main.json) · [SBOM 및 자산 출처](README.md#자산과-의존성).

**브라우저 통합 시험.** 최종 컨테이너를 대상으로 `P03_NGINX=1 P03_TEST_URL=http://host.docker.internal:32771 P03_CAPTURE=1 npm run check`가 종료 코드 0으로 끝났다. Playwright Chromium `156.0.8078.4`의 WebGL 2 SwiftShader에서 18건 통과, 0건 실패, 0건 건너뜀을 기록했다. 브라우저 기능 시험은 소프트웨어 렌더러에서 수행했으며, PC 성능은 학교 iMac의 실제 GPU에서 별도로 측정했다. Chrome 모바일 에뮬레이션에서 390px 화면과 터치 이동, 태블릿 768px 화면의 키보드 조작을 검증했다. 최종 화면 11장을 저장했다. 시험 후 P03 전용 컨테이너를 종료했고 남은 P03 시험 컨테이너는 0개다. 현재 로컬 Vite 미리보기는 `http://127.0.0.1:4173/`에서 HTTP 200으로 확인했다. [캡처](docs/screenshots/).

**실제 PC 성능.** 학교 iMac19,1, Radeon Pro 575X ANGLE Metal, Chrome `157.0.8103.79`, WebGL 2, 1440×1000 뷰포트, DPR 1에서 최종 컨테이너로 측정했다. 새 브라우저 컨텍스트, 로컬 Nginx HTTP 압축, 인위적 대역 제한 없는 조건으로 자유 이동·네트워크 장비 선택·S01 실행을 30초간 수행했다.

| 품질 | 활성 프레임 | 평균 FPS | p95 프레임 간격 | 실제 캔버스 |
| --- | ---: | ---: | ---: | --- |
| 표준 | 1,755 | 60.00 | 17.6 ms | 932×620 |
| 고품질 | 1,755 | 60.00 | 17.4 ms | 1398×930 |

표준 측정에서 초기 2D 응답 본문 223,869바이트와 3D 요청 0건을 확인했다. 체험 진입 시 추가 응답 본문은 293,155바이트이며 준비까지 904ms가 걸렸다. 활성 장면의 최대 드로우 콜은 132, 마지막 프레임은 지오메트리 145개, 텍스처 7개를 보고했다. 측정 파일과 실행 스크립트를 보존했다. [실측 원본](docs/p03-performance.json) · [측정 코드](tests/profile.mjs).

**판정과 후속 조건.** B3-1의 웹 서비스는 로컬 Nginx에서 실행된다. 모바일은 터치와 반응형 화면의 에뮬레이션 증빙을 확보했다. V2.0 성능 판정을 마치려면 WebGL 2를 지원하는 실제 휴대폰에서 저품질·30초 활성 프레임을 측정해야 한다. P03 종료 시점에는 작업이 로컬에 있었으며 Railway 배포와 17개 미션 평가는 미실시 상태였다. GitHub 반영과 배포 선행 조건은 아래 P04 기록을 따른다.

### P03-05 로컬 실행 확인 (2026-12-07 KST)

M00(A10 업무)이 `main`의 `8c716b8`에서 Node.js `24.23.0`과 npm `11.21.3`으로 `npm ci`를 완료하고 `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`로 웹서버를 실행했다. 별도 `curl` 요청으로 `/`의 페이지 제목과 HTTP 200, `/src/main.tsx`의 HTTP 200 및 `text/javascript`를 확인했다. `/health`는 Vite 개발 서버에서 HTML을 반환하며 실제 `OK` 응답 확인에는 README의 Nginx 실행 절차가 필요하다. 변경 파일은 `ROADMAP.md`다. 이번 확인은 로컬 HTTP에 한정했으며, P03-05의 전체 판정은 실제 모바일 기기에서 30 FPS를 확인할 때까지 `BLOCKED`다.

### P03-05 로컬 실행 확인 (2026-12-08 KST)

M00(A10 업무)이 `8c716b8`에서 기존 Node.js `24.23.0`, npm `11.21.3`과 설치된 의존성으로 `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`를 실행했다. Vite `8.4.1`을 실행 상태로 두었고, `curl`로 `/`의 AI Cloud Lab 3D 제목과 HTTP 200, `/src/main.tsx`의 HTTP 200 및 `text/javascript`를 확인했다. 변경 파일은 `ROADMAP.md`다. P03-05의 전체 판정은 `BLOCKED`이며, 완료하려면 실제 모바일 기기에서 30 FPS를 확인해야 한다.

### P04 실행 결과 (2026-12-04 KST)

| 작업 | 실제 담당과 범위 | 진행률 | 판정 | 증빙과 차단 사유 |
| --- | --- | ---: | --- | --- |
| P04-01 | M00 (A02·A04·A07·A09 업무), 독립 A12 | 0% | BLOCKED | Railway 커넥터의 계정·워크스페이스·프로젝트 조회 성공. 개인 워크스페이스 1개의 기존 프로젝트 1개에서 B3-1 전용 대상을 확인하지 못했다. 커넥터에서 Billing·Usage를 제공하지 않으며 접속한 대시보드에는 로그인 화면이 표시되었다. 현재 요금제, 크레딧·기간, 사용량·예상 비용, 결제·자동 과금 조건 및 신규 프로젝트 생성 승인 미확보. |
| P04-02 | M00 (A04·A07·A08·A09 업무), 독립 A12 | 0% | BLOCKED | 최초 점검에서 로컬 `HEAD`와 GitHub `main`은 문서만 포함한 `f911757f8a1ab9e3b9260e5bd21ca40c66158b9c`로 일치했고 P03 제품 소스는 로컬에 있었다. 후속 사용자 지시로 제품 소스의 커밋·푸시·PR 생성·검증 후 `main` 병합을 승인받았다. Railway GitHub 연동, 실제 배포 대상 SHA 및 배포 ID는 배포 시점에 기록한다. [최초 점검의 GitHub `main` 커밋](https://github.com/MetaStudy999/codyssey-ai-team-tools-cloud-deploy/commit/f911757f8a1ab9e3b9260e5bd21ca40c66158b9c) |
| P04-03 | M00 (A05·A06·A07 업무), 독립 A12 | 0% | BLOCKED | P03의 Vite·OrbStack Docker·Nginx 시험 기록을 재사용했다. 현재 로컬 소스의 `npm run typecheck`와 `npm run build`는 성공했으며 임시 경로에 생성한 산출물 9개가 기존 `dist/`와 바이트 단위로 일치했다. 산출물에는 분리된 3D 모듈·CSS·SVG·WebP가 있고 3D 장비와 공간은 자체 코드 모델이다. Railway의 빌드·실행 상태, 로그, 재시작·자원 사용량 및 자산 응답 미확보. |
| P04-04 | M00 (A03·A04·A06·A07 업무), 독립 A12 | 0% | BLOCKED | 로컬 설정의 `0.0.0.0:$PORT` 및 `/health` 200, `text/plain`, `no-store`, `OK` 계약을 대조했다. Railway의 도메인, HTTPS·인증서, 대상 PORT, 플랫폼 헬스 체크 및 공개 포트 설정 미확보. |
| P04-05 | M00 (A05·A09·A10·A11 업무), 독립 A12 | 0% | BLOCKED | 공개 주소와 배포 ID 미확보로 외부 curl·브라우저·Live Cloud Monitor 검증 및 배포 후 자원·비용 점검이 차단되었다. `docs/screenshots/`의 기존 캡처는 P03 로컬 검증 증빙이다. |

**P03 선행 조건.** 기존 로컬 시험에서 8개 2D 콘텐츠, 3D 체험과 2D 대체, 잠금 파일을 적용한 Vite·Docker 빌드, Nginx와 `/health`를 확인했다. P04에서 Nginx 시작 전 검사 스크립트의 셸 문법과 제품 파일의 대표 비밀정보 패턴을 확인했다. 해당 패턴과 일치한 파일은 없었다. 공개 환경의 보안 설정과 GitHub 연동 권한은 배포 시 확인해야 한다. P03-05의 실제 모바일 30 FPS 미검증은 V2.0 품질 판정에 남는다.

**비용과 재개 조건.** 공식 정책상 서비스 빌드는 무료이고 실행 중 CPU·메모리·송신 트래픽은 사용량에 반영된다. Free 플랜은 워크스페이스당 프로젝트 1개로 안내되므로 실제 적용 플랜과 전용 프로젝트에 사용할 수 있는 슬롯을 확인해야 한다. P01의 Trial 기록으로 현재 한도나 비용을 추정하지 않았다. 사용자 확인이 필요한 항목은 현재 Billing·Usage 증빙과 기존 B3-1 전용 프로젝트 식별 또는 무료 범위 내 신규 생성 승인이다. [Railway 무료 플랜과 Trial](https://docs.railway.com/pricing/free-plan) · [Railway 요금과 빌드 비용](https://docs.railway.com/pricing/plans#resource-usage-pricing) · [Railway Usage 확인](https://docs.railway.com/projects/project-usage)

**독립 검증과 종료.** 배포 실행을 맡지 않은 A12가 Git 조회를 별도로 실행하고 P03 자료와 M00의 Railway 조회 증빙을 검토해 최초 점검의 다섯 작업을 모두 `BLOCKED`로 판정했다. P04의 점검과 후속 GitHub 승인 상태를 `ROADMAP.md`, `README.md`에 반영했다. Railway 리소스 변경과 실제 배포는 대기 중이며 P05 착수 조건은 미충족이다.

## 17. 최종 완료 기준

- [ ] P01~P06 개발 단계 완료
- [ ] 필수 기능 6개 영역 충족
- [ ] Railway 실제 웹사이트 배포
- [ ] 외부 HTTPS 정상 접속 확인
- [ ] 필수 제출 결과물 4개 완성
- [ ] Railway 평가 17개 판정 및 필수 기준 충족
- [ ] 정보보호 및 최소 권한 검증
- [ ] 사용량·비용 및 승인된 실습 자원 정리 확인
- [ ] GitHub와 로컬 저장소 일치
- [ ] A12 독립 평가 및 M00 최종 완료 판단

위 완료 조건은 기존 요구사항을 묶은 종료 점검표이며 신규 평가 항목이 아니다. 실제 증빙을 기준으로 PASS/FAIL/BLOCKED를 구분하고 완료 시 즉시 종료한다. 필수 조건을 N/A로 표시해 자동 통과 처리하지 않는다. 공식 AWS 평가의 Railway 대체 인정은 평가 담당자 확인 전에는 선언하지 않는다.

**별도 완료 판정:** B3-1 Railway 미션은 기존 필수 기능 6개·실제 외부 접속·평가 17개·제출물 4개·종료 조건으로 판단한다. AI Cloud Lab 3D V2.0은 8개 콘텐츠·6개 가상 구역·3개 시나리오·탐색과 장비 상호작용·실제 서비스 체험·내부 품질 검증까지 충족해야 완료다. 3D 미충족은 V2.0 FAIL/BLOCKED로 별도 보고하며 기본 미션 결과와 공식 AWS 대체 인정 여부도 구분한다.

## 18. 관리 문서 및 실행 순서

| 문서 | 역할 |
| --- | --- |
| [README.md](README.md) | 프로젝트 안내, 실제 구현·배포 상태 및 접속 증빙 |
| [MISSION.md](MISSION.md) | AWS 원본 미션 보존 |
| [EVALUATION.md](EVALUATION.md) | AWS 원본 평가 보존 |
| [MISSION-RAILWAY.md](MISSION-RAILWAY.md) | Railway 개발 요구사항 |
| [EVALUATION-RAILWAY.md](EVALUATION-RAILWAY.md) | AWS 변경 전·Railway 변경 후 평가 17개 |
| [AI-TEAM.md](AI-TEAM.md) | 전문팀 조직·업무 분장 |
| [3D-DESIGN.md](3D-DESIGN.md) | 3D 그래픽·애니메이션·성능·상용 라이선스 세부 설계 및 후속 기획 |
| ROADMAP.md | 본 로드맵·진행 현황·종료 기준 |

기존 AGENTS.md가 있다면 그 지침을 확인한다. 별도 개발 지침 파일은 필요한 경우에만 명시된 범위에서 작성하며 본 문서 반영 과정에서는 추가하지 않는다.

실행 순서: 로컬 최신 동기화 → Codex M00에 고정 개발 지시 전달 → P01~P06 수행 → 증빙 기반 A12 독립 평가 → M00 최종 결과 보고 및 종료.

## 19. 최종 종합 판정

V2.0의 조직, 개발 목차, 미션 요구사항, 평가 기준과 완료 조건을 고정한다. P02 설계 결과와 후속 작업의 선행 조건은 16장을 따른다. 실제 구현·배포·평가는 P03~P06의 증빙으로 판정한다.
