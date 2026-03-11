import type { PurchaseRepository } from "@/modules/shared/contracts";
import type { Purchase } from "@/modules/shared/types";
import { createId } from "@/lib/utils/format";
import { usePlatformStore } from "@/modules/shared/store/platform-store";

export const mockPurchaseRepository: PurchaseRepository = {
  async create(input: Omit<Purchase, "id" | "purchasedAt">) {
    const purchase: Purchase = {
      ...input,
      id: createId("purchase"),
      purchasedAt: new Date().toISOString(),
    };

    usePlatformStore.getState().addPurchase(purchase);

    return purchase;
  },
  async listByProfessional(userId) {
    return usePlatformStore
      .getState()
      .purchases.filter((purchase) => purchase.professionalId === userId);
  },
  async hasPurchased(userId, leadId) {
    return usePlatformStore
      .getState()
      .purchases.some(
        (purchase) =>
          purchase.professionalId === userId && purchase.leadId === leadId,
      );
  },
  async getById(id) {
    return (
      usePlatformStore.getState().purchases.find((purchase) => purchase.id === id) ??
      null
    );
  },
};
