"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";

import { LeadCard } from "@/components/leads/lead-card";
import { LeadFiltersSidebar } from "@/components/leads/lead-filters-sidebar";
import { LeadResultsHeader } from "@/components/leads/lead-results-header";
import { leadService } from "@/modules/leads/services/lead-service";
import type { CatalogFilters, LeadPreview } from "@/modules/shared/types";

export function LeadCatalogClient() {
  const locale = useLocale() as "es" | "en";
  const [filters, setFilters] = useState<CatalogFilters>({});
  const [leads, setLeads] = useState<LeadPreview[]>([]);

  useEffect(() => {
    void leadService.list(filters, locale).then(setLeads);
  }, [filters, locale]);

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <LeadFiltersSidebar locale={locale} value={filters} onChange={setFilters} />
      <div className="space-y-5">
        <LeadResultsHeader count={leads.length} />
        <div className="grid gap-5 lg:grid-cols-2">
          {leads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </div>
      </div>
    </div>
  );
}
