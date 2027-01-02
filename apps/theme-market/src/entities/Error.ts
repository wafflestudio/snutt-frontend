/** v2 의 에러 응답 (RFC 7807 problem detail). `type` 은 `/problems/invalid-access-token` 같은 값 */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly type: string | null,
    readonly title: string,
    readonly detail: string | null
  ) {
    super(detail ?? title);
    this.name = "ApiError";
  }
}

/** 앱에서 새 access token 을 받지 못했을 때 (갱신 실패 · 시간 초과 · 앱 밖에서 열었을 때) */
export class SessionExpiredError extends Error {
  constructor() {
    super("로그인이 만료되었어요. 앱을 다시 실행해 주세요.");
    this.name = "SessionExpiredError";
  }
}

/** access token 이 없거나 만료되어 다시 받아야 하는 에러 */
export const isUnauthorized = (error: unknown) =>
  error instanceof ApiError && error.status === 401;

/** 사용자에게 보여줄 에러 문구 */
export const getErrorMessage = (error: unknown) => {
  if (error instanceof ApiError) return error.detail || error.title;
  if (error instanceof SessionExpiredError) return error.message;
  return "알 수 없는 오류가 발생했어요.";
};
