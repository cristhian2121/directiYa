import { describe, expect, it } from "vitest";

import { walletService } from "@/modules/wallet/services/wallet-service";

describe("walletService", () => {
  it("returns true when balance covers the amount", () => {
    expect(walletService.canAfford(5000, 3200)).toBe(true);
  });

  it("returns false when balance is insufficient", () => {
    expect(walletService.canAfford(1500, 3200)).toBe(false);
  });
});
