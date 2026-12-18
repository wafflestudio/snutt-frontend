import { FriendRepository } from '../repositories/friendRepository';
import { createFriendService } from './createFriendService';

describe('createFriendService', () => {
  const friendService = createFriendService({ repositories: [{} as FriendRepository] });
  it('isValidDisplayName', () => {
    expect(friendService.isValidDisplayName('asdf1234')).toBe(true);
  });

  it('requestFriend 는 "닉네임#태그" 를 nickname 과 nicknameTag 로 나눠 보낸다', async () => {
    const requestFriend = jest.fn().mockResolvedValue(undefined);
    const service = createFriendService({ repositories: [{ requestFriend } as unknown as FriendRepository] });

    await service.requestFriend({ nickname: '홍길동#1234' as never });

    expect(requestFriend).toHaveBeenCalledWith({ nickname: '홍길동', nicknameTag: '1234' });
  });

  it('listFriends 는 v2 친구 목록을 화면용으로 바꾼다', async () => {
    const listFriends = jest.fn().mockResolvedValue([
      { id: '1', userId: '10', nickname: '홍길동', nicknameTag: '1234', displayName: '길동', createdAt: '0' },
      { id: '2', userId: '20', nickname: '김철수', nicknameTag: '5678', displayName: null, createdAt: '0' },
    ]);
    const service = createFriendService({ repositories: [{ listFriends } as unknown as FriendRepository] });

    expect(await service.listFriends({ state: 'ACTIVE' })).toEqual([
      { friendId: '1', nickname: '홍길동', tag: '1234', displayName: '길동' },
      { friendId: '2', nickname: '김철수', tag: '5678', displayName: undefined },
    ]);
  });
});
