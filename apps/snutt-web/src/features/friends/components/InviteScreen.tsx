'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ApiError } from '@/api/client';
import { getFailureMessage } from '@/api/errors';
import { useAcceptFriendInvite } from '@/api/friends';
import { parseInviteToken } from '@/domain/friend';
import { Button } from '@/shared/ui/Button';

/**
 * 친구 초대 링크를 받은 화면 (`/friends/invite?token=…`). 링크를 연 것만으로 친구가 되지 않게 `수락` 을 눌러야 한다.
 * Figma 에 없어 임시 모양 (디자인 문의 4-31)
 */
export function InviteScreen() {
  const token = parseInviteToken(useSearchParams().get('token'));
  const router = useRouter();
  const accept = useAcceptFriendInvite();
  // 서버가 거절한 링크(만료 · 자기 링크 · 이미 친구 등)는 다시 눌러도 같아서 수락 버튼을 없앤다
  const rejected = accept.error instanceof ApiError && accept.error.status < 500;

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-normal px-5 text-center">
      <h1 className="text-22-bold text-normal">친구 초대</h1>
      {token === null ? (
        <p className="text-13-body-regular text-alternative">초대 링크가 올바르지 않습니다.</p>
      ) : (
        <>
          <p className="text-13-body-regular text-alternative">수락하면 친구가 되어 서로의 시간표를 볼 수 있습니다.</p>
          {accept.error && (
            <p role="alert" className="text-13-body-regular text-warning">
              {getFailureMessage(accept.error)}
            </p>
          )}
          {!rejected && (
            <Button
              className="w-40"
              disabled={accept.isPending || accept.isSuccess}
              onClick={() => accept.mutate(token, { onSuccess: () => router.replace('/friends') })}
            >
              수락
            </Button>
          )}
        </>
      )}
      <Link href="/friends" className="text-13-regular text-alternative underline">
        친구 화면으로 가기
      </Link>
    </div>
  );
}
