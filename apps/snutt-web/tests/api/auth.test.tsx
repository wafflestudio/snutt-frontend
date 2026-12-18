// @vitest-environment jsdom
import { QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import {
  useFindId,
  usePasswordResetConfirm,
  usePasswordResetRequest,
  usePasswordResetVerify,
} from '@/api/auth';
import { clearAuthTokens } from '@/api/client';
import { createQueryClient } from '@/api/query-client';
import { problem } from '../msw/fixtures';
import { api, server } from '../msw/server';

afterEach(() => clearAuthTokens());

const setup = () => {
  const queryClient = createQueryClient();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return { queryClient, wrapper };
};

describe('비밀번호 재설정 API', () => {
  it('request: 아이디를 보내면 가린 이메일을 돌려준다', async () => {
    let body: unknown;
    server.use(
      http.post(api('/v2/auth/password/reset/request'), async ({ request }) => {
        body = await request.json();
        return HttpResponse.json({ email: 'h**@example.com' });
      }),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => usePasswordResetRequest(), { wrapper });
    act(() => result.current.mutate({ localId: 'snutt' }));
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(body).toEqual({ localId: 'snutt' });
    expect(result.current.data).toMatchObject({ email: 'h**@example.com' });
  });

  it('request: 존재하지 않는 아이디는 에러를 던진다', async () => {
    server.use(
      http.post(api('/v2/auth/password/reset/request'), () =>
        HttpResponse.json(
          problem(404, 'user-not-found', '사용자 없음', '가입되지 않은 아이디입니다.'),
          { status: 404 },
        ),
      ),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => usePasswordResetRequest(), { wrapper });
    act(() => result.current.mutate({ localId: 'nobody' }));
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toMatchObject({ status: 404, detail: '가입되지 않은 아이디입니다.' });
  });

  it('verify: 아이디와 코드를 보내면 resetToken 을 돌려준다', async () => {
    let body: unknown;
    server.use(
      http.post(api('/v2/auth/password/reset/verify'), async ({ request }) => {
        body = await request.json();
        return HttpResponse.json({ resetToken: 'tok-abc' });
      }),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => usePasswordResetVerify(), { wrapper });
    act(() => result.current.mutate({ localId: 'snutt', code: '123456' }));
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(body).toEqual({ localId: 'snutt', code: '123456' });
    expect(result.current.data).toMatchObject({ resetToken: 'tok-abc' });
  });

  it('verify: 잘못된 코드는 에러를 던진다', async () => {
    server.use(
      http.post(api('/v2/auth/password/reset/verify'), () =>
        HttpResponse.json(
          problem(400, 'invalid-verification-code', '코드 불일치', '인증코드가 올바르지 않습니다.'),
          { status: 400 },
        ),
      ),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => usePasswordResetVerify(), { wrapper });
    act(() => result.current.mutate({ localId: 'snutt', code: 'wrong' }));
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toMatchObject({ detail: '인증코드가 올바르지 않습니다.' });
  });

  it('confirm: resetToken 과 새 비밀번호를 보내면 성공한다 (응답 본문 없음)', async () => {
    let body: unknown;
    server.use(
      http.post(api('/v2/auth/password/reset/confirm'), async ({ request }) => {
        body = await request.json();
        return new HttpResponse(null, { status: 200 });
      }),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => usePasswordResetConfirm(), { wrapper });
    act(() => result.current.mutate({ resetToken: 'tok-abc', newPassword: 'newpw123' }));
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(body).toEqual({ resetToken: 'tok-abc', newPassword: 'newpw123' });
    expect(result.current.data).toBeNull();
  });

  it('confirm: 잘못된 비밀번호 형식은 에러를 던진다', async () => {
    server.use(
      http.post(api('/v2/auth/password/reset/confirm'), () =>
        HttpResponse.json(
          problem(400, 'invalid-password', '비밀번호 형식 오류', '비밀번호는 영문과 숫자 모두를 포함하는 6~20자여야 합니다'),
          { status: 400 },
        ),
      ),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => usePasswordResetConfirm(), { wrapper });
    act(() => result.current.mutate({ resetToken: 'tok-abc', newPassword: 'tooshort' }));
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toMatchObject({ detail: '비밀번호는 영문과 숫자 모두를 포함하는 6~20자여야 합니다' });
  });
});

describe('아이디 찾기 API', () => {
  it('이메일을 보내면 성공한다 (응답 본문 없음)', async () => {
    let body: unknown;
    server.use(
      http.post(api('/v2/auth/id/find'), async ({ request }) => {
        body = await request.json();
        return new HttpResponse(null, { status: 200 });
      }),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => useFindId(), { wrapper });
    act(() => result.current.mutate({ email: 'test@example.com' }));
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(body).toEqual({ email: 'test@example.com' });
    expect(result.current.data).toBeNull();
  });

  it('서버 에러는 에러를 던진다', async () => {
    server.use(
      http.post(api('/v2/auth/id/find'), () =>
        HttpResponse.json(
          problem(500, 'internal-server-error', '서버 오류', '잠시 후 다시 시도해 주세요.'),
          { status: 500 },
        ),
      ),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => useFindId(), { wrapper });
    act(() => result.current.mutate({ email: 'test@example.com' }));
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toMatchObject({ status: 500 });
  });
});
