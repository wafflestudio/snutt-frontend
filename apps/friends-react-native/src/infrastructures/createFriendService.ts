import { Nickname, NicknameTag } from '../entities/user';
import { FriendRepository } from '../repositories/friendRepository';
import { FriendService } from '../usecases/friendService';

export const createFriendService = ({
  repositories: [friendRepository],
}: {
  repositories: [FriendRepository];
}): FriendService => {
  return {
    listFriends: (req) =>
      friendRepository.listFriends(req).then((res) =>
        res.map((c) => ({
          friendId: c.id,
          nickname: c.nickname,
          tag: c.nicknameTag,
          displayName: c.displayName ?? undefined,
        })),
      ),

    acceptFriend: (req) =>
      req.type === 'NICKNAME'
        ? friendRepository.acceptFriend({ friendId: req.friendId })
        : friendRepository.acceptFriendWithKakao({ requestToken: req.requestToken }),

    declineFriend: (req) => friendRepository.declineFriend(req),
    deleteFriend: (req) => friendRepository.deleteFriend(req),

    requestFriend: (req) => {
      // UI 는 "닉네임#1234" 형태의 문자열을 넘긴다. v2 API 는 nickname 과 nicknameTag 를 분리해 받는다.
      const hashIndex = req.nickname.lastIndexOf('#');
      const nickname = req.nickname.slice(0, hashIndex) as Nickname;
      const nicknameTag = req.nickname.slice(hashIndex + 1) as NicknameTag;
      return friendRepository.requestFriend({ nickname, nicknameTag });
    },

    getFriendPrimaryTable: (req) => friendRepository.getFriendPrimaryTable(req),
    getFriendCourseBooks: (req) => friendRepository.getFriendCourseBooks(req),
    patchFriendDisplayName: (req) => friendRepository.patchFriendDisplayName(req),
    generateToken: () => friendRepository.generateToken(),

    formatNickname: (req, options = { type: 'default' }) => {
      const displayName = req.displayName;
      const nickname = `${req.nickname}#${req.tag}`;
      switch (options.type) {
        case 'default':
          return displayName ?? nickname;
        case 'displayName':
          return displayName ?? '';
        case 'nickname':
          return nickname;
      }
    },
    isValidNicknameTag: (str) => {
      const [nickname, tag] = str.split('#');
      if (!nickname || !tag) return false;
      if (nickname.length < 1 || nickname.length > 10 || tag.length !== 4) return false;
      if (Number(`${Number(tag)}`) !== Number(tag)) return false;
      return true;
    },
    isValidDisplayName: (str) => {
      if (str.length < 1 || str.length > 10) return false;
      return true;
    },
  };
};
