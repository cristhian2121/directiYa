"use client";

import { useLocale } from "next-intl";

import { Link } from "@/i18n/navigation";
import { formatCurrency, formatShortDate } from "@/lib/utils/format";
import { usePlatformStore } from "@/modules/shared/store/platform-store";
import type { Purchase } from "@/modules/shared/types";

type PurchaseHistoryTableProps = {
  purchases: Purchase[];
};

export function PurchaseHistoryTable({ purchases }: PurchaseHistoryTableProps) {
  const locale = useLocale();
  const leads = usePlatformStore((state) => state.leads);

  return (
    <div className="card-shell overflow-hidden">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-primary/5 text-primary">
          <tr>
            <th className="px-4 py-3 font-semibold">Lead</th>
            <th className="px-4 py-3 font-semibold">Fecha</th>
            <th className="px-4 py-3 font-semibold">Monto</th>
            <th className="px-4 py-3 font-semibold">Detalle</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map((purchase) => {
            const lead = leads.find((item) => item.id === purchase.leadId);
            return (
              <tr key={purchase.id} className="border-t border-primary/10">
                <td className="px-4 py-4 text-primary">
                  {lead?.titleByLocale[locale as "es" | "en"] ?? purchase.leadId}
                </td>
                <td className="px-4 py-4 text-muted">
                  {formatShortDate(purchase.purchasedAt, locale)}
                </td>
                <td className="px-4 py-4 text-muted">
                  {formatCurrency(purchase.amountCents, locale)}
                </td>
                <td className="px-4 py-4">
                  <Link
                    href={`/compras/${purchase.id}`}
                    locale={locale}
                    className="font-semibold text-primary"
                  >
                    Ver seguimiento
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
