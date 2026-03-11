import { MapPin, Wallet } from "lucide-react";
import { useLocale } from "next-intl";

import { Link } from "@/i18n/navigation";
import { formatCurrency } from "@/lib/utils/format";
import { getCityLabel, getTradeLabel } from "@/modules/shared/mappers";
import type { LeadPreview } from "@/modules/shared/types";
import { LeadCardContactBlur } from "./lead-card-contact-blur";
import { LeadCardMeta } from "./lead-card-meta";

type LeadCardProps = {
  lead: LeadPreview;
};

export function LeadCard({ lead }: LeadCardProps) {
  const locale = useLocale();

  return (
    <article className="card-shell group flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1">
      <LeadCardMeta
        verified={lead.verified}
        premium={lead.premium}
        soldOut={lead.salesCount >= lead.maxSales}
      />
      <h3 className="heading-display mt-4 text-2xl font-bold text-primary">
        {lead.title}
      </h3>
      <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">
        {lead.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-4 text-sm text-primary">
        <span className="inline-flex items-center gap-2">
          <Wallet className="size-4 text-accent" />
          {formatCurrency(lead.priceCents, locale)}
        </span>
        <span className="inline-flex items-center gap-2">
          <MapPin className="size-4 text-accent" />
          {getCityLabel(lead.cityId, locale as "es" | "en")} · {lead.zoneLabel}
        </span>
      </div>
      <div className="mt-4 text-sm text-muted">
        {getTradeLabel(lead.categoryId, locale as "es" | "en")}
      </div>
      <div className="mt-5">
        <LeadCardContactBlur isUnlocked={lead.isUnlocked} />
      </div>
      <div className="mt-6">
        <Link
          href={`/leads/${lead.id}`}
          locale={locale}
          className="inline-flex rounded-full border border-primary/10 px-4 py-2 font-semibold text-primary transition hover:border-primary/20 hover:bg-primary/5"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}
