# Safeguard Client 리뷰 가이드

IoT 소화 설비 상태 모니터링 시스템의 모바일 우선 웹앱(PWA)이다. 이 레포는 **공개(public)** 레포다.

## 리뷰 방식

- **모든 리뷰 코멘트와 요약은 한국어로 작성한다.** 코드, 클래스명, 파일 경로는 원문 그대로 둔다.
- 팀원 중 코드에 익숙하지 않은 사람도 있다. 지적할 때는 무엇이 문제인지, 왜 문제인지, 어떻게 고치면 되는지를 쉬운 말로 짧게 쓴다.
- 취향 차이나 사소한 포맷은 지적하지 않는다. 버그, 보안, 아래 프로젝트 규칙 위반에 집중한다.

## 기술 스택

- Vite + React + TypeScript + Tailwind CSS v4 + react-router-dom
- UI: shadcn/ui (Radix + Tailwind). 인증: Firebase Authentication. 실시간: SSE(`@microsoft/fetch-event-source`). 푸시: FCM
- 아이콘: Phosphor(`@phosphor-icons/react`)만 쓴다
- HTTP: `src/api/client.ts`의 fetch 래퍼만 쓴다. axios는 쓰지 않는다

## UI 컴포넌트 규칙

- `src/components/ui/`의 컴포넌트는 `npx shadcn@latest add`로 받은 원본을 커스텀한 것이다. 처음부터 직접 만든 컴포넌트가 들어오면 shadcn 원본을 쓰라고 지적한다.
- 색은 시맨틱 토큰(`bg-primary`, `text-muted-foreground`, `border-input` 등)을 먼저 쓰고, 단계 색이 필요할 때만 팔레트 토큰(`bg-primary-600`)을 쓴다.
- 하드코딩 금지: `bg-[#2563eb]` 같은 hex 색, `h-[22px]` 같은 임의값을 새로 넣으면 지적한다. Tailwind 스케일(`h-5.5`)이나 `src/index.css`의 테마 토큰을 쓰도록 제안한다. shadcn 원본에 원래 있던 임의값은 지적하지 않는다.
- 아이콘은 `CheckIcon`처럼 `Icon` 접미사 이름을 쓴다. lucide 등 다른 아이콘 라이브러리나 직접 그린 `<svg>`가 들어오면 지적한다.
- 새 패키지를 추가하면 꼭 필요한지 확인한다.

## 보안 규칙 (반드시 확인)

- 비밀값: `.env*` 파일, API 키, 토큰이 코드나 커밋에 들어가면 지적한다. `VITE_` 변수는 번들에 노출되므로 공개해도 되는 값만 넣는다.
- 토큰을 `localStorage`, `sessionStorage`, 쿠키에 직접 저장하지 않는다. Firebase SDK에 맡긴다.
- API 요청은 `Authorization: Bearer <token>`만 붙인다. `X-User-*` 같은 내부 헤더를 보내면 지적한다. 토큰을 URL 쿼리에 넣으면 지적한다.
- `dangerouslySetInnerHTML` 금지. 서버가 준 문자열도 텍스트로만 렌더링한다.
- 외부 URL을 `href`/`src`에 넣을 때 `http(s)` 스킴만 허용한다.
- 서버가 준 서명된 이미지 URL은 경로·쿼리를 수정하지 않는다.
- 로그인 후 리다이렉트는 내부 경로 허용 목록만 받는다 (open redirect 방지).
- 콘솔/로그에 토큰, 이메일, UUID 등 개인·인증 정보를 찍지 않는다.
- 서비스 워커는 정적 자원만 캐시한다. `/api/*`와 SSE 응답을 캐시하면 지적한다.

## 데이터·API 규칙

- 타입은 API 응답 스키마 기준으로 정의하고, 서버 필드명(snake_case)을 그대로 쓴다. 임의의 변환 레이어를 만들지 않는다.
- 장비·이벤트 식별은 `uuid`로 한다. 내부 PK `id`를 쓰면 지적한다.
- 이벤트는 `event_id`로 병합하고 `measured_at`으로 최신을 판단한다.
- 이벤트 레벨·사유 문구·상태 코드(`event_level`, `reason`, `status_code` 등)는 서버 값을 그대로 쓴다. 프론트에서 문구를 조립하거나 코드 표를 하드코딩하면 지적한다.
- 시각은 UTC로 받아 `src/lib/date.ts`에서 Asia/Seoul로 변환한다.
- 401은 토큰 갱신 후 1회 재시도, 403은 권한 없음 화면으로 처리한다.
