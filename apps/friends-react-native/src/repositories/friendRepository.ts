import { CourseBook } from '../entities/courseBook';
import { FriendId } from '../entities/friend';
import { Semester } from '../entities/semester';
import { Timestamp } from '../entities/time';
import { FullTimetable } from '../entities/timetable';
import { DisplayName, Nickname, NicknameTag, UserId } from '../entities/user';
import { Year } from '../entities/year';
import { AcceptFriendWithKakaoResponse } from './responses/Friend';

export type FriendRepository = {
  listFriends: (req: { state: 'ACTIVE' | 'REQUESTED' | 'REQUESTING' }) => Promise<
    {
      id: FriendId;
      userId: UserId;
      displayName?: DisplayName | null;
      nickname: Nickname;
      nicknameTag: NicknameTag;
      createdAt: Timestamp;
    }[]
  >;

  requestFriend: (req: { nickname: Nickname; nicknameTag: NicknameTag }) => Promise<void>;

  acceptFriend: (req: { friendId: FriendId }) => Promise<void>;

  acceptFriendWithKakao: (req: { requestToken: string }) => Promise<AcceptFriendWithKakaoResponse>;

  declineFriend: (req: { friendId: FriendId }) => Promise<void>;

  deleteFriend: (req: { friendId: FriendId }) => Promise<void>;

  getFriendPrimaryTable: (req: { friendId: FriendId; semester: Semester; year: Year }) => Promise<FullTimetable>;

  getFriendCourseBooks: (req: { friendId: FriendId }) => Promise<CourseBook[]>;

  patchFriendDisplayName: (req: { friendId: FriendId; displayName: DisplayName }) => Promise<void>;

  generateToken: () => Promise<{ requestToken: string }>;
};
