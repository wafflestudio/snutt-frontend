import type { Metadata } from 'next';
import { Suspense } from 'react';
import { InviteScreen } from '@/features/friends/components/InviteScreen';

export const metadata: Metadata = { title: '친구 초대 | SNUTT' };

export default function FriendInvitePage() {
  // InviteScreen 이 useSearchParams 를 써서 Suspense 가 필요하다
  return (
    <Suspense>
      <InviteScreen />
    </Suspense>
  );
}
