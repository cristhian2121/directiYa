"use client";

import { useState } from "react";

import { useLocale } from "next-intl";

import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils/format";
import { purchaseService } from "@/modules/purchases/services/purchase-service";
import { useSessionStore } from "@/modules/auth/store/session-store";
import { usePlatformStore } from "@/modules/shared/store/platform-store";
import type { Lead, LeadPreview } from "@/modules/shared/types";

type LeadPurchasePanelProps = {
  lead: Lead | LeadPreview;
};

export function LeadPurchasePanel({ lead }: LeadPurchasePanelProps) {
  const locale = useLocale();
  const [message, setMessage] = useState<string | null>(null);
  const currentUserId = useSessionStore((state) => state.currentUserId);
  const users = usePlatformStore((state) => state.users);
  const user = users.find((item) => item.id === currentUserId);
  const isUnlocked = "isUnlocked" in lead ? lead.isUnlocked : true;

  return (
    <aside className="card-shell p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">Unlock</p>
      <p className="heading-display mt-3 text-4xl font-extrabold text-primary">
        {formatCurrency(lead.priceCents, locale)}
      </p>
      <p className="mt-3 text-sm leading-7 text-muted">
        Cada lead solo se vende hasta 3 veces. Si compras, desbloqueas nombre y telefono.
      </p>
      <div className="mt-5 rounded-2xl bg-surface p-4 text-sm text-primary">
        Saldo disponible: {formatCurrency(user?.balanceCents ?? 0, locale)}
      </div>
      <Button
        className="mt-5 w-full"
        disabled={isUnlocked || !currentUserId || lead.salesCount >= lead.maxSales}
        onClick={async () => {
          if (!currentUserId) {
            return;
          }

          const result = await purchaseService.buyLead(currentUserId, lead.id);
          if (!result.ok) {
            const reasonMap = {
              already_purchased: "Ya compraste este lead.",
              insufficient_balance: "Tu saldo es insuficiente.",
              sold_out: "Este lead ya llego al limite de ventas.",
            };
            setMessage(reasonMap[result.reason]);
            return;
          }

          setMessage("Compra realizada. Recarga la vista para ver el contacto completo.");
        }}
      >
        {isUnlocked ? "Lead desbloqueado" : "Comprar acceso"}
      </Button>
      {message ? <p className="mt-4 text-sm text-muted">{message}</p> : null}
    </aside>
  );
}
