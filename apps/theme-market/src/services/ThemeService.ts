import type { SnuttV2 } from "@sf/snutt-api";

import { Credentials } from "@/entities/Credentials";
import { isUnauthorized } from "@/entities/Error";
import { CursorPage } from "@/entities/Page";
import { Theme, ThemeColorInfo } from "@/entities/Theme";

import { themeRepositry } from "@/repositories/ThemeRepository";

export type ThemeListType = "BEST" | "FRIENDS";

type ThemeService = {
  search: (query: string, credentials: Credentials) => Promise<Theme[]>;
  getMyThemes: (credentials: Credentials) => Promise<Theme[]>;
  getThemes: (
    type: ThemeListType,
    cursor: string | undefined,
    credentials: Credentials
  ) => Promise<CursorPage<Theme>>;
  publishTheme: (
    themeId: number,
    publishName: string,
    isAnonymous: boolean,
    credentials: Credentials
  ) => Promise<void>;
  unpublishTheme: (
    publicationId: number,
    credentials: Credentials
  ) => Promise<void>;
  downloadTheme: (
    publicationId: number,
    credentials: Credentials
  ) => Promise<void>;
};

const toColors = (colors: SnuttV2.ColorSet[]): ThemeColorInfo[] =>
  colors.map((color) => ({
    bg: color.backgroundColor,
    fg: color.foregroundColor,
  }));

const toPublishInfo = (publication: SnuttV2.ThemePublicationResponse) => ({
  publicationId: publication.id,
  publishName: publication.name,
  authorId: publication.authorId ?? null,
  authorName: publication.authorAnonymous
    ? "익명"
    : publication.authorNickname ?? "",
  downloads: publication.downloadCount,
});

const fromPublication = (
  publication: SnuttV2.ThemePublicationResponse
): Theme => ({
  name: publication.name,
  colors: toColors(publication.colors),
  publishInfo: toPublishInfo(publication),
});

const fromPage = (
  page: SnuttV2.CursorPageThemePublicationResponse
): CursorPage<Theme> => ({
  content: page.content.map(fromPublication),
  cursor: page.last ? null : page.cursor ?? null,
});

export const themeService: ThemeService = {
  search: async (query: string, credentials: Credentials) => {
    try {
      const page = await themeRepositry.search({ query, credentials });

      return page.content.map(fromPublication);
    } catch (err) {
      // 토큰 만료는 다시 받아야 하므로 넘기고, 나머지는 결과 없음으로 보여준다
      if (isUnauthorized(err)) throw err;
      return [];
    }
  },
  getThemes: async (
    type: ThemeListType,
    cursor: string | undefined,
    credentials: Credentials
  ) => {
    // v2 에는 Best 목록이 따로 없어 마켓 전체 목록(서버 기본 정렬)을 보여준다. 정렬 기준은 서버와 확인해야 한다
    const page =
      type === "BEST"
        ? await themeRepositry.getPublications({ cursor, credentials })
        : await themeRepositry.getFriendsPublications({ cursor, credentials });

    return fromPage(page);
  },
  getMyThemes: async (credentials: Credentials) => {
    const [themes, publications] = await Promise.all([
      themeRepositry.getMyThemes({ credentials }),
      themeRepositry.getMyPublications({ credentials }),
    ]);

    // 내가 만든 테마만 올릴 수 있다. 올린 테마는 publicationId 로 내가 올린 것과 잇는다
    return themes
      .filter((theme) => theme.kind === "CUSTOM")
      .map((theme) => {
        const publication = publications.find(
          (publication) =>
            publication.id === theme.publicationId && publication.listed
        );

        return {
          themeId: theme.id,
          name: theme.name,
          colors: toColors(theme.colors),
          publishInfo: publication ? toPublishInfo(publication) : undefined,
        };
      });
  },
  publishTheme: async (
    themeId: number,
    publishName: string,
    isAnonymous: boolean,
    credentials: Credentials
  ) => {
    await themeRepositry.publishTheme({
      themeId,
      publishName,
      isAnonymous,
      credentials,
    });
  },
  unpublishTheme: async (publicationId: number, credentials: Credentials) => {
    await themeRepositry.unpublishTheme({ publicationId, credentials });
  },
  downloadTheme: async (publicationId: number, credentials: Credentials) => {
    await themeRepositry.downloadTheme({ publicationId, credentials });
  },
};
