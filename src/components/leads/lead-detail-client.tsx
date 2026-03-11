"use client";

import { useEffect, useState } from "react";
import { MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { useLocale } from "next-intl";

import { LeadCardContactBlur } from "@/components/leads/lead-card-contact-blur";
import { LeadPurchasePanel } from "@/components/leads/lead-purchase-panel";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils/format";
import { leadService } from "@/modules/leads/services/lead-service";
import { getCityLabel, getTradeLabel } from "@/modules/shared/mappers";
import type { Lead, LeadPreview } from "@/modules/shared/types";

type LeadDetailClientProps = {
  leadId: string;
};

export function LeadDetailClient({ leadId }: LeadDetailClientProps) {
  const locale = useLocale() as "es" | "en";
  const [lead, setLead] = useState<Lead | LeadPreview | null>(null);

  useEffect(() => {
    void leadService.getById(leadId, locale).then(setLead);
  }, [leadId, locale]);

  if (!lead) {
    return <div className="card-shell p-6 text-sm text-muted">Cargando lead...</div>;
  }

  const isUnlocked = "isUnlocked" in lead ? lead.isUnlocked : true;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <article className="card-shell p-7">
        <div className="flex flex-wrap gap-2">
          {lead.verified ? <Badge variant="accent">Verified</Badge> : null}
          {lead.premium ? <Badge variant="highlight">Premium</Badge> : null}
        </div>
        <h2 className="heading-display mt-5 text-4xl font-extrabold text-primary">
          {lead.title}
        </h2>
        <p className="mt-4 text-lg leading-8 text-muted">{lead.description}</p>
        <div className="mt-6 flex flex-wrap gap-5 text-sm text-primary">
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-4 text-accent" />
            {getCityLabel(lead.cityId, locale)} · {lead.zoneLabel}
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="size-4 text-accent" />
            {getTradeLabel(lead.categoryId, locale)}
          </span>
          <span className="inline-flex items-center gap-2">
            <Sparkles className="size-4 text-accent" />
            {formatCurrency(lead.priceCents, locale)}
          </span>
        </div>
        <div className="mt-7">
          <LeadCardContactBlur
            isUnlocked={isUnlocked}
            contactName={"contactName" in lead ? lead.contactName : undefined}
            phone={"phone" in lead ? lead.phone : undefined}
          />
        </div>
      </article>
      <LeadPurchasePanel lead={lead} />
    </div>
  );
}
