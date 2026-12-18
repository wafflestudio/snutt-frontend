'use client';

import { type FormEvent, useState } from 'react';
import {
  usePasswordResetConfirm,
  usePasswordResetRequest,
  usePasswordResetVerify,
} from '@/api/auth';
import { getFailureMessage } from '@/api/errors';
import { Button } from '@/shared/ui/Button';
import { Dialog, DialogCloseButton, DialogTitle } from '@/shared/ui/Dialog';
import { TextField } from '@/shared/ui/TextField';

/**
 * 비밀번호 재설정 다이얼로그 (3-3).
 *
 * v2 흐름:
 *  1. request  — 아이디 입력 → 가린 이메일로 인증코드 전송 (`POST /v2/auth/password/reset/request`)
 *  2. verify   — 코드 입력 → resetToken 반환 (`POST /v2/auth/password/reset/verify`)
 *  3. confirm  — 새 비밀번호 입력 (`POST /v2/auth/password/reset/confirm`)
 *
 * Figma 에 웹 전용 화면이 없어, 예전 웹 디자인 흐름을 v2 엔드포인트와 현재 토큰·공용 컴포넌트로 구현했다.
 * (디자인 문의 4-12 항목 3)
 */
export function ResetPasswordDialog({
  open,
  onOpenChange,
  onDone,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** 재설정 완료 뒤 토스트 메시지를 보여 주는 콜백 */
  onDone: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} className="w-80 p-6">
      <div className="flex items-center justify-between">
        <DialogTitle>비밀번호 재설정</DialogTitle>
        <DialogCloseButton />
      </div>
      {/* 열릴 때마다 초기화되도록 open 이 true 일 때만 그린다 */}
      {open && <ResetPasswordForm onOpenChange={onOpenChange} onDone={onDone} />}
    </Dialog>
  );
}

type Step =
  | { kind: 'id' }
  | { kind: 'code'; localId: string; maskedEmail: string }
  | { kind: 'password'; localId: string; resetToken: string };

function ResetPasswordForm({
  onOpenChange,
  onDone,
}: {
  onOpenChange: (open: boolean) => void;
  onDone: () => void;
}) {
  const [step, setStep] = useState<Step>({ kind: 'id' });

  return (
    <div className="mt-5 flex flex-col gap-4">
      {step.kind === 'id' && (
        <IdStep
          onNext={(localId, maskedEmail) => setStep({ kind: 'code', localId, maskedEmail })}
        />
      )}
      {step.kind === 'code' && (
        <CodeStep
          localId={step.localId}
          maskedEmail={step.maskedEmail}
          onNext={(resetToken) => setStep({ kind: 'password', localId: step.localId, resetToken })}
        />
      )}
      {step.kind === 'password' && (
        <PasswordStep
          resetToken={step.resetToken}
          onDone={() => {
            onOpenChange(false);
            onDone();
          }}
        />
      )}
    </div>
  );
}

function IdStep({ onNext }: { onNext: (localId: string, maskedEmail: string) => void }) {
  const [localId, setLocalId] = useState('');
  const request = usePasswordResetRequest();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    request.mutate(
      { localId: localId.trim() },
      { onSuccess: (data) => onNext(localId.trim(), data?.email ?? '') },
    );
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <p className="text-14-regular text-plain">아래에 아이디를 입력해 주세요.</p>
      <TextField
        aria-label="아이디"
        placeholder="아이디"
        autoComplete="username"
        value={localId}
        onChange={(event) => setLocalId(event.target.value)}
        disabled={request.isPending}
      />
      {request.error && (
        <p role="alert" className="text-13-regular text-warning">
          {getFailureMessage(request.error)}
        </p>
      )}
      <Button type="submit" disabled={!localId.trim() || request.isPending} className="w-full">
        다음
      </Button>
    </form>
  );
}

function CodeStep({
  localId,
  maskedEmail,
  onNext,
}: {
  localId: string;
  maskedEmail: string;
  onNext: (resetToken: string) => void;
}) {
  const [code, setCode] = useState('');
  const verify = usePasswordResetVerify();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    verify.mutate(
      { localId, code: code.trim() },
      { onSuccess: (data) => onNext(data?.resetToken ?? '') },
    );
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <p className="text-14-regular text-plain">
        {maskedEmail ? (
          <>
            <span className="font-medium">{maskedEmail}</span>로 인증코드를 전송했습니다.
          </>
        ) : (
          '이메일로 인증코드를 전송했습니다.'
        )}
      </p>
      <TextField
        aria-label="인증코드"
        placeholder="인증코드"
        autoComplete="one-time-code"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        disabled={verify.isPending}
      />
      {verify.error && (
        <p role="alert" className="text-13-regular text-warning">
          {getFailureMessage(verify.error)}
        </p>
      )}
      <Button type="submit" disabled={!code.trim() || verify.isPending} className="w-full">
        다음
      </Button>
    </form>
  );
}

function PasswordStep({
  resetToken,
  onDone,
}: {
  resetToken: string;
  onDone: () => void;
}) {
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const confirm = usePasswordResetConfirm();

  const mismatch = passwordConfirm !== '' && password !== passwordConfirm;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    confirm.mutate({ resetToken, newPassword: password }, { onSuccess: onDone });
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <p className="text-14-regular text-plain">새 비밀번호를 입력해 주세요.</p>
      <TextField
        type="password"
        aria-label="새 비밀번호"
        aria-describedby="new-password-rule"
        placeholder="새 비밀번호"
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        disabled={confirm.isPending}
      />
      <p id="new-password-rule" className="text-12-medium text-alternative">
        영문과 숫자를 모두 포함한 6~20자
      </p>
      <TextField
        type="password"
        aria-label="새 비밀번호 확인"
        aria-invalid={mismatch}
        placeholder="새 비밀번호 확인"
        autoComplete="new-password"
        value={passwordConfirm}
        onChange={(event) => setPasswordConfirm(event.target.value)}
        disabled={confirm.isPending}
      />
      {mismatch && (
        <p role="alert" className="text-13-regular text-warning">
          비밀번호가 서로 다릅니다
        </p>
      )}
      {confirm.error && !mismatch && (
        <p role="alert" className="text-13-regular text-warning">
          {getFailureMessage(confirm.error)}
        </p>
      )}
      <Button
        type="submit"
        disabled={!password || !passwordConfirm || mismatch || confirm.isPending}
        className="w-full"
      >
        완료
      </Button>
    </form>
  );
}
