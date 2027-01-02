'use client';

import { type FormEvent, useId, useState } from 'react';
import { ApiError } from '@/api/client';
import { getFailureMessage } from '@/api/errors';
import { useAttachLocalAccount } from '@/api/users';
import { isValidPassword } from '@/domain/user';
import { Button } from '@/shared/ui/Button';
import { Dialog, DialogCloseButton, DialogTitle } from '@/shared/ui/Dialog';
import { DialogField, PASSWORD_MESSAGES } from './DialogField';

type Errors = { localId?: string; password?: string; confirm?: string; form?: string };

type LocalAccountDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAttached: () => void;
};

/**
 * 아이디 · 비밀번호 등록 모달: 소셜로만 가입한 사용자가 아이디 로그인을 만든다.
 * Figma 에 화면이 없어 비밀번호 변경 모달(PasswordDialog)과 같은 모양으로 둔 임시 화면이다 (디자인 문의 4-32).
 * 등록하면 서버가 새 토큰을 주고 이전 토큰은 버려진다 (api/users.ts).
 */
export function LocalAccountDialog({ open, onOpenChange, onAttached }: LocalAccountDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} className="flex w-97.5 flex-col px-10 pt-8 pb-8">
      {/* 닫았다 열면 입력을 처음부터 받는다 */}
      {open && (
        <LocalAccountForm
          onCancel={() => onOpenChange(false)}
          onAttached={() => {
            onOpenChange(false);
            onAttached();
          }}
        />
      )}
    </Dialog>
  );
}

function LocalAccountForm({ onCancel, onAttached }: { onCancel: () => void; onAttached: () => void }) {
  const id = useId();
  const [localId, setLocalId] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const attach = useAttachLocalAccount();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found: Errors = {};
    if (!localId.trim()) found.localId = '아이디를 입력해 주세요.';
    if (!isValidPassword(password)) found.password = PASSWORD_MESSAGES.next;
    if (password !== confirm) found.confirm = PASSWORD_MESSAGES.confirm;
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    attach.mutate(
      { localId: localId.trim(), password },
      {
        onSuccess: onAttached,
        // 아이디 · 비밀번호를 거절한 것은 그 칸에, 나머지는 버튼 위에 쓴다. 아이디 형식은 서버가 정한다
        onError: (error) => {
          const type = error instanceof ApiError ? error.type : null;
          if (type === '/problems/duplicate-local-id' || type === '/problems/invalid-local-id')
            setErrors({ localId: getFailureMessage(error) });
          else if (type === '/problems/invalid-password') setErrors({ password: getFailureMessage(error) });
          else setErrors({ form: getFailureMessage(error) });
        },
      },
    );
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col">
      <div className="flex items-center justify-between">
        <DialogTitle className="text-20-bold">아이디 · 비밀번호 등록</DialogTitle>
        <DialogCloseButton className="-mr-2" />
      </div>

      <div className="mt-7.5 flex flex-col gap-5">
        <DialogField
          id={`${id}-local-id`}
          label="아이디"
          type="text"
          placeholder="아이디를 입력하세요."
          autoComplete="username"
          value={localId}
          onChange={setLocalId}
          error={errors.localId}
        />
        <DialogField
          id={`${id}-password`}
          label="비밀번호"
          type="password"
          placeholder="영문과 숫자 모두 포함 6~20자 내외"
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
        <DialogField
          id={`${id}-confirm`}
          label="비밀번호 확인"
          type="password"
          placeholder="비밀번호를 한번 더 입력하세요."
          autoComplete="new-password"
          value={confirm}
          onChange={setConfirm}
          error={errors.confirm}
        />
      </div>

      {errors.form && <p className="mt-5 text-12-regular text-warning">{errors.form}</p>}

      <div className="mt-7.5 flex justify-end gap-2">
        <Button variant="secondary" className="w-29" onClick={onCancel}>
          취소
        </Button>
        <Button type="submit" className="w-29" disabled={attach.isPending}>
          등록
        </Button>
      </div>
    </form>
  );
}
