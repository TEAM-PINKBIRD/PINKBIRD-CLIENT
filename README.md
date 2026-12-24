# PINKBIRD-CLIENT

SOPT 39기 앱잼 핑크버드 웹

## 시작하기

```bash
nvm use        # Node 24 (.nvmrc)
corepack enable
pnpm install
cp .env.example .env
pnpm dev
```

## 기술 스택

React 19 · Vite · TypeScript · React Router · pnpm

## 폴더 구조 (FSD 라이트)

```
src/
├── app/        # 앱 진입점, 라우터, 레이아웃, 전역 스타일, Provider
├── pages/      # 라우트 하나당 폴더 하나 (페이지 조립)
├── features/   # 사용자 행동 단위 기능 (예: 덕메 초대, 일정 추가)
├── entities/   # 도메인 데이터 (예: concert, user) 타입·API·UI
└── shared/     # 도메인과 무관한 공용 코드 (컴포넌트, 훅, 유틸, API 클라이언트)
```

- import는 위에서 아래로만: `app → pages → features → entities → shared`
- 같은 레이어끼리는 서로 import하지 않아요 (예: `features/a` → `features/b` ❌)
- 경로 별칭: `@app/*`, `@pages/*`, `@features/*`, `@entities/*`, `@shared/*`
- 파일·폴더 이름은 kebab-case (예: `concert-detail-page.tsx`)

## 라우트

| 경로 | 화면 | 레이아웃 |
| --- | --- | --- |
| `/` | 홈 | 탭바 |
| `/calendar` | 캘린더 | 탭바 |
| `/guide` | 가이드 | 탭바 |
| `/dmate` | 덕메 | 탭바 |
| `/my` | 마이 | 탭바 |
| `/concerts/:concertId` | 공연 상세 | 기본 |
| `/login` | 로그인 | 기본 |

경로는 `src/app/router/path.ts`의 `ROUTE_PATH`로만 사용해요.
