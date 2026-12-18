declare module '@env' {
  export const API_URL: string;
  export const ASSET_URL: string;
  /** v2 API 클라이언트 키. CI 는 시크릿에서, 로컬은 .env.local 에 설정한다. */
  export const CLIENT_KEY: string | undefined;
}
