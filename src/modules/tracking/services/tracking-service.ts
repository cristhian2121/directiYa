import { mockTrackingRepository } from "@/modules/tracking/repositories/mock-tracking-repository";
import type { TrackingSchema } from "@/modules/tracking/services/tracking-schema";

export const trackingService = {
  async save(input: TrackingSchema) {
    return mockTrackingRepository.upsert(input);
  },
  async getByPurchase(purchaseId: string) {
    return mockTrackingRepository.getByPurchase(purchaseId);
  },
};
