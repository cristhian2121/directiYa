"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { cityCatalog } from "@/data/catalogs/cities";
import { tradeCatalog } from "@/data/catalogs/trades";
import { adminService } from "@/modules/admin/services/admin-service";
import {
  adminLeadSchema,
  type AdminLeadSchema,
} from "@/modules/admin/services/admin-schema";

export function AdminLeadForm() {
  const [message, setMessage] = useState<string | null>(null);
  const form = useForm<AdminLeadSchema>({
    resolver: zodResolver(adminLeadSchema),
    defaultValues: {
      titleEs: "",
      titleEn: "",
      categoryId: tradeCatalog[0]?.id ?? "",
      cityId: cityCatalog[0]?.id ?? "",
      zoneEs: "",
      zoneEn: "",
      descriptionEs: "",
      descriptionEn: "",
      contactName: "",
      phone: "",
      priceCents: 30000,
      verified: true,
      premium: false,
      status: "published",
    },
  });

  return (
    <form
      className="card-shell grid gap-4 p-6 md:grid-cols-2"
      onSubmit={form.handleSubmit(async (values) => {
        await adminService.createLead(values);
        form.reset();
        setMessage("Lead creado y guardado en el estado local.");
      })}
    >
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Titulo ES</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("titleEs")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Title EN</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("titleEn")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Categoria</span>
        <select className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("categoryId")}>
          {tradeCatalog.map((trade) => (
            <option key={trade.id} value={trade.id}>
              {trade.label.es}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Ciudad</span>
        <select className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("cityId")}>
          {cityCatalog.map((city) => (
            <option key={city.id} value={city.id}>
              {city.label.es}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Zona ES</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("zoneEs")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Zone EN</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("zoneEn")} />
      </label>
      <label className="block md:col-span-2">
        <span className="mb-2 block text-sm text-muted">Descripcion ES</span>
        <textarea className="min-h-28 w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("descriptionEs")} />
      </label>
      <label className="block md:col-span-2">
        <span className="mb-2 block text-sm text-muted">Description EN</span>
        <textarea className="min-h-28 w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("descriptionEn")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Contacto</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("contactName")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Telefono</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("phone")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Precio en centavos</span>
        <input
          type="number"
          className="w-full rounded-2xl border border-primary/10 px-3 py-3"
          {...form.register("priceCents", { valueAsNumber: true })}
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Estado</span>
        <select className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("status")}>
          <option value="published">Publicado</option>
          <option value="draft">Borrador</option>
        </select>
      </label>
      <label className="flex items-center gap-3 text-sm text-primary">
        <input type="checkbox" {...form.register("verified")} />
        Verificado
      </label>
      <label className="flex items-center gap-3 text-sm text-primary">
        <input type="checkbox" {...form.register("premium")} />
        Premium
      </label>
      <div className="md:col-span-2">
        <Button type="submit">Publicar oportunidad</Button>
        {message ? <p className="mt-3 text-sm text-muted">{message}</p> : null}
      </div>
    </form>
  );
}
