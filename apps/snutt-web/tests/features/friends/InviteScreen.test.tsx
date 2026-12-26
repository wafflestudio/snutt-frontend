// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { friendQueries } from '@/api/friends';
import { InviteScreen } from '@/features/friends/components/InviteScreen';
import { fakeFriends, INVITE_TOKEN } from '../../msw/fake-friends';
import { FRIEND_RESPONSES } from '../../msw/fixtures';
import { server } from '../../msw/server';

const navigation = vi.hoisted(() => ({ search: '', replace: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(navigation.search),
  useRouter: () => ({ replace: navigation.replace }),
}));

const SENDER = { userId: 70003, nickname: '초대한친구', nicknameTag: '4563' };

const renderInvite = (token: string | null) => {
  navigation.search = token === null ? '' : `token=${encodeURIComponent(token)}`;
  const queryClient = new QueryClient();
  queryClient.setQueryData(friendQueries.list('active').queryKey, []);
  render(
    <QueryClientProvider client={queryClient}>
      <InviteScreen />
    </QueryClientProvider>,
  );
  return queryClient;
};

const accept = () => userEvent.click(screen.getByRole('button', { name: '수락' }));

beforeEach(() => navigation.replace.mockClear());

describe('친구 초대 받기', () => {
  it('수락을 눌러야 친구가 되고, 친구 목록을 다시 받게 한 뒤 친구 화면으로 간다', async () => {
    // 경로에 넣을 때 인코딩해야 하는 토큰
    const token = 'a/b?c#d%e';
    const fake = fakeFriends({ invites: { [token]: SENDER } });
    server.use(...fake.handlers);
    const queryClient = renderInvite(token);
    expect(fake.state.ACTIVE).toEqual([]);

    await accept();

    await waitFor(() => expect(navigation.replace).toHaveBeenCalledWith('/friends'));
    expect(fake.state.ACTIVE.map(({ userId }) => userId)).toEqual([70003]);
    expect(queryClient.getQueryState(friendQueries.list('active').queryKey)?.isInvalidated).toBe(true);
  });

  it.each([
    ['만료되었거나 모르는 링크', 'expired', '만료되었거나 잘못된 초대 링크입니다.'],
    ['내가 만든 링크', INVITE_TOKEN, '자신에게는 친구 요청을 보낼 수 없습니다.'],
    ['이미 친구', 'again', '이미 친구 관계입니다.'],
  ])('서버가 거절하면(%s) 서버 문구를 보여 준다', async (_, token, message) => {
    server.use(...fakeFriends({ ACTIVE: FRIEND_RESPONSES, invites: { again: FRIEND_RESPONSES[0] } }).handlers);
    renderInvite(token);

    await accept();

    expect(await screen.findByRole('alert')).toHaveTextContent(message);
    expect(screen.queryByRole('button', { name: '수락' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: '친구 화면으로 가기' })).toHaveAttribute('href', '/friends');
    expect(navigation.replace).not.toHaveBeenCalled();
  });

  it.each([null, '', '..'])('토큰이 없거나 잘못되면(%j) 수락 버튼이 없다', (token) => {
    renderInvite(token);

    expect(screen.getByText('초대 링크가 올바르지 않습니다.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '수락' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: '친구 화면으로 가기' })).toBeInTheDocument();
  });
});
