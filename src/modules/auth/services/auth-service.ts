import { mockAuthRepository } from "@/modules/auth/repositories/mock-auth-repository";
import { useSessionStore } from "@/modules/auth/store/session-store";
import type { LoginInput, RegisterUserInput } from "@/modules/shared/types";

export const authService = {
  async register(input: RegisterUserInput) {
    const user = await mockAuthRepository.register(input);
    useSessionStore.getState().setCurrentUserId(user.id);
    return user;
  },
  async login(input: LoginInput) {
    const user = await mockAuthRepository.login(input);
    if (user) {
      useSessionStore.getState().setCurrentUserId(user.id);
    }
    return user;
  },
  async getSession() {
    return mockAuthRepository.getSession();
  },
  async logout() {
    await mockAuthRepository.logout();
  },
};
