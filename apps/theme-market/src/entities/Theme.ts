/**
 * 화면에 보여줄 테마.
 * - 내 테마(GET /v2/themes): themeId 가 있고, 마켓에 올렸으면 publishInfo 가 있다
 * - 마켓에 올라온 테마(GET /v2/theme-publications): themeId 는 없고 publishInfo 가 있다
 */
export type Theme = {
  themeId?: number;
  name: string;
  colors: ThemeColorInfo[];
  publishInfo?: ThemePublishInfo;
};

export type ThemeColorInfo = {
  bg: string;
  fg: string;
};

export type ThemePublishInfo = {
  publicationId: number;
  publishName: string;
  authorId: number | null;
  authorName: string;
  downloads: number;
};
