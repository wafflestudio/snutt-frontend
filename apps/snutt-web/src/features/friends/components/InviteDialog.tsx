'use client';

import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { getFailureMessage } from '@/api/errors';
import { friendQueries } from '@/api/friends';
import { getInvitePath } from '@/domain/friend';
import { isKakaoAvailable, type Kakao, loadKakao } from '@/shared/lib/kakao';
import { Button } from '@/shared/ui/Button';
import { Dialog, DialogCloseButton, DialogTitle } from '@/shared/ui/Dialog';
import { IconKakaotalk } from '@/shared/ui/icons';
import { TextField } from '@/shared/ui/TextField';

/** 카카오톡 메시지 문구 (임시, 디자인 문의 4-31) */
const SHARE_TEXT = 'SNUTT에서 서로의 시간표를 함께 봐요.\n링크를 눌러 친구 초대를 수락해 주세요.';
const SHARE_BUTTON_TITLE = '초대 확인하기';

type InviteDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** `카카오톡 친구 초대` 를 누르면 뜨는 모달: 초대 링크 복사 · 카카오톡으로 보내기. Figma 에 없어 임시 모양 */
export function InviteDialog({ open, onOpenChange }: InviteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} className="w-90 p-6">
      <DialogCloseButton className="absolute top-4 right-4" />
      <div className="flex flex-col gap-4">
        <DialogTitle className="text-normal">카카오톡 친구 초대</DialogTitle>
        <p className="text-13-body-regular text-alternative">초대 링크를 받은 사람이 수락하면 서로 친구가 됩니다.</p>
        {/* 닫으면 사라져서 다시 열 때 링크를 새로 만든다 */}
        <InviteContent />
      </div>
    </Dialog>
  );
}

/**
 * SDK 를 미리 불러온다. 클릭한 뒤에 불러오면 공유 창(팝업)이 막힌다.
 * unavailable: 키가 없거나 불러오지 못해 카카오톡으로 보낼 수 없다
 */
const useKakao = (): Kakao | 'loading' | 'unavailable' => {
  const [kakao, setKakao] = useState<Kakao | 'loading' | 'unavailable'>(() =>
    isKakaoAvailable() ? 'loading' : 'unavailable',
  );
  useEffect(() => {
    if (!isKakaoAvailable()) return;
    let ignored = false;
    loadKakao().then(
      (loaded) => !ignored && setKakao(() => loaded),
      () => !ignored && setKakao('unavailable'),
    );
    return () => {
      ignored = true;
    };
  }, []);
  return kakao;
};

function InviteContent() {
  const token = useQuery(friendQueries.inviteToken());
  const kakao = useKakao();
  const [status, setStatus] = useState<{ type: 'copied' } | { type: 'failed'; message: string } | null>(null);

  if (token.error && !token.isFetching)
    return (
      <div className="flex flex-col items-center gap-3">
        <p role="alert" className="text-center text-13-body-regular text-warning">
          {getFailureMessage(token.error)}
        </p>
        <Button className="w-full" onClick={() => void token.refetch()}>
          다시 시도
        </Button>
      </div>
    );

  // 링크는 버튼을 누르기 전에 만들어 둔다. 클릭 안에서 바로 복사 · 공유해야 브라우저가 막지 않는다
  const url = token.data ? new URL(getInvitePath(token.data), window.location.origin).href : null;

  const copy = async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setStatus({ type: 'copied' });
    } catch {
      setStatus({ type: 'failed', message: '복사하지 못했습니다. 위 링크를 선택해 직접 복사해 주세요.' });
    }
  };

  const share = (sdk: Kakao, link: string) => {
    try {
      sdk.Share.sendDefault({
        objectType: 'text',
        text: SHARE_TEXT,
        link: { mobileWebUrl: link, webUrl: link },
        buttonTitle: SHARE_BUTTON_TITLE,
      });
      setStatus(null);
    } catch {
      setStatus({ type: 'failed', message: '카카오톡으로 보내지 못했습니다. 링크를 복사해 보내 주세요.' });
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <TextField
        aria-label="초대 링크"
        readOnly
        value={url ?? ''}
        placeholder="초대 링크를 만드는 중"
        onFocus={(event) => event.currentTarget.select()}
      />
      <div className="flex gap-2">
        <Button variant="secondary" className="flex-1" disabled={!url} onClick={() => url && void copy(url)}>
          {status?.type === 'copied' ? '복사됨' : '링크 복사'}
        </Button>
        {kakao !== 'unavailable' && (
          <Button
            className="flex-1"
            disabled={!url || kakao === 'loading'}
            onClick={() => url && kakao !== 'loading' && share(kakao, url)}
          >
            <IconKakaotalk />
            카카오톡으로 보내기
          </Button>
        )}
      </div>
      {status?.type === 'copied' && (
        <p role="status" className="text-center text-13-body-regular text-alternative">
          초대 링크를 복사했습니다.
        </p>
      )}
      {status?.type === 'failed' && (
        <p role="alert" className="text-center text-13-body-regular text-warning">
          {status.message}
        </p>
      )}
    </div>
  );
}
