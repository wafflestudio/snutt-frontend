import { useQuery } from '@tanstack/react-query';

import { useServiceContext } from '../contexts/ServiceContext';
import { useThemeContext } from '../contexts/ThemeContext';

/**
 * 현재 테마의 색 팔레트를 가져온다.
 * v2 에서는 강의 색을 서버가 계산해 주므로 팔레트 번호는 쓰지 않고, theme 0 으로 고정한다.
 * Timetable 컴포넌트에 palette 를 넘기기 위해 호출은 유지한다.
 */
export const useColors = (_timeTable?: unknown) => {
  const { colorService } = useServiceContext();
  const { theme } = useThemeContext();

  return useQuery({
    queryKey: ['colors', theme],
    queryFn: () => colorService.getColorPalette(theme, 0),
    staleTime: Infinity,
    gcTime: Infinity,
  });
};
