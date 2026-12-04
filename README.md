# codyssey-ai-team-tools-cloud-deploy

## B3-1 — 내가 만든 웹사이트를 인터넷에 올려 누구나 쓰게 하기

이 프로젝트는 코디세이 B3-1 클라우드 배포 미션을 수행하기 위한 저장소이다.

### 배포 플랫폼 전환 (AWS → Railway)

원본 미션은 AWS에서 VPC, EC2, Security Group, IAM 등을 구성하도록 요구한다. AWS 무료 서비스 이용 기간이 만료되어 이번 실습은 **Railway**로 전환한다. 사용자 정의 AWS 인프라를 직접 구축하는 실습과 Railway 관리형 배포의 차이는 문서와 평가 결과에 명시한다.

원본 AWS 미션 및 평가 기준은 보존한다. Railway 대체 수행은 학습자의 선택이며 코디세이 공식 평가에서 인정되는지는 별도로 확인해야 한다.

| 문서 | 용도 |
| --- | --- |
| [MISSION-RAILWAY.md](MISSION-RAILWAY.md) | **이번 개발 기준**: Railway 전용 요구사항 및 제출 결과물 |
| [EVALUATION-RAILWAY.md](EVALUATION-RAILWAY.md) | **이번 평가 기준**: AWS 변경 전·Railway 변경 후 17개 항목 비교, 확인 근거 및 판정 |
| [MISSION.md](MISSION.md) | 기존 AWS 미션 요구사항 |
| [EVALUATION.md](EVALUATION.md) | 기존 AWS 평가 체크리스트 17개 |

### 개발 환경 및 수행 범위

| 항목 | 내용 |
| --- | --- |
| 로컬 개발 환경 | 학교 iMac OrbStack Ubuntu |
| 배포 플랫폼 | Railway |
| 웹사이트 | 자체 제작 웹사이트 및 /health |
| 권장 구성 | 단일 웹 서비스, 경량 웹 서버, Dockerfile, GitHub 연동 |
| 외부 접근 | Railway 제공 HTTPS 도메인 |
| 비용 | 계정의 실제 무료 이용 범위 확인 후 수행, 추가 유료 사용은 별도 승인 |
| 원본 미션 | AWS / 40시간 / 필수 |

필수 기능 6개 영역, 결과물 4개, 대체 평가 기준 17개로 범위를 유지한다. 보너스 2개는 선택 사항이다. AWS 자원 생성 및 유료 전환은 이번 실습 범위에 포함하지 않는다.

### 필수 제출 결과물

| 결과물 | 예정 경로 / 증빙 | 상태 |
| --- | --- | --- |
| 아키텍처 다이어그램 | docs/architecture.png 또는 PDF | 미작성 |
| 외부 접속 증빙 | README.md의 실제 URL 및 스크린샷 | 미검증 |
| 장애 해결 보고서 | docs/troubleshooting.md 또는 PDF | 미작성 |
| 리소스 정리 | docs/cleanup-checklist.md | 미작성 |

### 현재 상태 및 배포 정보

2026-12-04 기준 Railway 수행 기준 문서를 작성했다. 실제 구현·배포 및 평가 결과는 아직 확인되지 않았다.

| 항목 | 상태 |
| --- | --- |
| Railway 미션 문서 | 작성 완료 |
| Railway 평가 비교 문서 | 작성 완료 (17개 항목, 미평가) |
| AWS 원본 문서·평가표 | 보존 |
| Railway 프로젝트/서비스 | 실제 연동 전, 미확인 |
| 공개 URL | 미발급/미확인 |
| 배포 Git 커밋 및 상태 | 미확인 |
| 외부 접속 검증 A/B | 미실시 |
| Railway 대체 평가 17개 | 미실시 |
| 공식 AWS 평가의 대체 인정 | 미확인 |

실제 배포 후 URL, 검증 방식(A: 브라우저 / B: /health), 검증 시각, 배포 커밋, 증빙 이미지 및 자원 정리 상태를 기록한다. 증빙 없이 완료 또는 PASS를 선언하지 않는다.
