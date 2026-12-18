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
  /** 내가 올린 게시물인지. 익명 게시물은 작성자 id 가 오지 않아 서버의 isMine 으로 본다 */
  isMine: boolean;
  authorName: string;
  downloads: number;
};
