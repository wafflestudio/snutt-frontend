# SNUTT 테마 마켓

SNUTT iOS · Android 앱이 웹뷰로 여는 테마 마켓이다. Next.js 14 (app router) 로 만들었고, 서버 컴포넌트가 SNUTT v2 API 를 부른다. API 호출은 `@sf/snutt-api` (`packages/snutt-api`) 의 v2 엔드포인트를 쓴다.

## 개발

```bash
# 저장소 루트에서
yarn
cd apps/theme-market
cp .env.dev .env.local
yarn dev
```

앱 밖(브라우저)에서 열면 아래 쿠키가 없어 API 가 실패한다. 확인하려면 개발자 도구에서 쿠키를 직접 넣는다.

배포 이미지는 저장소 루트를 빌드 컨텍스트로 만든다 (`docker build -f apps/theme-market/Dockerfile .`). 워크스페이스 패키지 `@sf/snutt-api` 를 함께 넣어야 해서다.

## 앱과 주고받는 것

앱 쪽에서 구현해야 하는 약속이다. 웹은 refresh token 을 받지 않는다. 토큰 갱신은 앱이 자기 refresh token 으로 하고, 웹은 새 access token 만 받는다.

### 1. 쿠키 (앱 → 웹)

웹뷰를 열기 전에 테마 마켓 도메인에 아래 쿠키를 넣는다. 서버 컴포넌트가 요청마다 읽는다.

| 쿠키 | 값 | 설명 |
| --- | --- | --- |
| `x-access-token` | v2 access token (JWT) | `Authorization: Bearer` 로 보낸다. 2시간 짜리라 만료되면 아래 갱신 흐름을 탄다. **v1 토큰이 아니다** |
| `x-os-type` | `ios` \| `android` | v2 의 `x-os-type` 헤더로 보낸다. 없거나 다른 값이면 `ios` 로 본다 |
| `x-client-key` | 앱의 client key | v2 의 `x-client-key` 헤더로 보낸다. `x-os-type` 과 짝이 맞아야 한다 (안 맞으면 403 `wrong-api-key`) |
| `theme` | `light` \| `dark` | 기존과 같다 |

### 2. 웹 → 앱 메시지

웹이 앱에 보내는 메시지는 JSON 객체 하나다.

- iOS: `window.webkit.messageHandlers.snutt.postMessage(message)` — `WKUserContentController` 에 이름 `snutt` 으로 핸들러를 등록한다. `message` 는 객체 그대로 온다.
- Android: `window.SnuttAndroid.postMessage(JSON.stringify(message))` — `addJavascriptInterface(..., "SnuttAndroid")` 로 `@JavascriptInterface fun postMessage(message: String)` 을 등록한다. `message` 는 JSON 문자열이다.

| `type` | 언제 | 앱이 할 일 |
| --- | --- | --- |
| `refreshAccessToken` | API 가 401 을 받았을 때 (access token 만료 · 없음) | refresh token 으로 `POST /v2/auth/refresh` 를 부르고, 3 의 순서로 새 토큰을 넘긴다 |
| `sessionExpired` | 새 토큰을 받지 못했을 때 (앱이 `null` 을 줌 · 10초 안에 답 없음) | 선택. 웹뷰를 닫거나 로그인 화면으로 보낸다. 웹은 "로그인이 만료되었어요" 문구를 보여준다 |

예: `{ "type": "refreshAccessToken" }`

### 3. 앱 → 웹: 새 access token

`refreshAccessToken` 을 받으면 앱은

1. refresh token 으로 토큰을 갱신하고 (refresh token 은 갱신할 때마다 바뀌므로 앱이 새것을 저장한다)
2. **`x-access-token` 쿠키를 새 access token 으로 바꾼 뒤** (서버 컴포넌트를 다시 그릴 때 이 쿠키를 읽는다)
3. `window.setAccessToken("<새 access token>")` 을 부른다.

갱신에 실패했으면 `window.setAccessToken(null)` 을 부른다. 웹은 10초 안에 답이 없어도 실패로 본다.

`changeTheme` 처럼 앱이 `evaluateJavaScript` (iOS) · `evaluateJavascript` (Android) 로 부르면 된다. 요청이 없을 때 불러도 된다 (웹이 들고 있는 토큰만 바꾼다).

### 웹이 하는 일

- 여러 요청이 한꺼번에 401 을 받아도 `refreshAccessToken` 은 한 번만 보내고, 받은 토큰으로 요청들을 한 번씩 다시 보낸다 (`src/clients/NativeBridge.ts`, `useAuthorizedRequest`).
- 페이지를 처음 열거나 다시 열 때 서버에서 401 을 받으면, 빈 화면 대신 위 흐름으로 새 토큰을 받고 `router.refresh()` 로 다시 그린다 (`src/app/_components/Session`). 새 쿠키로도 30초 안에 세 번 넘게 401 이면 멈추고 만료 문구를 보여준다.
