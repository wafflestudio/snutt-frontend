import { isUnauthorized } from "@/entities/Error";

import { SessionRefresh } from "./SessionRefresh";

/**
 * 서버 컴포넌트를 그린다. API 가 401 이면(access token 만료) 대신 SessionRefresh 를 그려
 * 앱에서 새 토큰을 받은 뒤 다시 그린다. 다른 에러는 그대로 던진다.
 */
export const withSession = async (
  render: () => Promise<JSX.Element>
): Promise<JSX.Element> => {
  try {
    return await render();
  } catch (err) {
    if (isUnauthorized(err)) return <SessionRefresh key={Date.now()} />;
    throw err;
  }
};
