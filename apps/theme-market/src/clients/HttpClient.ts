import { implSnuttV2Api, type SnuttV2Api } from "@sf/snutt-api";

import { Credentials } from "@/entities/Credentials";
import { ApiError } from "@/entities/Error";

const baseUrl =
  process.env.SERVER_SIDE_API_URL || process.env.NEXT_PUBLIC_API_URL;

/** 응답 본문. 게이트웨이의 502 HTML 처럼 JSON 이 아니면 null 로 둔다 */
const parseBody = (text: string): unknown => {
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
};

const toApiError = (status: number, data: unknown) => {
  const problem = (data && typeof data === "object" ? data : {}) as Record<
    string,
    unknown
  >;
  const text = (value: unknown) => (typeof value === "string" ? value : null);

  return new ApiError(
    status,
    text(problem.type),
    text(problem.title) ?? `요청 실패 (${status})`,
    text(problem.detail)
  );
};

/** 테마 마켓은 웹 클라이언트로 부른다. client key 는 배포할 때 .env 에 넣는다 */
const clientKey = process.env.NEXT_PUBLIC_CLIENT_KEY ?? "";

const createApi = () =>
  implSnuttV2Api({
    osType: "web",
    clientKey,
    httpClient: {
      call: async ({ method, path, body, headers }) => {
        const response = await fetch(baseUrl + path, {
          method: method.toUpperCase(),
          headers,
          body: body && JSON.stringify(body),
          cache: "no-store",
        });
        const text = await response.text();

        return { status: response.status, data: parseBody(text) };
      },
    },
  });

type Endpoint = keyof SnuttV2Api;

/** 엔드포인트 인자에서 토큰을 뺀 것. 토큰은 callApi 가 넣는다 */
type Input<E extends Endpoint> = Parameters<SnuttV2Api[E]> extends [
  infer A,
  ...unknown[],
]
  ? Omit<A, "token">
  : object;

type Output<E extends Endpoint> = Extract<
  Awaited<ReturnType<SnuttV2Api[E]>>,
  { status: 200 }
>["data"];

/**
 * v2 엔드포인트를 부른다. 2xx 가 아니면 ApiError 를 던진다.
 * 401 이면 access token 을 다시 받아야 한다. 서버 컴포넌트는 withSession, 클라이언트는 useAuthorizedRequest 가 처리한다.
 * `callApi(credentials, "GET /v2/themes/:themeId", { params: { themeId } })`
 */
export const callApi = async <E extends Endpoint>(
  credentials: Credentials,
  endpoint: E,
  ...[input]: keyof Input<E> extends never ? [] : [Input<E>]
): Promise<Output<E>> => {
  const call = createApi()[endpoint] as (
    args: object
  ) => Promise<{ status: number; data: unknown }>;

  const { status, data } = await call({
    ...input,
    token: credentials.accessToken,
  });

  if (status < 200 || status >= 300) throw toApiError(status, data);

  return data as Output<E>;
};
