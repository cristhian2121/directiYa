import type { AuthRepository } from "@/modules/shared/contracts";
import type {
  LoginInput,
  RegisterUserInput,
  UserRecord,
} from "@/modules/shared/types";
import { createId } from "@/lib/utils/format";
import { sanitizeUser } from "@/modules/shared/mappers";
import { useSessionStore } from "@/modules/auth/store/session-store";
import { usePlatformStore } from "@/modules/shared/store/platform-store";

export const mockAuthRepository: AuthRepository = {
  async register(input: RegisterUserInput) {
    const newUser: UserRecord = {
      id: createId("user"),
      role: "professional",
      fullName: input.fullName,
      email: input.email.toLowerCase(),
      phone: input.phone,
      tradeIds: input.tradeIds,
      cityId: input.cityId,
      balanceCents: 150000,
      verified: false,
      password: input.password,
    };

    usePlatformStore.getState().addUser(newUser);

    return sanitizeUser(newUser);
  },
  async login(input: LoginInput) {
    const user = usePlatformStore
      .getState()
      .users.find(
        (item) =>
          item.email.toLowerCase() === input.email.toLowerCase() &&
          item.password === input.password,
      );

    return user ? sanitizeUser(user) : null;
  },
  async getSession() {
    const currentUserId = useSessionStore.getState().currentUserId;
    const user = usePlatformStore
      .getState()
      .users.find((item) => item.id === currentUserId);

    return user ? sanitizeUser(user) : null;
  },
  async logout() {
    useSessionStore.getState().clearSession();
  },
};
