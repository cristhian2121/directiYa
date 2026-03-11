"use client";

import { useLocale } from "next-intl";

import { usePlatformStore } from "@/modules/shared/store/platform-store";

export function AdminLeadTable() {
  const locale = useLocale() as "es" | "en";
  const leads = usePlatformStore((state) => state.leads);

  return (
    <div className="card-shell overflow-hidden">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-primary/5 text-primary">
          <tr>
            <th className="px-4 py-3">Lead</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3">Ventas</th>
            <th className="px-4 py-3">Precio</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-t border-primary/10">
              <td className="px-4 py-4 text-primary">
                {lead.titleByLocale[locale]}
              </td>
              <td className="px-4 py-4 text-muted">{lead.status}</td>
              <td className="px-4 py-4 text-muted">
                {lead.salesCount}/{lead.maxSales}
              </td>
              <td className="px-4 py-4 text-muted">${lead.priceCents / 100}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
