import type { LeadRepository } from "@/modules/shared/contracts";
import type {
  CatalogFilters,
  CreateLeadInput,
  LeadRecord,
} from "@/modules/shared/types";
import { createId } from "@/lib/utils/format";
import { toLead, toLeadPreview } from "@/modules/shared/mappers";
import { usePlatformStore } from "@/modules/shared/store/platform-store";

function applyFilters(leads: LeadRecord[], filters: CatalogFilters) {
  return leads
    .filter((lead) => lead.status !== "draft")
    .filter((lead) => (filters.trade ? lead.categoryId === filters.trade : true))
    .filter((lead) => (filters.city ? lead.cityId === filters.city : true))
    .filter((lead) => (filters.verified ? lead.verified : true))
    .filter((lead) => (filters.premium ? lead.premium : true))
    .sort((left, right) => {
      if (filters.sort === "price_asc") {
        return left.priceCents - right.priceCents;
      }

      if (filters.sort === "price_desc") {
        return right.priceCents - left.priceCents;
      }

      return (
        new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
      );
    });
}

export const mockLeadRepository: LeadRepository = {
  async list(filters, viewerId, locale = "es") {
    const purchases = usePlatformStore.getState().purchases;

    return applyFilters(usePlatformStore.getState().leads, filters).map((lead) =>
      toLeadPreview(
        lead,
        locale,
        !!viewerId &&
          purchases.some(
            (purchase) =>
              purchase.leadId === lead.id && purchase.professionalId === viewerId,
          ),
      ),
    );
  },
  async getById(id, viewerId, locale = "es") {
    const lead = usePlatformStore.getState().leads.find((item) => item.id === id);
    if (!lead) {
      return null;
    }

    const isUnlocked = !!viewerId &&
      usePlatformStore
        .getState()
        .purchases.some(
          (purchase) =>
            purchase.leadId === id && purchase.professionalId === viewerId,
        );

    return isUnlocked ? toLead(lead, locale) : toLeadPreview(lead, locale, false);
  },
  async create(input: CreateLeadInput) {
    const newLead: LeadRecord = {
      id: createId("lead"),
      slug: input.titleEn.toLowerCase().replaceAll(/\s+/g, "-"),
      titleByLocale: { es: input.titleEs, en: input.titleEn },
      categoryId: input.categoryId,
      cityId: input.cityId,
      zoneLabelByLocale: { es: input.zoneEs, en: input.zoneEn },
      descriptionByLocale: {
        es: input.descriptionEs,
        en: input.descriptionEn,
      },
      contactName: input.contactName,
      phone: input.phone,
      priceCents: input.priceCents,
      verified: input.verified,
      premium: input.premium,
      maxSales: 3,
      salesCount: 0,
      status: input.status,
      createdAt: new Date().toISOString(),
    };

    usePlatformStore.getState().addLead(newLead);

    return toLead(newLead, "es");
  },
  async incrementSales(leadId: string) {
    usePlatformStore.getState().updateLead(leadId, (lead) => {
      const salesCount = lead.salesCount + 1;
      return {
        ...lead,
        salesCount,
        status: salesCount >= lead.maxSales ? "sold_out" : lead.status,
      };
    });
  },
};
