import { FriendId } from '../../entities/friend';
import { UserId } from '../../entities/user';

/** v2 `POST /v2/friends/accept-link/{requestToken}` 응답 */
export type AcceptFriendWithKakaoResponse = {
  id: FriendId;
  userId: UserId;
  nickname: string;
  nicknameTag: string;
};
