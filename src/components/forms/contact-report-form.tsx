"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { trackingService } from "@/modules/tracking/services/tracking-service";
import {
  trackingSchema,
  type TrackingSchema,
} from "@/modules/tracking/services/tracking-schema";

type ContactReportFormProps = {
  purchaseId: string;
  defaultValues?: Partial<TrackingSchema>;
};

export function ContactReportForm({
  defaultValues,
  purchaseId,
}: ContactReportFormProps) {
  const [message, setMessage] = useState<string | null>(null);
  const form = useForm<TrackingSchema>({
    resolver: zodResolver(trackingSchema),
    defaultValues: {
      purchaseId,
      contactStatus: defaultValues?.contactStatus ?? "not_attempted",
      outcomeStatus: defaultValues?.outcomeStatus ?? "unknown",
      notes: defaultValues?.notes ?? "",
    },
  });

  return (
    <form
      className="card-shell space-y-4 p-6"
      onSubmit={form.handleSubmit(async (values) => {
        await trackingService.save(values);
        setMessage("Seguimiento guardado correctamente.");
      })}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-muted">Estado de contacto</span>
          <select className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("contactStatus")}>
            <option value="not_attempted">No intentado</option>
            <option value="attempted">Intentado</option>
            <option value="contacted">Contacto logrado</option>
            <option value="no_answer">Sin respuesta</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-muted">Estado de cierre</span>
          <select className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("outcomeStatus")}>
            <option value="unknown">Sin definir</option>
            <option value="won">Cerrado</option>
            <option value="lost">Perdido</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Notas</span>
        <textarea
          className="min-h-32 w-full rounded-2xl border border-primary/10 px-3 py-3"
          {...form.register("notes")}
        />
      </label>
      <Button type="submit">Guardar seguimiento</Button>
      {message ? <p className="text-sm text-muted">{message}</p> : null}
    </form>
  );
}
