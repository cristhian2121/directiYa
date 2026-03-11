"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";

import { PurchaseHistoryTable } from "@/components/leads/purchase-history-table";
import { useSessionStore } from "@/modules/auth/store/session-store";
import { usePlatformStore } from "@/modules/shared/store/platform-store";

export function PurchasesClient() {
  const t = useTranslations("purchases");
  const currentUserId = useSessionStore((state) => state.currentUserId);
  const purchases = usePlatformStore((state) => state.purchases);

  const userPurchases = useMemo(
    () =>
      purchases.filter((purchase) => purchase.professionalId === currentUserId),
    [currentUserId, purchases],
  );

  if (!userPurchases.length) {
    return <div className="card-shell p-6 text-sm text-muted">{t("title")}: 0</div>;
  }

  return <PurchaseHistoryTable purchases={userPurchases} />;
}
