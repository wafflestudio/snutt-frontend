import type { SnuttV2 } from '@sf/snutt-api';
import { http, HttpResponse } from 'msw';
import { problem } from './fixtures';
import { api } from './server';

type ServerFriendState = 'ACTIVE' | 'REQUESTED' | 'REQUESTING';

type FakeFriendsOptions = Partial<Record<ServerFriendState, readonly SnuttV2.FriendResponse[]>> & {
  /** 친구 관계 ID → 친구의 학기별 기본 시간표 */
  primaryTables?: Record<number, readonly SnuttV2.TimetableResponse[]>;
  /** 닉네임으로 친구 요청을 보낼 수 있는 사용자. 요청을 보내면 이 정보로 보낸 요청에 들어간다 */
  users?: readonly Pick<SnuttV2.FriendResponse, 'userId' | 'nickname' | 'nicknameTag'>[];
  /** 다른 사용자가 보낸 초대 토큰 → 보낸 사람 */
  invites?: Record<string, Pick<SnuttV2.FriendResponse, 'userId' | 'nickname' | 'nicknameTag'>>;
};

/** 가짜 서버가 만들어 주는 내 초대 토큰. 경로 · 쿼리에서 인코딩해야 하는 글자를 섞었다 */
export const INVITE_TOKEN = 'my+invite/token=';

/**
 * 친구 화면 테스트용 가짜 서버. 상태별 친구 목록을 메모리에 두고 v2 처럼 응답한다.
 * - 수락하면 받은 요청에서 친구로 옮기고, 거절하면 받은 요청에서 지운다 (응답 본문 없음)
 * - 친구의 학기 목록은 기본 시간표가 있는 학기를 최근 학기부터 준다. 그 학기에 기본 시간표가 없으면 404 `primary-timetable-not-found`
 * - 닉네임으로 요청하면 `users` 에서 찾아 보낸 요청에 넣는다. 없는 닉네임은 404 `user-not-found`, 이미 목록에 있으면 409 `friend-already-exists`
 * - 친구를 지우면(DELETE) 어느 목록에 있든 지운다 (응답 본문 없음). 이름을 바꾸면 바뀐 친구를 준다
 * - 초대 링크 토큰은 `INVITE_TOKEN`. 그것을 수락하면 400(자기 링크), `invites` 의 토큰이면 보낸 사람이 친구가 된다.
 *   모르는 토큰은 404, 이미 친구면 409
 * - 없는 친구 관계는 404 `friend-not-found`
 * (오류의 type · 문구는 명세에 없어 테스트용으로 정했다)
 */
