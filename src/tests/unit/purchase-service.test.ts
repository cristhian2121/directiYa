import { beforeEach, describe, expect, it } from "vitest";

import { usePlatformStore } from "@/modules/shared/store/platform-store";
import { useSessionStore } from "@/modules/auth/store/session-store";
import { seedLeads } from "@/data/seeds/leads";
import { seedUsers } from "@/data/seeds/users";
import { purchaseService } from "@/modules/purchases/services/purchase-service";

describe("purchaseService", () => {
  beforeEach(() => {
    usePlatformStore.setState({
      users: seedUsers,
      leads: seedLeads,
      purchases: [],
      reports: [],
      hasHydrated: true,
    });
    useSessionStore.setState({ currentUserId: null, hasHydrated: true });
  });

  it("creates a purchase when balance is sufficient", async () => {
    const result = await purchaseService.buyLead("user-pro-1", "lead-001");

    expect(result.ok).toBe(true);
    expect(usePlatformStore.getState().purchases).toHaveLength(1);
  });

  it("fails when the lead is sold out", async () => {
    const result = await purchaseService.buyLead("user-pro-1", "lead-004");

    expect(result).toEqual({ ok: false, reason: "sold_out" });
  });
});
