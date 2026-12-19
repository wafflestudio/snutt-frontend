import { Day, Hour } from '../entities/time';
import { TimetableViewService } from '../usecases/timetableViewService';

export const createTimetableViewService = (): TimetableViewService => {
  return {
    getDayRange: (timetable) => {
      const startDay = 0;
      const endDay = Math.max(...timetable.lectures.flatMap((l) => l.classPlaceAndTimes).map((c) => c.day), 4) as Day;
      return [startDay, endDay];
    },
    getHourRange: (timetable) => {
      const times = timetable.lectures.flatMap((l) => l.classPlaceAndTimes);
      const start = Math.min(...times.map((t) => Math.floor(t.startMinute / 60)), 9) as Hour;
      const end = Math.max(...times.map((t) => Math.floor(t.endMinute / 60)), 17) as Hour;
      return [start, end];
    },
    getDayLabel: (day) => ({ 0: '월', 1: '화', 2: '수', 3: '목', 4: '금', 5: '토', 6: '일' })[day],
    // v2: 서버가 친구 테마를 적용해 계산한 color 를 그대로 쓴다. palette 는 쓰지 않는다.
    getLessonColor: (lesson, _palette) => lesson.color,
  };
};