export const fakeFriends = (initial: FakeFriendsOptions) => {
  const state: Record<ServerFriendState, SnuttV2.FriendResponse[]> = {
    ACTIVE: structuredClone([...(initial.ACTIVE ?? [])]),
    REQUESTED: structuredClone([...(initial.REQUESTED ?? [])]),
    REQUESTING: structuredClone([...(initial.REQUESTING ?? [])]),
  };

  const primaryTables = initial.primaryTables ?? {};
  /** 친구 탭에 있는 친구의 기본 시간표 목록. 친구가 아니면 null */
  const tablesOf = (friendId: string) =>
    state.ACTIVE.some(({ id }) => String(id) === friendId) ? (primaryTables[Number(friendId)] ?? []) : null;

  const notFound = () =>
    HttpResponse.json(problem(404, 'friend-not-found', '찾을 수 없음', '친구 정보가 없습니다.'), { status: 404 });

  /** 받은 요청에서 꺼낸다. 없으면 null */
  const takeRequested = (friendId: string) => {
    const index = state.REQUESTED.findIndex(({ id }) => String(id) === friendId);
    return index < 0 ? null : state.REQUESTED.splice(index, 1)[0];
  };

  const users = initial.users ?? [];
  let nextId = 1000;
  const all = () => [...state.ACTIVE, ...state.REQUESTED, ...state.REQUESTING];
  const findActive = (friendId: string) => state.ACTIVE.find(({ id }) => String(id) === friendId);

  const reject = (status: number, type: string, detail: string) =>
    HttpResponse.json(problem(status, type, '요청 실패', detail), { status });

  const handlers = [
    http.get(api('/v2/friends/generate-link'), () => HttpResponse.json({ requestToken: INVITE_TOKEN })),
    http.post(api('/v2/friends/accept-link/:requestToken'), ({ params }) => {
      const token = String(params.requestToken);
      if (token === INVITE_TOKEN) return reject(400, 'invalid-friend', '자신에게는 친구 요청을 보낼 수 없습니다.');
      const sender = initial.invites?.[token];
      if (!sender) return reject(404, 'friend-link-not-found', '만료되었거나 잘못된 초대 링크입니다.');
      if (state.ACTIVE.some(({ userId }) => userId === sender.userId))
        return reject(409, 'friend-already-exists', '이미 친구 관계입니다.');
      const friend: SnuttV2.FriendResponse = { id: nextId++, ...sender, createdAt: 1760000000000 };
      state.ACTIVE.push(friend);
      return HttpResponse.json(friend);
    }),
    http.post(api('/v2/friends'), async ({ request }) => {
      const body = (await request.json()) as SnuttV2.FriendRequest;
      const user = users.find(
        ({ nickname, nicknameTag }) => nickname === body.nickname && nicknameTag === body.nicknameTag,
      );
      if (!user)
        return HttpResponse.json(problem(404, 'user-not-found', '찾을 수 없음', '존재하지 않는 닉네임입니다.'), {
          status: 404,
        });
      if (all().some(({ userId }) => userId === user.userId))
        return HttpResponse.json(problem(409, 'friend-already-exists', '충돌', '이미 친구 관계입니다.'), {
          status: 409,
        });
      const friend: SnuttV2.FriendResponse = { id: nextId++, ...user, createdAt: 1760000000000 };
      state.REQUESTING.push(friend);
      return HttpResponse.json(friend);
    }),
    http.delete(api('/v2/friends/:friendId'), ({ params }) => {
      const friendId = String(params.friendId);
      const key = (['ACTIVE', 'REQUESTED', 'REQUESTING'] as const).find((k) =>
        state[k].some(({ id }) => String(id) === friendId),
      );
      if (!key) return notFound();
      state[key] = state[key].filter(({ id }) => String(id) !== friendId);
      return new HttpResponse(null, { status: 200 });
    }),
    http.patch(api('/v2/friends/:friendId/display-name'), async ({ params, request }) => {
      const friend = findActive(String(params.friendId));
      if (!friend) return notFound();
      friend.displayName = ((await request.json()) as SnuttV2.UpdateFriendDisplayNameRequest).displayName;
      return HttpResponse.json(friend);
    }),
    http.get(api('/v2/friends'), ({ request }) => {
      const key = new URL(request.url).searchParams.get('state');
      if (key !== 'ACTIVE' && key !== 'REQUESTED' && key !== 'REQUESTING')
        return HttpResponse.json(problem(400, 'invalid-parameter', '잘못된 요청', '파라미터 값 오류'), {
          status: 400,
        });
      return HttpResponse.json(state[key]);
    }),
    http.post(api('/v2/friends/:friendId/accept'), ({ params }) => {
      const friend = takeRequested(String(params.friendId));
      if (!friend) return notFound();
      state.ACTIVE.push(friend);
      return HttpResponse.json(friend);
    }),
    http.post(api('/v2/friends/:friendId/decline'), ({ params }) =>
      takeRequested(String(params.friendId)) ? new HttpResponse(null, { status: 200 }) : notFound(),
    ),
    http.get(api('/v2/friends/:friendId/coursebooks'), ({ params }) => {
      const tables = tablesOf(String(params.friendId));
      if (!tables) return notFound();
      return HttpResponse.json(
        tables
          .map(({ year, semester }) => ({ year, semester }))
          .sort((a, b) => b.year - a.year || b.semester - a.semester),
      );
    }),
    http.get(api('/v2/friends/:friendId/primary-table'), ({ params, request }) => {
      const tables = tablesOf(String(params.friendId));
      if (!tables) return notFound();
      const query = new URL(request.url).searchParams;
      const table = tables.find(
        ({ year, semester }) => String(year) === query.get('year') && String(semester) === query.get('semester'),
      );
      return table
        ? HttpResponse.json(table)
        : HttpResponse.json(
            problem(404, 'primary-timetable-not-found', '대표 시간표 없음', '대표 시간표가 존재하지 않습니다'),
            { status: 404 },
          );
    }),
  ];

  return { handlers, state };
};
