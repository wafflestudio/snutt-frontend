export type OsType = "ios" | "android";

/** v2 API 를 부를 때 필요한 값. 앱이 쿠키로 넣어 준다 (README 의 "앱과 주고받는 것") */
export type Credentials = {
  accessToken: string;
  osType: OsType;
  clientKey: string;
};
