# OCI 배포 실행 안내 (기존 P03/P04)

기존 오사카 무료 VM codyssey-b3-1-vnic의 Ubuntu Nginx를 재사용한다. OCI 인프라 추가 생성, 유료 전환, Railway 설정 변경은 하지 않는다. 사용자 승인 및 실제 무료 사용 범위 확인 후 실행한다.

## 사전 조건
- iMac/OrbStack Ubuntu에 Node.js 24, npm 11, Git, SSH, curl, tar 및 기존 Playwright Chromium을 준비한다. 필요 시 `npx playwright install chromium`을 실행한다.
- Git 작업 트리는 깨끗한 상태여야 한다. 변경사항을 강제로 폐기하지 않는다.
- 관리자 개인키는 로컬에서만 사용한다. 별도 위치의 검증된 호스트 지문 파일은 `OCI_SSH_KNOWN_HOSTS`로 지정한다. 키와 토큰은 공개하지 않고 제품 주소는 외부 검증 후 README에 기록한다.
- 기존 OCI 서버의 Nginx 실행과 HTTP 80 허용, sudo 권한을 확인한다. SSH 22의 지정 IP 제한 및 OCI 무료 사용량은 별도 실제 검증한다.
- 기본 Nginx 사이트만 있거나 이 미션용 사이트만 있는 경우에 실행한다. 다른 사이트가 있거나 기본 사이트가 변경된 경우 자동 배포를 중단하고 설정을 개별 검토한다.

## 실행
개발 호스트에서 저장소를 동기화한 후 승인된 브랜치/커밋을 체크아웃하고 실행한다.

```bash
bash scripts/deploy-oci.sh 'OCI_PUBLIC_IP' "$HOME/.ssh/oci-b3-1.key"
```

실제 IP와 로컬 개인키 파일 경로로 교체한다. 스크립트는 SSH 호스트 지문과 VM 호스트명을 확인한 뒤 개발 호스트에서 `npm ci`와 `npm run check`를 실행한다. VM에는 정적 산출물과 Nginx 설정을 전송한다. 실배포 전에는 같은 커밋으로 로컬 Nginx에 `P03_NGINX=1 P03_TEST_URL=http://127.0.0.1:<포트> npm run test:e2e`를 실행해 실제 HTTP 정책을 확인한다.

배포는 서버 측 잠금 하나로 직렬화한다. 기본 사이트는 Ubuntu 패키지 원본과 일치할 때만 교체하고 이전 설정과 웹 경로는 백업한다. 활성화한 릴리스는 서버 내부와 개발 호스트 양쪽에서 홈 HTTP 200과 빌드 HTML 일치, `/health` HTTP 200과 2바이트 `OK`가 확인되면 확정한다. 외부 검증이 실패하거나 확정 신호가 끊어지면 기존 설정과 경로를 복구하고 Nginx를 다시 읽힌다. 확정 직후 연결이 끊기면 재시도 전에 외부 응답과 서버의 `/var/www/ai-cloud-lab/current` 대상 커밋을 확인한다.

## 완료 증빙
실제 제품 화면, 외부 /health HTTP 200 및 OK, 커밋, 검증 시각, 무료 사용량, 보안 설정과 제출물 4개, 독립 평가 17개는 기존 기준에 기록한다. 스크립트 자체가 실제 배포의 증빙은 아니다. 기존 Dockerfile과 컨테이너 시험은 보존한다.

### 실제 Android Chrome에서 3D 성능 확인 (P05-02)

USB 디버깅을 승인한 Android 기기에서 Chrome을 열고, 기기를 연결한 동일한 호스트에서 실행한다. 기기의 화면을 켠 상태로 둔다. 프로파일은 휴대폰의 Chrome에 측정 탭 하나를 열고, 3D 저품질에서 약 30초 동안 자유 이동과 S01을 실행한 뒤 해당 탭을 닫는다. [Chrome USB 원격 디버깅](https://developer.chrome.com/docs/devtools/remote-debugging#debug-manually-through-android-debug-bridge-adb)

```bash
adb devices -l
adb forward --no-rebind tcp:19222 localabstract:chrome_devtools_remote
P03_TEST_URL=http://129.225.173.242 P03_PROFILE_MOBILE=1 \
  P03_PROFILE_CDP_URL=http://127.0.0.1:19222 node tests/profile.mjs
adb forward --remove tcp:19222
```

시험 시각, 배포 커밋, 기기 모델, 브라우저, 그래픽 렌더러, 뷰포트, DPR, 평균 FPS와 p95 프레임 시간을 기록한다. CDP 연결 여부와 함께 연결된 기기가 실제 모바일인지, 렌더러가 기기의 GPU인지 확인한다.
