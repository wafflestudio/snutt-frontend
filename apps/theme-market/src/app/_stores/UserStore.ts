import { Credentials } from "@/entities/Credentials";
import { User } from "@/entities/User";
import { createStore } from "zustand";

export type UserStoreState = {
  /** users/me 를 받지 못했으면 null */
  user: User | null;
  credentials: Credentials;
};

export type UserStoreAction = {
  setAccessToken: (accessToken: string) => void;
};

export type UserStore = UserStoreState & UserStoreAction;

export const createUserStore = (initalSate: UserStoreState) => {
  return createStore<UserStore>((set) => ({
    ...initalSate,
    setAccessToken: (accessToken) =>
      set((state) => ({
        credentials: { ...state.credentials, accessToken },
      })),
  }));
};
