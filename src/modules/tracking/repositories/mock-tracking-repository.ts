import type { TrackingRepository } from "@/modules/shared/contracts";
import type { ContactReport } from "@/modules/shared/types";
import { createId } from "@/lib/utils/format";
import { usePlatformStore } from "@/modules/shared/store/platform-store";

export const mockTrackingRepository: TrackingRepository = {
  async upsert(report) {
    const existing = usePlatformStore
      .getState()
      .reports.find((item) => item.purchaseId === report.purchaseId);

    const nextReport: ContactReport = {
      id: report.id ?? existing?.id ?? createId("report"),
      purchaseId: report.purchaseId,
      contactStatus: report.contactStatus,
      outcomeStatus: report.outcomeStatus,
      notes: report.notes,
      updatedAt: new Date().toISOString(),
    };

    usePlatformStore.getState().upsertReport(nextReport);

    return nextReport;
  },
  async getByPurchase(purchaseId) {
    return (
      usePlatformStore
        .getState()
        .reports.find((report) => report.purchaseId === purchaseId) ?? null
    );
  },
};
