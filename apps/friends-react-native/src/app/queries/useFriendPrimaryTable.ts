import { useQuery } from '@tanstack/react-query';

import { CourseBook } from '../../entities/courseBook';
import { FriendId } from '../../entities/friend';
import { FullTimetable } from '../../entities/timetable';
import { get } from '../../utils/get';
import { useServiceContext } from '../contexts/ServiceContext';

export const useFriendPrimaryTable = (params: { friendId: FriendId; courseBook: CourseBook } | undefined) => {
  const { friendService } = useServiceContext();
  return useQuery<FullTimetable | null>({
    queryKey: ['friendPrimaryTable', params] as const,
    queryFn: async () => {
      if (!params) throw new Error();
      try {
        return await friendService.getFriendPrimaryTable({
          friendId: params.friendId,
          semester: params.courseBook.semester,
          year: params.courseBook.year,
        });
      } catch (err: unknown) {
        // v2: 그 학기에 기본 시간표가 없으면 404 primary-timetable-not-found. "시간표 없음"으로 처리한다.
        if (get(err, ['type']) === '/problems/primary-timetable-not-found') return null;
        throw err;
      }
    },
    enabled: !!params,
  });
};
