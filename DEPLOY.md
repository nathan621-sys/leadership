# GitHub Pages 배포 가이드

이 프로젝트는 빌드 과정이 필요 없는 정적 웹앱입니다. `index.html`, `app.js`, `styles.css`를 같은 위치에 올리면 바로 실행됩니다.

## GitHub에 업로드

1. 새 GitHub repository를 만듭니다.
2. 배포 패키지 ZIP을 풀고 안의 파일을 repository 루트에 업로드합니다.
3. `index.html`, `app.js`, `styles.css`, `README.md`, `DEPLOY.md`가 repository 최상위에 있어야 합니다.

## GitHub Pages 켜기

1. Repository의 `Settings`로 이동합니다.
2. `Pages` 메뉴를 엽니다.
3. `Build and deployment`에서 `Deploy from a branch`를 선택합니다.
4. Branch는 `main`, folder는 `/root`를 선택합니다.
5. 저장 후 GitHub가 제공하는 Pages URL로 접속합니다.

## 운영 전 주의

현재 버전은 정적 프로토타입이라 초대코드, 응답 결과, 리포트가 브라우저 `localStorage`에 저장됩니다. 실제 운영에서는 서버 인증, DB 저장, 응답 데이터 암호화, 관리자 권한, 초대코드 만료, 감사 로그가 필요합니다.
