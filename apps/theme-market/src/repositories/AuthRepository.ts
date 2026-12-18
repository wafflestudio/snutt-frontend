import { callApi } from "@/clients/HttpClient";
import { Credentials } from "@/entities/Credentials";
import { User } from "@/entities/User";

type AuthRepository = {
  me: (credentials: Credentials) => Promise<User>;
};

export const authRepositry: AuthRepository = {
  me: async (credentials) => {
    const res = await callApi(credentials, "GET /v2/users/me");

    return {
      id: res.id,
      nickname: { nickname: res.nickname, tag: res.nicknameTag },
    };
  },
};
