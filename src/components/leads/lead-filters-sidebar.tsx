"use client";

import { useState } from "react";

import { cityCatalog } from "@/data/catalogs/cities";
import { tradeCatalog } from "@/data/catalogs/trades";
import type { CatalogFilters, Locale } from "@/modules/shared/types";

type LeadFiltersSidebarProps = {
  locale: Locale;
  value: CatalogFilters;
  onChange: (filters: CatalogFilters) => void;
};

export function LeadFiltersSidebar({
  locale,
  onChange,
  value,
}: LeadFiltersSidebarProps) {
  const [localFilters, setLocalFilters] = useState<CatalogFilters>(value);

  const updateFilters = (nextFilters: CatalogFilters) => {
    setLocalFilters(nextFilters);
    onChange(nextFilters);
  };

  return (
    <aside className="card-shell h-fit p-5">
      <h2 className="heading-display text-xl font-bold text-primary">Filtros</h2>
      <div className="mt-5 space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm text-muted">Oficio</span>
          <select
            className="w-full rounded-2xl border border-primary/10 bg-white px-3 py-3"
            value={localFilters.trade ?? ""}
            onChange={(event) =>
              updateFilters({ ...localFilters, trade: event.target.value || undefined })
            }
          >
            <option value="">Todos</option>
            {tradeCatalog.map((trade) => (
              <option key={trade.id} value={trade.id}>
                {trade.label[locale]}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-muted">Ciudad</span>
          <select
            className="w-full rounded-2xl border border-primary/10 bg-white px-3 py-3"
            value={localFilters.city ?? ""}
            onChange={(event) =>
              updateFilters({ ...localFilters, city: event.target.value || undefined })
            }
          >
            <option value="">Todas</option>
            {cityCatalog.map((city) => (
              <option key={city.id} value={city.id}>
                {city.label[locale]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-3 text-sm text-primary">
          <input
            type="checkbox"
            checked={!!localFilters.verified}
            onChange={(event) =>
              updateFilters({ ...localFilters, verified: event.target.checked || undefined })
            }
          />
          Solo verificados
        </label>
        <label className="flex items-center gap-3 text-sm text-primary">
          <input
            type="checkbox"
            checked={!!localFilters.premium}
            onChange={(event) =>
              updateFilters({ ...localFilters, premium: event.target.checked || undefined })
            }
          />
          Solo premium
        </label>
      </div>
    </aside>
  );
}
