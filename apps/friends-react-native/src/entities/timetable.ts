export type FullTimetable = {
  id: string;
  lectures: {
    id: string;
    courseTitle: string;
    classPlaceAndTimes: {
      day: 0 | 1 | 2 | 3 | 4 | 5 | 6;
      place: string;
      startMinute: number;
      endMinute: number;
    }[];
    /** v2 API 에서 서버가 친구 테마를 적용해 계산한 색. bg/fg 모두 항상 존재한다. */
    color: { bg: string; fg: string };
  }[];
};
