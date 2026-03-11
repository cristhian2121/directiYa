"use client";

import { useEffect, useState } from "react";

import { useLocale, useTranslations } from "next-intl";

import { LeadCard } from "@/components/leads/lead-card";
import { leadService } from "@/modules/leads/services/lead-service";
import type { LeadPreview } from "@/modules/shared/types";

export function SuggestedLeadsPanel() {
  const locale = useLocale() as "es" | "en";
  const t = useTranslations("dashboard");
  const [leads, setLeads] = useState<LeadPreview[]>([]);

  useEffect(() => {
    void leadService.getSuggested(locale).then((items) => setLeads(items.slice(0, 3)));
  }, [locale]);

  return (
    <section className="mt-10">
      <div className="mb-6">
        <span className="eyebrow">{t("suggestions")}</span>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} />
        ))}
      </div>
    </section>
  );
}
