'use client';

import { type FormEvent, useState } from 'react';
import { useFindId } from '@/api/auth';
import { getFailureMessage } from '@/api/errors';
import { Button } from '@/shared/ui/Button';
import { Dialog, DialogCloseButton, DialogTitle } from '@/shared/ui/Dialog';
import { TextField } from '@/shared/ui/TextField';

/**
 * 아이디 찾기 다이얼로그 (3-3).
 *
 * 이메일로 아이디를 전송한다 (`POST /v2/auth/id/find`).
 * 서버는 가입된 이메일이 아니어도 같은 응답을 보낼 수 있다.
 *
 * Figma 에 웹 전용 화면이 없어, 예전 웹 디자인 흐름을 v2 엔드포인트와 현재 토큰·공용 컴포넌트로 구현했다.
 * (디자인 문의 4-12 항목 3)
 */
export function FindIdDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} className="w-80 p-6">
      <div className="flex items-center justify-between">
        <DialogTitle>아이디 찾기</DialogTitle>
        <DialogCloseButton />
      </div>
      {/* 열릴 때마다 초기화되도록 open 이 true 일 때만 그린다 */}
      {open && <FindIdForm />}
    </Dialog>
  );
}

function FindIdForm() {
  const [email, setEmail] = useState('');
  const findId = useFindId();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    findId.mutate({ email: email.trim() });
  };

  const isSuccess = findId.isSuccess;

  return (
    <form onSubmit={submit} className="mt-5 flex flex-col gap-3">
      <p className="text-14-regular text-plain">아래에 이메일을 입력해 주세요.</p>
      <TextField
        type="email"
        aria-label="이메일"
        placeholder="이메일"
        autoComplete="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          findId.reset();
        }}
        disabled={isSuccess}
      />
      {isSuccess && (
        <p role="status" className="text-13-regular text-alternative">이메일이 전송되었습니다.</p>
      )}
      {findId.error && (
        <p role="alert" className="text-13-regular text-warning">
          {getFailureMessage(findId.error)}
        </p>
      )}
      <Button
        type="submit"
        disabled={!email.trim() || isSuccess || findId.isPending}
        className="w-full"
      >
        전송
      </Button>
    </form>
  );
}
