# 페이지 라우팅

## 웹과 PWA
- src/routes/pageRoutes.ts에는 웹 페이지의 주소와 이름이 있습니다.
- src/routes/webRoutes.tsx는 웹 경로와 공개 로그인·회원가입을 등록합니다.
- src/routes/appRoutes.tsx는 Figma의 app (디자인) SC 화면을 기준으로 PWA 경로를 따로 정의합니다.
- src/routes/index.tsx는 두 경로 목록을 React Router에 등록합니다.
- src/routes/PendingPage.tsx는 UI 연결 전 빈 화면을 반환합니다. 기존 웹 대시보드는 유지합니다.

## 주요 주소
| 화면 | 웹 | PWA |
| --- | --- | --- |
| 로그인 | /login | /app/login |
| 알림 목록 | /notifications | /app/notifications |
| 알림 상세 | /notifications/:id | /app/notifications/:id |
| 점검 이력 | /inspections | /app/inspections |
| 점검 상세 | /inspections/:id | /app/inspections/:id |

:id에는 실제 알림 또는 점검 ID가 들어갑니다. 예를 들어 /app/notifications/123은 PWA 알림 상세입니다.

SC-01~SC-37의 화면을 참고했습니다. 필터, 삭제 확인, 달력, 연결 상태와 서명 결과의 차이는 화면 내 상태로 분류했습니다. URL 이름과 세부 계층은 구현을 위한 제안입니다.

## PWA 진입
vite.config.ts의 manifest 시작 주소와 범위는 /app/입니다. 서비스 워커는 기존 루트 범위를 유지합니다. nginx.conf의 정적 파일 경로 처리는 /assets 페이지 주소와 충돌하지 않도록 확장자가 있는 파일에 적용합니다.

RequireAuth는 기존 상태 그대로이며 실제 인증 검사는 아직 연결되지 않았습니다. 빌드 후 직접 URL 접속과 새로고침을 확인할 수 있습니다.
