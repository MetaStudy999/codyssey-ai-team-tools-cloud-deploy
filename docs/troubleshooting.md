# B3-1 OCI 장애 해결 보고서

검증일은 2026-12-11(KST)이다. 이전 구축 과정은 사용자 제공 기록을, 이번 확인은 iMac OrbStack Ubuntu의 SSH·curl·Chromium 실행 결과를 근거로 삼았다.

## ARM 인스턴스 용량 부족

- 증상과 가설. 사용자 제공 구축 기록에서 오사카의 Ampere A1 생성 요청이 가용 호스트 용량 부족으로 실패했다. 이 유형의 오류는 요청한 형태의 가용 서버가 부족할 때 발생할 수 있다. [Oracle Always Free 리소스](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- 조치와 확인. 기존 VCN에 AMD E2.1.Micro를 확보했다. 이번 SSH 세션에서 인스턴스 메타데이터로 `codyssey-b3-1`, `ap-osaka-1`, `VM.Standard.E2.1.Micro`를 확인했다. 운영체제는 Ubuntu 24.04.5 LTS, 아키텍처는 x86_64, 메모리는 952 MiB였다.
- 재발 방지. 배포에 필요한 구성은 개발 호스트에서 만든 정적 산출물과 Nginx로 제한한다. 다음 인스턴스가 필요하면 먼저 홈 리전 자격과 무료 할당량을 확인한다. ARM 생성 오류의 원본 콘솔 메시지는 이번 실행에서 직접 조회하지 못했다.

## HTTP 80 및 외부 접근

- 가설과 구축 기록. 외부 요청에는 IGW 경로, 공개 IP, OCI 보안 목록 또는 NSG, Ubuntu 방화벽, Nginx 리스너가 모두 필요하다. 사용자 제공 구축 기록에서 OCI 보안 목록과 Ubuntu 방화벽에 TCP 80을 허용했다.
- 검증. SSH로 확인한 Ubuntu INPUT 체인에 TCP 80 허용과 최종 REJECT가 있었다. Nginx는 active였고 `nginx -t`가 성공했다. 별도 외부 Chromium과 curl에서 홈 HTTP 200을 확인했다. 운영 VM에서 메타데이터의 서브넷 `10.0.0.0/24`, OS의 기본 게이트웨이 `10.0.0.1`, Oracle 공개 홈페이지로 HTTPS 아웃바운드 HTTP 200을 확인했다. OCI 서브넷에 연결된 경로표의 IGW 대상과 적용 보안 규칙은 콘솔 확인 대기다.
- 후속 장애. 외부 홈의 제목은 `Welcome to nginx!`였고 `/health`는 HTTP 404였다. VM 루프백에서도 홈 200과 `/health` 404가 재현됐다. 활성 사이트는 Ubuntu 패키지 체크섬과 일치하는 기본 사이트였다. 이 증상은 HTTP 경로가 열려 있어도 제품과 상태 경로를 아직 제공하지 않는다는 근거다. [외부 Chromium 캡처](screenshots/oci-before-deploy.png)
- 조치와 재검증. 로컬 Ubuntu Nginx에서 제품 설정을 검증한 뒤 2026-12-11 10:39:41 KST에 검증 커밋 `8250908e9aad66d67367b3fac1975a6159ea3544`의 정적 파일을 배포했다. Nginx 설정 검사와 reload 로그가 정상이며, 외부 클라이언트에서 홈 HTTP 200과 빌드 HTML의 바이트 일치, /health HTTP 200 및 정확한 `OK` 2바이트를 확인했다. [운영 제품 화면](screenshots/oci-live-product.jpg) · [운영 상태 확인](screenshots/oci-live-health.jpg)

## 점검 순서와 재발 방지

1. 공개 서브넷에 연결된 경로표의 기본 경로 `0.0.0.0/0 → IGW`와 활성 IGW를 확인한다. 더 구체적인 경로가 없을 때 이 경로가 인터넷 목적지에 사용되며, 공개 IPv4 연결과 보안 규칙도 필요하다.
2. OCI 보안 목록과 VNIC에 연결된 NSG를 모두 검토한다. 어느 적용 규칙이라도 SSH를 전체에 허용하면 다른 규칙에 특정 IP를 허용하는 것만으로는 범위를 좁힐 수 없다. [Oracle 보안 규칙](https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securityrules.htm)
3. 콘솔의 공개 IP와 접속 대상이 일치하는지 확인한다. 도메인을 도입하면 DNS 조회 결과도 대조한다. 실제 제품 경로는 해시 앵커를 사용한다.
4. 서버에서 `sudo iptables -S INPUT`, `systemctl is-active nginx`, `sudo nginx -t`와 루프백 HTTP 응답을 확인한다. Nginx 로그와 외부 HTTP 응답을 대조해 연결 실패·기본 사이트·제품 오류를 구별한다.
5. 새 릴리스의 서버 내부 검사와 외부 HTTP 검사를 분리한다. 양쪽 검사가 통과할 때만 확정하며, 실패하면 Nginx 설정과 이전 웹 경로를 복구한다. [OCI 배포 절차](OCI-DEPLOY.md)

## 운영·확장 검토

| TCP 수신 | 적용 목표 | 이번 확인 |
| --- | --- | --- |
| 80 HTTP | 인터넷 전체에서 웹 접근 허용 | Ubuntu 허용 및 외부 HTTP 응답 확인. OCI 허용은 사용자 제공 구축 기록 기준 |
| 22 SSH | 승인된 관리 연결의 공개 IPv4만 지정해서 허용 | Ubuntu에서 전체 IPv4 허용 확인. OCI 전체 허용은 사용자 제공 기록 기준. 학교 외 관리 연결의 출발지와 새 SSH 접속 확인 대기 |
| 443 HTTPS | 인증서를 적용하는 선택 보너스에서 허용 | Ubuntu INPUT의 별도 허용 없음 |
| 그 밖의 TCP | 신규 수신 차단, DB 관리 포트 비공개 | Ubuntu INPUT에서 80·22 외 신규 TCP는 최종 REJECT 적용. OCI 실규칙 조회 대기 |

- **SSH와 IAM.** 인터넷 전체에 관리·DB 포트가 열려 있으면 불필요한 접근 시도에 노출된다. 기존 접속을 유지한 채 승인된 관리자 IP의 새 SSH 연결을 먼저 확인하고, 전체 공개 규칙을 제거한 뒤 다시 확인한다. DB가 필요한 환경에서는 비공개 서브넷과 필요한 앱 출발지로 범위를 제한한다. OCI 보안 목록/NSG는 패킷의 이동을, IAM 정책은 계정의 OCI API 작업을 제어한다. 작업과 리소스 범위를 최소화하면 오조작이나 자격 증명 유출 때 영향을 줄일 수 있다.
- **권한 오류.** 실패 호출의 오류 코드, 작업과 리소스 종류·컴파트먼트를 확인한다. Oracle 정책 권한표에서 읽기나 변경에 필요한 동사를 찾고 해당 그룹과 컴파트먼트에만 적용한 뒤 동일 호출을 다시 확인한다. [OCI IAM 권한 참조](https://docs.oracle.com/en-us/iaas/Content/Identity/Reference/corepolicyreference.htm)
- **인스턴스 두 대로 확장할 경우.** 3D 렌더링은 브라우저가 담당한다. 원본 서버의 단일 VM·NIC에 집중되는 정적 파일 동시 전송량을 로그와 네트워크 지표로 먼저 확인한다. 증설이 필요하다면 동일 산출물을 두 VM에 적용하고, OCI Load Balancer가 두 백엔드의 `/health`를 점검해 정상 VM에 전달하는 구성을 검토한다. 이번에는 기존 VM 한 대를 사용한다.
