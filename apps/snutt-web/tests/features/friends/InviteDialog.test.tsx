// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FriendsScreen } from '@/features/friends/components/FriendsScreen';
import { fakeFriends, INVITE_TOKEN } from '../../msw/fake-friends';
import { FRIEND_RESPONSES, problem } from '../../msw/fixtures';
import { api, server } from '../../msw/server';

const INVITE_URL = () => `${window.location.origin}/friends/invite?token=${encodeURIComponent(INVITE_TOKEN)}`;

/** SDK 를 이미 불러온 것처럼 둔다 */
const stubKakao = () => {
  vi.stubEnv('NEXT_PUBLIC_KAKAO_JS_KEY', 'test-kakao-key');
  const kakao = { init: vi.fn(), isInitialized: () => false, Share: { sendDefault: vi.fn() } };
  vi.stubGlobal('Kakao', kakao);
  return kakao;
};

const openDialog = async () => {
  const user = userEvent.setup();
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={queryClient}>
      <FriendsScreen />
    </QueryClientProvider>,
  );
  await user.click(await screen.findByRole('button', { name: '카카오톡 친구 초대' }));
  return { user, dialog: within(await screen.findByRole('dialog', { name: '카카오톡 친구 초대' })) };
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('카카오톡 친구 초대', () => {
  it('초대 링크를 만들어 보여 주고 복사한다', async () => {
    server.use(...fakeFriends({ ACTIVE: FRIEND_RESPONSES }).handlers);
    const { user, dialog } = await openDialog();

    await waitFor(() => expect(dialog.getByRole('textbox', { name: '초대 링크' })).toHaveValue(INVITE_URL()));
    await user.click(dialog.getByRole('button', { name: '링크 복사' }));

    expect(await dialog.findByRole('button', { name: '복사됨' })).toBeInTheDocument();
    expect(dialog.getByRole('status')).toHaveTextContent('초대 링크를 복사했습니다.');
    expect(await navigator.clipboard.readText()).toBe(INVITE_URL());
  });

  it('링크를 만들지 못하면 서버 문구를 보여 주고 다시 시도한다', async () => {
    server.use(
      http.get(
        api('/v2/friends/generate-link'),
        () =>
          HttpResponse.json(problem(500, 'internal-server-error', '서버 오류', '잠시 후 다시 시도해 주세요.'), {
            status: 500,
          }),
        { once: true },
      ),
      ...fakeFriends({ ACTIVE: FRIEND_RESPONSES }).handlers,
    );
    const { user, dialog } = await openDialog();

    expect(await dialog.findByRole('alert')).toHaveTextContent('잠시 후 다시 시도해 주세요.');
    await user.click(dialog.getByRole('button', { name: '다시 시도' }));

    await waitFor(() => expect(dialog.getByRole('textbox', { name: '초대 링크' })).toHaveValue(INVITE_URL()));
  });

  it('카카오 키가 없으면 링크 복사만 남긴다', async () => {
    vi.stubEnv('NEXT_PUBLIC_KAKAO_JS_KEY', '');
    server.use(...fakeFriends({ ACTIVE: FRIEND_RESPONSES }).handlers);
    const { dialog } = await openDialog();

    expect(dialog.getByRole('button', { name: '링크 복사' })).toBeInTheDocument();
    expect(dialog.queryByRole('button', { name: '카카오톡으로 보내기' })).not.toBeInTheDocument();
  });

  it('카카오톡으로 보내기는 링크를 담은 텍스트 메시지를 보낸다', async () => {
    const kakao = stubKakao();
    server.use(...fakeFriends({ ACTIVE: FRIEND_RESPONSES }).handlers);
    const { user, dialog } = await openDialog();

    const send = dialog.getByRole('button', { name: '카카오톡으로 보내기' });
    await waitFor(() => expect(send).toBeEnabled());
    await user.click(send);

    expect(kakao.init).toHaveBeenCalledWith('test-kakao-key');
    expect(kakao.Share.sendDefault).toHaveBeenCalledWith(
      expect.objectContaining({ objectType: 'text', link: { mobileWebUrl: INVITE_URL(), webUrl: INVITE_URL() } }),
    );
  });

  it('SDK 를 받지 못하면 카카오톡 버튼을 감춘다', async () => {
    vi.stubEnv('NEXT_PUBLIC_KAKAO_JS_KEY', 'test-kakao-key');
    server.use(...fakeFriends({ ACTIVE: FRIEND_RESPONSES }).handlers);
    const { dialog } = await openDialog();

    expect(dialog.getByRole('button', { name: '카카오톡으로 보내기' })).toBeDisabled();
    // jsdom 은 바깥 스크립트를 받지 않으므로 실패를 직접 알린다
    const script = document.head.querySelector('script[src*="kakao"]');
    script?.dispatchEvent(new Event('error'));

    await waitFor(() => expect(dialog.queryByRole('button', { name: '카카오톡으로 보내기' })).not.toBeInTheDocument());
    expect(dialog.getByRole('button', { name: '링크 복사' })).toBeInTheDocument();
  });
});
