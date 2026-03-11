"use client";

import { useMemo } from "react";
import { useLocale } from "next-intl";

import { ContactReportForm } from "@/components/forms/contact-report-form";
import { LeadCardContactBlur } from "@/components/leads/lead-card-contact-blur";
import { formatCurrency, formatShortDate } from "@/lib/utils/format";
import { usePlatformStore } from "@/modules/shared/store/platform-store";

type PurchaseDetailClientProps = {
  purchaseId: string;
};

export function PurchaseDetailClient({ purchaseId }: PurchaseDetailClientProps) {
  const locale = useLocale();
  const purchases = usePlatformStore((state) => state.purchases);
  const leads = usePlatformStore((state) => state.leads);
  const reports = usePlatformStore((state) => state.reports);

  const purchase = purchases.find((item) => item.id === purchaseId);
  const lead = leads.find((item) => item.id === purchase?.leadId);
  const report = useMemo(
    () => reports.find((item) => item.purchaseId === purchaseId),
    [purchaseId, reports],
  );

  if (!purchase || !lead) {
    return <div className="card-shell p-6 text-sm text-muted">Compra no encontrada.</div>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
      <article className="card-shell p-7">
        <h2 className="heading-display text-3xl font-extrabold text-primary">
          {lead.titleByLocale[locale as "es" | "en"]}
        </h2>
        <p className="mt-4 text-sm text-muted">
          Comprado el {formatShortDate(purchase.purchasedAt, locale)} por{" "}
          {formatCurrency(purchase.amountCents, locale)}
        </p>
        <p className="mt-5 text-base leading-8 text-muted">
          {lead.descriptionByLocale[locale as "es" | "en"]}
        </p>
        <div className="mt-6">
          <LeadCardContactBlur
            isUnlocked
            contactName={lead.contactName}
            phone={lead.phone}
          />
        </div>
      </article>
      <ContactReportForm purchaseId={purchaseId} defaultValues={report ?? undefined} />
    </div>
  );
}
