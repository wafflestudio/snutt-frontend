/** 로그인 화면 주소. 로그인하면 next 로 돌아간다 */
export const getLoginPath = (next: string) => (next === '/' ? '/login' : `/login?next=${encodeURIComponent(next)}`);

/** 경로를 풀어 볼 때만 쓰는 가짜 origin */
const BASE = 'http://snutt.invalid';

/**
 * 로그인 뒤 돌아갈 곳. 이 사이트 안의 경로만 받는다 (`//다른사이트` 나 `https://…` 로 보내지 않는다)
 * `?next=/friends` → '/friends', 없거나 잘못되면 '/'
 *
 * 글자만 비교하지 않고 브라우저처럼 URL 로 풀어 본다. 브라우저는 탭 · 줄바꿈을 지우고 읽어서 `/<탭>/다른사이트` 도 `//다른사이트` 가 된다
 */
export const getNextPath = (search: string) => {
  const next = new URLSearchParams(search).get('next');
  if (!next?.startsWith('/') || !URL.canParse(next, BASE)) return '/';
  const { origin, pathname } = new URL(next, BASE);
  return origin === BASE && !pathname.startsWith('//') ? next : '/';
};
