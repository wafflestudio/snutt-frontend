import { authRepositry } from "@/repositories/AuthRepository";

import { Credentials } from "@/entities/Credentials";
import { User } from "@/entities/User";

type AuthService = {
  me: (credentials: Credentials) => Promise<User>;
};

export const authService: AuthService = {
  me: async (credentials: Credentials) => {
    return await authRepositry.me(credentials);
  },
};
