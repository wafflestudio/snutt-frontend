import { cookieRepository } from "@/repositories/CookieRepository";

import { Credentials } from "@/entities/Credentials";

/** 앱이 넣어 주는 쿠키 (README 의 "앱과 주고받는 것") */
export const ACCESS_TOKEN_KEY = "x-access-token";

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
    };
  },
};
