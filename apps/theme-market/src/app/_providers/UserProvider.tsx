"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { useStore } from "zustand";

import { createUserStore, UserStore } from "@/app/_stores/UserStore";

import {
  receiveAccessToken,
  requestAccessToken,
} from "@/clients/NativeBridge";

import { Credentials } from "@/entities/Credentials";
import { isUnauthorized } from "@/entities/Error";
import { User } from "@/entities/User";

export type UserStoreApi = ReturnType<typeof createUserStore>;

export interface UserStoreProviderProps {
  children: ReactNode;
  user: User | null;
  credentials: Credentials;
}

export const UserStoreContext = createContext<UserStoreApi | undefined>(
  undefined
);

export const UserStoreProvider = ({
  children,
  user,
  credentials,
}: UserStoreProviderProps) => {
  const ref = useRef<UserStoreApi>();
  if (!ref.current) {
    ref.current = createUserStore({ user, credentials });
  }

  // router.refresh() 로 서버가 다시 그리면 새 user · credentials 가 온다 (토큰을 다시 받은 뒤 등).
  // store 는 처음 한 번만 만드므로 바뀐 값을 넣어 준다
  useEffect(() => {
    ref.current!.setState({ user, credentials });
  }, [user, credentials]);

  useEffect(() => {
    const store = ref.current!;

    // 앱이 새 access token 을 준다. 실패했으면 null
    window.setAccessToken = (token: string | null) => {
      if (token) store.getState().setAccessToken(token);
      receiveAccessToken(token);
    };
  }, []);

  return (
    <UserStoreContext.Provider value={ref.current}>
      {children}
    </UserStoreContext.Provider>
  );
};

export const useUserStore = <T,>(selector: (store: UserStore) => T): T => {
  const userStoreContext = useContext(UserStoreContext);

  if (!userStoreContext) {
    throw new Error(`useUserStore must be used within UserStoreProvider`);
  }

  return useStore(userStoreContext, selector);
};

/**
 * 클라이언트에서 API 를 부를 때 쓴다. 401 이면 앱에서 새 access token 을 받아 한 번 다시 보낸다.
 * 새 토큰을 받지 못하면 SessionExpiredError 를 던진다.
 * `const request = useAuthorizedRequest(); await request((credentials) => themeService.downloadTheme(id, credentials));`
 */
export const useAuthorizedRequest = () => {
  const userStoreContext = useContext(UserStoreContext);

  if (!userStoreContext) {
    throw new Error(
      `useAuthorizedRequest must be used within UserStoreProvider`
    );
  }

  return useCallback(
    async <T,>(request: (credentials: Credentials) => Promise<T>) => {
      const credentials = userStoreContext.getState().credentials;

      try {
        return await request(credentials);
      } catch (err) {
        if (!isUnauthorized(err)) throw err;

        // 그사이 다른 요청이 새 토큰을 받았으면 그것을 쓴다
        const current = userStoreContext.getState().credentials.accessToken;
        const accessToken =
          current !== credentials.accessToken
            ? current
            : await requestAccessToken();

        return await request({
          ...userStoreContext.getState().credentials,
          accessToken,
        });
      }
    },
    [userStoreContext]
  );
};
