import type { SnuttV2 } from "@sf/snutt-api";

import { callApi } from "@/clients/HttpClient";

import { Credentials } from "@/entities/Credentials";

type ThemeRepository = {
  search: ({
    query,
    credentials,
  }: {
    query: string;
    credentials: Credentials;
  }) => Promise<SnuttV2.CursorPageThemePublicationResponse>;
  getMyThemes: ({
    credentials,
  }: {
    credentials: Credentials;
  }) => Promise<SnuttV2.ThemeResponse[]>;
  getMyPublications: ({
    credentials,
  }: {
    credentials: Credentials;
  }) => Promise<SnuttV2.ThemePublicationResponse[]>;
  getPublications: ({
    cursor,
    credentials,
  }: {
    cursor?: string;
    credentials: Credentials;
  }) => Promise<SnuttV2.CursorPageThemePublicationResponse>;
  getFriendsPublications: ({
    cursor,
    credentials,
  }: {
    cursor?: string;
    credentials: Credentials;
  }) => Promise<SnuttV2.CursorPageThemePublicationResponse>;
  publishTheme: ({
    themeId,
    publishName,
    isAnonymous,
    credentials,
  }: {
    themeId: number;
    publishName: string;
    isAnonymous: boolean;
    credentials: Credentials;
  }) => Promise<SnuttV2.ThemePublicationResponse>;
  unpublishTheme: ({
    publicationId,
    credentials,
  }: {
    publicationId: number;
    credentials: Credentials;
  }) => Promise<void>;
  downloadTheme: ({
    publicationId,
    credentials,
  }: {
    publicationId: number;
    credentials: Credentials;
  }) => Promise<void>;
};

export const themeRepositry: ThemeRepository = {
  search: async ({ query, credentials }) => {
    return await callApi(credentials, "GET /v2/theme-publications", {
      query: { query },
    });
  },
  getMyThemes: async ({ credentials }) => {
    return await callApi(credentials, "GET /v2/themes");
  },
  getMyPublications: async ({ credentials }) => {
    return await callApi(credentials, "GET /v2/theme-publications/me");
  },
  getPublications: async ({ cursor, credentials }) => {
    return await callApi(credentials, "GET /v2/theme-publications", {
      query: { cursor },
    });
  },
  getFriendsPublications: async ({ cursor, credentials }) => {
    return await callApi(credentials, "GET /v2/theme-publications/friends", {
      query: { cursor },
    });
  },
  publishTheme: async ({ themeId, publishName, isAnonymous, credentials }) => {
    return await callApi(credentials, "POST /v2/themes/:themeId/publish", {
      params: { themeId: String(themeId) },
      body: { name: publishName, authorAnonymous: isAnonymous },
    });
  },
  unpublishTheme: async ({ publicationId, credentials }) => {
    await callApi(credentials, "DELETE /v2/theme-publications/:publicationId", {
      params: { publicationId: String(publicationId) },
    });
  },
  downloadTheme: async ({ publicationId, credentials }) => {
    await callApi(
      credentials,
      "POST /v2/theme-publications/:publicationId/download",
      { params: { publicationId: String(publicationId) } }
    );
  },
};
