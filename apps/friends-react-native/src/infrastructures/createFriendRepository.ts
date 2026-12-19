import { ApiClient } from '../clients/apiClient';
import { CourseBook } from '../entities/courseBook';
import { FriendId } from '../entities/friend';
import { FullTimetable } from '../entities/timetable';
import { NicknameTag, UserId } from '../entities/user';
import { Year } from '../entities/year';
import { FriendRepository } from '../repositories/friendRepository';
import { AcceptFriendWithKakaoResponse } from '../repositories/responses/Friend';

// v2 응답 로컬 타입 — @sf/snutt-api 를 RN 번들러에서 직접 쓰지 않으므로 필요한 필드만 복사
type V2FriendResponse = {
  id: string | number;
  userId: string | number;
  displayName?: string | null;
  nickname: string;
  nicknameTag: string;
  createdAt: string | number;
};

type V2ColorSet = { backgroundColor: string; foregroundColor: string };

type V2TimetableLectureResponse = {
  id: string | number;
  courseTitle: string;
  classPlaceAndTimes: {
    day: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    place: string;
    startMinute: number;
    endMinute: number;
  }[];
  /** 서버가 친구 테마를 적용해 계산한 색. 항상 존재한다. */
  color: V2ColorSet;
};

type V2TimetableResponse = {
  id: string | number;
  lectures: V2TimetableLectureResponse[];
};

type V2CoursebookResponse = {
  id: string | number;
  year: number;
  semester: 1 | 2 | 3 | 4;
  updatedAt: string | number;
};

export const createFriendRepository = (apiClient: ApiClient): FriendRepository => {
  return {
    listFriends: ({ state }) =>
      apiClient.get<V2FriendResponse[]>(`/v2/friends?state=${state}`).then((res) =>
        res.map((f) => ({
          id: String(f.id) as FriendId,
          userId: String(f.userId) as UserId,
          displayName: f.displayName,
          nickname: f.nickname,
          nicknameTag: f.nicknameTag as NicknameTag,
          createdAt: String(f.createdAt),
        })),
      ),

    requestFriend: ({ nickname, nicknameTag }) =>
      apiClient.post<unknown>('/v2/friends', { nickname, nicknameTag }).then(() => undefined),

    acceptFriend: ({ friendId }) => apiClient.post<unknown>(`/v2/friends/${friendId}/accept`).then(() => undefined),

    acceptFriendWithKakao: ({ requestToken }) =>
      apiClient.post<V2FriendResponse>(`/v2/friends/accept-link/${requestToken}`).then(
        (f): AcceptFriendWithKakaoResponse => ({
          id: String(f.id) as FriendId,
          userId: String(f.userId) as UserId,
          nickname: f.nickname,
          nicknameTag: f.nicknameTag,
        }),
      ),

    declineFriend: ({ friendId }) => apiClient.post<unknown>(`/v2/friends/${friendId}/decline`).then(() => undefined),

    deleteFriend: ({ friendId }) => apiClient.delete<unknown>(`/v2/friends/${friendId}`).then(() => undefined),

    getFriendPrimaryTable: ({ friendId, semester, year }) =>
      apiClient
        .get<V2TimetableResponse>(`/v2/friends/${friendId}/primary-table?year=${year}&semester=${semester}`)
        .then(
          (raw): FullTimetable => ({
            id: String(raw.id),
            lectures: raw.lectures.map((l) => ({
              id: String(l.id),
              courseTitle: l.courseTitle,
              classPlaceAndTimes: l.classPlaceAndTimes.map((c) => ({
                day: c.day,
                place: c.place,
                startMinute: c.startMinute,
                endMinute: c.endMinute,
              })),
              // v2: 서버가 친구의 테마로 계산한 색. 친구 테마가 내 목록에 없어도 이 색을 쓴다.
              color: { bg: l.color.backgroundColor, fg: l.color.foregroundColor },
            })),
          }),
        ),

    getFriendCourseBooks: ({ friendId }) =>
      apiClient.get<V2CoursebookResponse[]>(`/v2/friends/${friendId}/coursebooks`).then((res) =>
        res.map(
          (cb): CourseBook => ({
            year: cb.year as Year,
            semester: cb.semester,
          }),
        ),
      ),

    patchFriendDisplayName: ({ friendId, displayName }) =>
      apiClient.patch<unknown>(`/v2/friends/${friendId}/display-name`, { displayName }).then(() => undefined),

    generateToken: () => apiClient.get<{ requestToken: string }>('/v2/friends/generate-link'),
  };
};
