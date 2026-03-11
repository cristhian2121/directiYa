import { mockLeadRepository } from "@/modules/leads/repositories/mock-lead-repository";
import { useSessionStore } from "@/modules/auth/store/session-store";
import { usePlatformStore } from "@/modules/shared/store/platform-store";
import type { CatalogFilters, Locale } from "@/modules/shared/types";

export const leadService = {
  async list(filters: CatalogFilters, locale: Locale) {
    return mockLeadRepository.list(
      filters,
      useSessionStore.getState().currentUserId ?? undefined,
      locale,
    );
  },
  async getById(leadId: string, locale: Locale) {
    return mockLeadRepository.getById(
      leadId,
      useSessionStore.getState().currentUserId ?? undefined,
      locale,
    );
  },
  async getSuggested(locale: Locale) {
    const sessionUserId = useSessionStore.getState().currentUserId;
    const user = usePlatformStore
      .getState()
      .users.find((item) => item.id === sessionUserId);

    return mockLeadRepository.list(
      {
        trade: user?.tradeIds[0],
        city: user?.cityId,
      },
      sessionUserId ?? undefined,
      locale,
    );
  },
};
