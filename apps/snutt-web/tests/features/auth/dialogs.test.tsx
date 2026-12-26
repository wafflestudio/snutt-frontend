// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FindIdDialog } from '@/features/auth/components/FindIdDialog';
import { ResetPasswordDialog } from '@/features/auth/components/ResetPasswordDialog';
import { problem } from '../../msw/fixtures';
import { api, server } from '../../msw/server';

const renderWithQuery = (ui: ReactNode) =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })}>
      {ui}
    </QueryClientProvider>,
  );

// ── 아이디 찾기 ───────────────────────────────────────────────────────────────

describe('FindIdDialog', () => {
  it('이메일을 입력하고 전송하면 성공 메시지를 보여 준다', async () => {
    server.use(
      http.post(api('/v2/auth/id/find'), () => new HttpResponse(null, { status: 200 })),
    );
    const onOpenChange = vi.fn();
    renderWithQuery(<FindIdDialog open onOpenChange={onOpenChange} />);

    await userEvent.type(screen.getByRole('textbox', { name: '이메일' }), 'test@example.com');
    await userEvent.click(screen.getByRole('button', { name: '전송' }));

    await screen.findByText('이메일이 전송되었습니다.');
    // 성공 뒤 전송 버튼이 비활성화된다
    expect(screen.getByRole('button', { name: '전송' })).toBeDisabled();
  });

  it('서버 에러는 에러 메시지를 보여 준다', async () => {
    server.use(
      http.post(api('/v2/auth/id/find'), () =>
        HttpResponse.json(
          problem(500, 'internal-server-error', '서버 오류', '잠시 후 다시 시도해 주세요.'),
          { status: 500 },
        ),
      ),
    );
    renderWithQuery(<FindIdDialog open onOpenChange={vi.fn()} />);

    await userEvent.type(screen.getByRole('textbox', { name: '이메일' }), 'test@example.com');
    await userEvent.click(screen.getByRole('button', { name: '전송' }));

    await screen.findByRole('alert');
    expect(screen.getByRole('alert')).toHaveTextContent('잠시 후 다시 시도해 주세요.');
  });

  it('이메일을 비우면 전송 버튼이 비활성화된다', () => {
    renderWithQuery(<FindIdDialog open onOpenChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: '전송' })).toBeDisabled();
  });
});

// ── 비밀번호 재설정 ───────────────────────────────────────────────────────────

describe('ResetPasswordDialog', () => {
  /**
   * 정상 흐름 전체: 아이디 입력 → 코드 입력 → 새 비밀번호 → 완료
   * v2 엔드포인트: request → verify → confirm
   */
  it('3단계를 거쳐 완료하면 onDone 이 불린다', async () => {
    server.use(
      http.post(api('/v2/auth/password/reset/request'), () =>
        HttpResponse.json({ email: 'h**@example.com' }),
      ),
      http.post(api('/v2/auth/password/reset/verify'), () =>
        HttpResponse.json({ resetToken: 'tok-abc' }),
      ),
      http.post(api('/v2/auth/password/reset/confirm'), () =>
        new HttpResponse(null, { status: 200 }),
      ),
    );
    const onDone = vi.fn();
    const onOpenChange = vi.fn();
    renderWithQuery(
      <ResetPasswordDialog open onOpenChange={onOpenChange} onDone={onDone} />,
    );

    // 1단계: 아이디 입력
    await userEvent.type(screen.getByRole('textbox', { name: '아이디' }), 'snutt');
    await userEvent.click(screen.getByRole('button', { name: '다음' }));

    // 2단계: 가린 이메일 확인 + 코드 입력
    await screen.findByText(/h\*\*@example\.com/);
    await userEvent.type(screen.getByRole('textbox', { name: '인증코드' }), '123456');
    await userEvent.click(screen.getByRole('button', { name: '다음' }));

    // 3단계: 새 비밀번호
    await waitFor(() => expect(screen.getByLabelText('새 비밀번호')).toBeInTheDocument());
    await userEvent.type(screen.getByLabelText('새 비밀번호'), 'newpw123');
    await userEvent.type(screen.getByLabelText('새 비밀번호 확인'), 'newpw123');
    await userEvent.click(screen.getByRole('button', { name: '완료' }));

    await waitFor(() => expect(onDone).toHaveBeenCalled());
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('잘못된 코드를 입력하면 서버 에러 메시지를 보여 준다', async () => {
    server.use(
      http.post(api('/v2/auth/password/reset/request'), () =>
        HttpResponse.json({ email: 'h**@example.com' }),
      ),
      http.post(api('/v2/auth/password/reset/verify'), () =>
        HttpResponse.json(
          problem(400, 'invalid-verification-code', '코드 불일치', '인증코드가 올바르지 않습니다.'),
          { status: 400 },
        ),
      ),
    );
    renderWithQuery(
      <ResetPasswordDialog open onOpenChange={vi.fn()} onDone={vi.fn()} />,
    );

    // 1단계: 아이디 입력
    await userEvent.type(screen.getByRole('textbox', { name: '아이디' }), 'snutt');
    await userEvent.click(screen.getByRole('button', { name: '다음' }));

    // 2단계: 잘못된 코드 입력
    await waitFor(() => expect(screen.getByRole('textbox', { name: '인증코드' })).toBeInTheDocument());
    await userEvent.type(screen.getByRole('textbox', { name: '인증코드' }), 'wrong');
    await userEvent.click(screen.getByRole('button', { name: '다음' }));

    await screen.findByRole('alert');
    expect(screen.getByRole('alert')).toHaveTextContent('인증코드가 올바르지 않습니다.');
  });

  it('비밀번호 확인이 다르면 완료 버튼이 비활성화된다', async () => {
    server.use(
      http.post(api('/v2/auth/password/reset/request'), () =>
        HttpResponse.json({ email: 'h**@example.com' }),
      ),
      http.post(api('/v2/auth/password/reset/verify'), () =>
        HttpResponse.json({ resetToken: 'tok-abc' }),
      ),
    );
    renderWithQuery(
      <ResetPasswordDialog open onOpenChange={vi.fn()} onDone={vi.fn()} />,
    );

    // 1단계
    await userEvent.type(screen.getByRole('textbox', { name: '아이디' }), 'snutt');
    await userEvent.click(screen.getByRole('button', { name: '다음' }));

    // 2단계
    await waitFor(() => expect(screen.getByRole('textbox', { name: '인증코드' })).toBeInTheDocument());
    await userEvent.type(screen.getByRole('textbox', { name: '인증코드' }), '123456');
    await userEvent.click(screen.getByRole('button', { name: '다음' }));

    // 3단계: 비밀번호 불일치
    await waitFor(() => expect(screen.getByLabelText('새 비밀번호')).toBeInTheDocument());
    await userEvent.type(screen.getByLabelText('새 비밀번호'), 'newpw123');
    await userEvent.type(screen.getByLabelText('새 비밀번호 확인'), 'different');

    expect(screen.getByRole('button', { name: '완료' })).toBeDisabled();
    await screen.findByRole('alert');
    expect(screen.getByRole('alert')).toHaveTextContent('비밀번호가 서로 다릅니다');
  });

  it('아이디를 비우면 다음 버튼이 비활성화된다', () => {
    renderWithQuery(
      <ResetPasswordDialog open onOpenChange={vi.fn()} onDone={vi.fn()} />,
    );
    expect(screen.getByRole('button', { name: '다음' })).toBeDisabled();
  });
});
