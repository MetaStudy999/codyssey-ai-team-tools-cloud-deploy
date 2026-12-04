# B3-1 — 내가 만든 웹사이트를 인터넷에 올려 누구나 쓰게 하기

| 항목 | 내용 |
| --- | --- |
| 분야 | AI/SW 기초 |
| 구분 | 클라우드와 AI API |
| 학습 시간 | 40시간 |
| 필수 여부 | 필수 |

[미션 원문 PDF](https://drive.google.com/file/d/11IT7QMZsePj1wNBNRn_tFj2C8W_PzSiF/view)

## 1. 미션 소개

AWS에서 VPC로 격리된 네트워크를 직접 구성하고, EC2에 웹 서버를 배포해 인터넷에서 접속 가능한 웹 서비스를 완성한다. 컴퓨팅, 네트워크, 스토리지, 보안을 함께 구성하며 외부 요청이 웹 서버까지 도달하는 데 필요한 조건을 확인한다.

Security Group으로 네트워크 접근 범위를 제어하고 IAM에는 실습에 필요한 최소 권한을 부여한다. 통신이나 권한 오류가 발생하면 로그와 설정을 근거로 원인을 검증하고 해결 과정을 기록한다. 외부 접속을 검증한 뒤에는 실습 리소스를 정리해 추가 과금을 방지한다.

## 2. 최종 결과물

다음 네 가지 결과물을 제출한다.

| 결과물 | 제출 형식 | 포함할 내용 |
| --- | --- | --- |
| 아키텍처 다이어그램 | `docs/architecture.png` 또는 `docs/architecture.pdf` 1장 | VPC, Public Subnet, Internet Gateway, EC2, Security Group과 인터넷에서 웹 서비스까지의 트래픽 흐름 |
| 웹 서비스 외부 접속 증빙 | `README.md` 및 접속 결과 스크린샷 1장 이상 | 선택한 검증 방식(A 또는 B), 접속 URL 또는 퍼블릭 IP, 정상 응답을 확인할 수 있는 화면 |
| 트러블슈팅 보고서 | `docs/troubleshooting.md` 또는 `docs/troubleshooting.pdf` 1개 | 오류 사례 1건 이상에 대한 재현 방법과 증상, 원인 가설, 검증, 조치, 결과, 재발 방지 |
| 리소스 정리 체크리스트 | `docs/cleanup-checklist.md` 1개 | 리소스별 종료·삭제 여부와 확인 근거. Billing Dashboard 또는 리소스 목록 스크린샷은 선택 사항 |

## 3. 학습 목표

실습을 마친 뒤 다음 내용을 스스로 설명할 수 있어야 한다.

- VPC, Subnet, Route Table, Internet Gateway의 역할과 외부 트래픽이 이동하는 경로
- Security Group과 IAM의 역할 차이, 최소 권한 원칙이 필요한 이유와 적용 방법
- 외부 요청이 EC2의 웹 서버에 도달하는 데 필요한 라우팅, 퍼블릭 IP, Security Group 설정
- 로그와 증상을 근거로 원인 가설을 세우고, 검증한 뒤 조치하는 과정
- 대표적인 클라우드 과금 요인과 리소스 정리 순서, 그 순서가 필요한 이유

## 4. 필수 요구 사항

### 네트워크 구성

- VPC 1개와 Public Subnet 1개를 생성하고, Internet Gateway를 VPC에 연결한다.
- Public Subnet에 연결된 Route Table에는 `0.0.0.0/0 → Internet Gateway` 기본 경로가 있어야 한다.
- Public Subnet의 EC2에서 인터넷으로 아웃바운드 통신이 가능해야 한다. 인스턴스에서 `curl https://example.com` 등의 요청으로 확인할 수 있다.

### EC2 및 웹 서버 배포

- Public Subnet에 퍼블릭 IP가 있는 EC2 인스턴스 1대를 생성하고 SSH로 접속할 수 있어야 한다.
- Nginx 등의 웹 서버를 설치하고 실행한다.
- 인스턴스 내부에서 `curl http://localhost`로 요청했을 때 HTTP `200`을 반환해야 한다.

### Security Group 접근 제어

인바운드는 필요한 포트만 허용한다.

| 트래픽 | 허용할 소스 |
| --- | --- |
| HTTP(TCP 80) | `0.0.0.0/0` |
| SSH(TCP 22) | 학습자 개인 IP 또는 지정된 IP 대역 |

`0.0.0.0/0`에 전체 포트(0~65535)를 허용하는 규칙은 생성하지 않는다. 실습 중에도 SSH 소스 제한을 유지한다.

### IAM 최소 권한

- 실습용 IAM 사용자 또는 역할(Role) 1개를 사용한다.
- 권한은 EC2, VPC, Security Group을 생성·조회·태그·연결하는 등 실습에 필요한 작업으로 제한한다.
- `AdministratorAccess`와 S3, RDS 등 실습과 무관한 서비스 권한은 부여하지 않는다.

### 외부 접속 검증

EC2 외부에서 아래 두 방식 중 하나를 실행한다. `README.md`에 선택한 방식과 접속 정보를 기록하고, 결과 스크린샷을 1장 이상 제출한다.

| 방식 | 요청 | 성공 기준 |
| --- | --- | --- |
| A. 브라우저 | `http://<퍼블릭IP>` 접속 | 웹 페이지가 정상적으로 표시된다. |
| B. 헬스 체크 | `GET http://<퍼블릭IP>/health` 호출 | HTTP `200`과 `OK` 같은 고정 응답이 반환된다. |

### 실습 리소스 정리

- 리소스는 생성 시점부터 체크리스트로 추적한다. 실습이 끝나면 생성한 리소스를 모두 종료 또는 삭제하고 확인 근거를 남긴다.
- 최소 확인 항목은 EC2, EBS 볼륨, Elastic IP, Internet Gateway, VPC다. Elastic IP를 할당했다면 반환(Release) 여부를 확인한다.
- NAT Gateway, ELB/ALB, RDS를 생성했다면 삭제 여부를 확인한다.
- 정리 후 Billing Dashboard에서 과금 내역을 확인하는 것을 권장한다.

## 5. 보너스 과제 (선택)

### HTTPS 적용

무료 서브도메인이나 보유·구매한 도메인을 연결하고, Let’s Encrypt 등의 인증서로 HTTPS를 적용한다.

### Docker 컨테이너로 웹 서비스 배포

EC2에 Docker를 설치하고 컨테이너에서 웹 서비스를 실행한다. 이전 미션에서 만든 이미지나 공개 이미지 등을 사용할 수 있다.

- 인스턴스 내부에서 `curl http://localhost`로 정상 응답을 확인한다.
- 외부에서도 브라우저 접속 또는 `GET /health` 호출로 정상 응답을 확인한다.
- `README.md`에 이미지명, 실행 방법, 포트 매핑을 기록한다.
- `README.md`에 검증 스크린샷을 2장 이상 포함한다. `docker ps`에서 컨테이너가 `Up` 상태인 화면과 외부 접속 결과를 각각 포함한다.

## 6. 개발 환경

| 항목 | 기준 |
| --- | --- |
| 클라우드 | Amazon Web Services(AWS) |
| 리전 | 서울(`ap-northeast-2`) |
| 인스턴스(권장) | 계정의 프리 티어가 적용되는 micro급 EC2 1대. 예를 들어 적용 대상인 `t2.micro` 또는 `t3.micro`를 선택한다. |
| 운영체제(권장) | Ubuntu LTS 또는 Amazon Linux |
| 스토리지(권장) | EBS 8~10 GiB로 시작하고 필요한 경우에만 용량을 늘린다. |
| 키 페어(권장) | 키 페어 1개를 생성하고, 재발급할 수 없는 개인 키를 안전하게 보관한다. |

## 7. 제약 사항

- 실습은 계정의 프리 티어 범위에서 진행한다.
- AWS 콘솔에는 별도로 생성한 IAM 사용자 또는 역할로만 접속한다.
- 이 실습에서 AWS 루트 계정은 사용하지 않는다.
- 리전 선택이 필요한 실습 리소스는 모두 서울 리전(`ap-northeast-2`)에 생성한다.
- Security Group 접근 제어와 실습 종료 후 리소스 정리는 4절의 필수 요구 사항을 따른다.

## 8. 결과 예시

서비스 문구와 디자인은 자유롭게 정할 수 있다.

### 아키텍처 다이어그램

```text
인터넷
  │ HTTP(TCP 80)
  ▼
Internet Gateway (VPC에 연결)
  │
  ▼
VPC (10.0.0.0/16)
└─ Public Subnet (10.0.1.0/24)
   ├─ Route Table  0.0.0.0/0 → Internet Gateway
   └─ EC2 (Nginx, 퍼블릭 IP)
      └─ Security Group  HTTP(80) 전체 허용, SSH(22) 지정 IP만 허용
```

### 외부 접속 증빙

- **A. 브라우저** — 퍼블릭 IP로 접속했을 때 `Welcome to nginx!` 또는 `Hello Cloud`가 표시된다.
- **B. 헬스 체크** — `GET /health`에 상태 코드 `200`과 응답 본문 `OK`가 반환된다.

### 트러블슈팅 보고서

| 항목 | 예시 |
| --- | --- |
| 재현 방법과 증상 | EC2의 퍼블릭 IP로 SSH 접속을 시도하면 연결이 시간 초과된다. |
| 원인 가설 | Security Group의 SSH(22) 인바운드 규칙에 현재 접속 IP가 포함되어 있지 않다. |
| 검증 | SSH 접속을 시도한 네트워크의 퍼블릭 IP를 인바운드 규칙의 소스와 비교한다. 필요한 경우 VPC Flow Logs나 서버 로그도 확인한다. |
| 조치 | SSH(22)를 현재 접속 IP에서만 허용하도록 규칙을 수정한다. |
| 결과 | 같은 네트워크에서 SSH에 다시 접속해 성공을 확인한다. |
| 재발 방지 | 배포 전 체크리스트에 현재 접속 IP와 SSH 허용 소스를 확인하는 항목을 추가한다. |

### 리소스 정리 체크리스트

- [ ] EC2 인스턴스가 `Terminated` 상태인지 확인했다.
- [ ] 실습에서 생성한 EBS 볼륨을 모두 삭제했다. 연결이 해제된 미사용 볼륨도 확인했다.
- [ ] Elastic IP를 할당했다면 반환했다.
- [ ] Internet Gateway를 VPC에서 분리하고 삭제했다.
- [ ] 실습용 VPC, Subnet, Route Table이 삭제되었는지 확인했다.
- [ ] NAT Gateway, ELB/ALB, RDS를 생성했다면 삭제했다.
- [ ] (권장) Billing Dashboard에서 과금 내역을 확인했다.
