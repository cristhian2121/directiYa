import { usePlatformStore } from "@/modules/shared/store/platform-store";

export const walletService = {
  canAfford(balanceCents: number, priceCents: number) {
    return balanceCents >= priceCents;
  },
  debit(userId: string, amountCents: number) {
    usePlatformStore.getState().updateUser(userId, (user) => ({
      ...user,
      balanceCents: Math.max(user.balanceCents - amountCents, 0),
    }));
  },
};
