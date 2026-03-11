"use client";

import { useLocale, useTranslations } from "next-intl";

import { StatCard } from "@/components/ui/stat-card";
import { formatCurrency } from "@/lib/utils/format";
import { useSessionStore } from "@/modules/auth/store/session-store";
import { usePlatformStore } from "@/modules/shared/store/platform-store";

export function DashboardOverview() {
  const locale = useLocale();
  const t = useTranslations("dashboard");
  const currentUserId = useSessionStore((state) => state.currentUserId);
  const users = usePlatformStore((state) => state.users);
  const purchases = usePlatformStore((state) => state.purchases);
  const reports = usePlatformStore((state) => state.reports);

  const user = users.find((item) => item.id === currentUserId);
  const userPurchases = purchases.filter(
    (purchase) => purchase.professionalId === currentUserId,
  );

  return (
    <section>
      <div className="mb-6">
        <span className="eyebrow">{t("overview")}</span>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Saldo actual"
          value={formatCurrency(user?.balanceCents ?? 0, locale)}
        />
        <StatCard label="Compras totales" value={String(userPurchases.length)} />
        <StatCard
          label="Seguimientos enviados"
          value={String(
            reports.filter((report) =>
              userPurchases.some((purchase) => purchase.id === report.purchaseId),
            ).length,
          )}
        />
      </div>
    </section>
  );
}
