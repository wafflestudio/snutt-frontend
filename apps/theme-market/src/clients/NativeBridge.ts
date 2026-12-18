import { SessionExpiredError } from "@/entities/Error";

/**
 * 웹뷰를 연 앱(iOS · Android)과 주고받는 것. 자세한 약속은 README 의 "앱과 주고받는 것".
 *
 * 웹 → 앱: postMessage 로 메시지를 보낸다
 * 앱 → 웹: window.setAccessToken(token) 을 부른다 (UserStoreProvider 가 등록)
 */
export type NativeMessage =
  | { type: "refreshAccessToken" }
  | { type: "sessionExpired" };

/** 앱으로 메시지를 보낸다. 앱 안에서 열리지 않았으면 false */
export const postToNative = (message: NativeMessage) => {
  if (typeof window === "undefined") return false;

  const ios = window.webkit?.messageHandlers?.snutt;
  if (ios) {
    ios.postMessage(message);
    return true;
  }

  const android = window.SnuttAndroid;
  if (android) {
    android.postMessage(JSON.stringify(message));
    return true;
  }

  return false;
};

/** 앱이 이 시간 안에 setAccessToken 을 부르지 않으면 갱신 실패로 본다 */
const REFRESH_TIMEOUT_MS = 10_000;

let pending: Promise<string> | null = null;
let settle: ((token: string | null) => void) | null = null;

/**
 * 앱에 새 access token 을 달라고 하고, 받은 토큰을 돌려준다.
 * 여러 요청이 한꺼번에 401 을 받아도 앱에는 한 번만 요청한다 (앱의 refresh token 은 쓸 때마다 바뀐다).
 * 앱이 null 을 주거나, 시간 안에 답하지 않거나, 앱 밖에서 열렸으면 SessionExpiredError 로 실패하고 앱에 sessionExpired 를 보낸다.
 */
export const requestAccessToken = () => {
  if (pending) return pending;

  const request = new Promise<string>((resolve, reject) => {
    const timer = setTimeout(() => settle?.(null), REFRESH_TIMEOUT_MS);

    settle = (token) => {
      clearTimeout(timer);
      settle = null;

      if (token) {
        resolve(token);
      } else {
        postToNative({ type: "sessionExpired" });
        reject(new SessionExpiredError());
      }
    };

    if (!postToNative({ type: "refreshAccessToken" })) settle(null);
  });

  pending = request;
  request
    .catch(() => {})
    .finally(() => {
      if (pending === request) pending = null;
    });

  return request;
};

/** 앱이 window.setAccessToken 으로 준 토큰을 기다리던 요청에 넘긴다. 기다리는 요청이 없으면 아무것도 하지 않는다 */
export const receiveAccessToken = (token: string | null) => {
  settle?.(token);
};
