import { cookieRepository } from "@/repositories/CookieRepository";

import { Credentials, OsType } from "@/entities/Credentials";

/** 앱이 넣어 주는 쿠키 (README 의 "앱과 주고받는 것") */
export const ACCESS_TOKEN_KEY = "x-access-token";
export const OS_TYPE_KEY = "x-os-type";
export const CLIENT_KEY_KEY = "x-client-key";

const toOsType = (value?: string): OsType =>
  value === "android" ? "android" : "ios";

type CookieService = {
  get: (name: string, defaultValue: string) => string | undefined;
  getCredentials: () => Credentials;
};

export const cookieService: CookieService = {
  get: (name: string, defaultValue?: string) => {
    return cookieRepository.get(name, defaultValue);
  },
  getCredentials: () => {
    return {
      accessToken: cookieRepository.get(ACCESS_TOKEN_KEY, "")!,
      osType: toOsType(cookieRepository.get(OS_TYPE_KEY)),
      clientKey: cookieRepository.get(CLIENT_KEY_KEY, "")!,
    };
  },
};
