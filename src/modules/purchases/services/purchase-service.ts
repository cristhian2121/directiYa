import { mockLeadRepository } from "@/modules/leads/repositories/mock-lead-repository";
import { mockPurchaseRepository } from "@/modules/purchases/repositories/mock-purchase-repository";
import { usePlatformStore } from "@/modules/shared/store/platform-store";
import type { PurchaseAttemptResult } from "@/modules/shared/types";
import { walletService } from "@/modules/wallet/services/wallet-service";

export const purchaseService = {
  async buyLead(userId: string, leadId: string): Promise<PurchaseAttemptResult> {
    const lead = usePlatformStore.getState().leads.find((item) => item.id === leadId);
    const user = usePlatformStore.getState().users.find((item) => item.id === userId);

    if (!lead || !user) {
      return { ok: false, reason: "sold_out" };
    }

    if (await mockPurchaseRepository.hasPurchased(userId, leadId)) {
      return { ok: false, reason: "already_purchased" };
    }

    if (lead.salesCount >= lead.maxSales || lead.status === "sold_out") {
      return { ok: false, reason: "sold_out" };
    }

    if (!walletService.canAfford(user.balanceCents, lead.priceCents)) {
      return { ok: false, reason: "insufficient_balance" };
    }

    walletService.debit(userId, lead.priceCents);
    await mockLeadRepository.incrementSales(leadId);
    const purchase = await mockPurchaseRepository.create({
      leadId,
      professionalId: userId,
      amountCents: lead.priceCents,
    });

    return { ok: true, purchase };
  },
  async listByProfessional(userId: string) {
    return mockPurchaseRepository.listByProfessional(userId);
  },
  async getById(purchaseId: string) {
    return mockPurchaseRepository.getById(purchaseId);
  },
};
