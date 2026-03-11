"use client";

import { useLocale } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { getCityLabel, getTradeLabel } from "@/modules/shared/mappers";
import { useSessionStore } from "@/modules/auth/store/session-store";
import { usePlatformStore } from "@/modules/shared/store/platform-store";

export function ProfileClient() {
  const locale = useLocale() as "es" | "en";
  const currentUserId = useSessionStore((state) => state.currentUserId);
  const users = usePlatformStore((state) => state.users);
  const user = users.find((item) => item.id === currentUserId);

  if (!user) {
    return null;
  }

  return (
    <article className="card-shell p-7">
      <div className="flex flex-wrap gap-2">
        <Badge variant="accent">{user.role}</Badge>
        {user.verified ? <Badge variant="success">Verified</Badge> : null}
      </div>
      <h2 className="heading-display mt-5 text-3xl font-extrabold text-primary">
        {user.fullName}
      </h2>
      <dl className="mt-6 grid gap-4 md:grid-cols-2">
        <div>
          <dt className="text-sm text-muted">Correo</dt>
          <dd className="mt-1 text-primary">{user.email}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Telefono</dt>
          <dd className="mt-1 text-primary">{user.phone}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Ciudad</dt>
          <dd className="mt-1 text-primary">{getCityLabel(user.cityId, locale)}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Oficios</dt>
          <dd className="mt-1 text-primary">
            {user.tradeIds.map((tradeId) => getTradeLabel(tradeId, locale)).join(", ")}
          </dd>
        </div>
      </dl>
    </article>
  );
}
