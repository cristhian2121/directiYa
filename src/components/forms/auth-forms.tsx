"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocale } from "next-intl";

import { Button } from "@/components/ui/button";
import { cityCatalog } from "@/data/catalogs/cities";
import { tradeCatalog } from "@/data/catalogs/trades";
import { useRouter } from "@/i18n/navigation";
import { loginSchema, registerSchema } from "@/modules/auth/schemas/auth-schemas";
import { authService } from "@/modules/auth/services/auth-service";
import type {
  LoginSchema,
  RegisterSchema,
} from "@/modules/auth/schemas/auth-schemas";

export function LoginForm() {
  const locale = useLocale();
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <form
      className="card-shell space-y-4 p-6"
      onSubmit={form.handleSubmit(async (values) => {
        const user = await authService.login(values);
        if (!user) {
          setMessage("Credenciales invalidas.");
          return;
        }

        startTransition(() => {
          router.replace(user.role === "admin" ? "/admin" : "/dashboard", {
            locale,
          });
        });
      })}
    >
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Email</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("email")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Password</span>
        <input type="password" className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("password")} />
      </label>
      <Button type="submit" className="w-full">
        Entrar
      </Button>
      {message ? <p className="text-sm text-danger">{message}</p> : null}
    </form>
  );
}

export function RegisterForm() {
  const locale = useLocale();
  const router = useRouter();
  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      phone: "",
      cityId: cityCatalog[0]?.id ?? "",
      tradeIds: [],
    },
  });

  return (
    <form
      className="card-shell grid gap-4 p-6 md:grid-cols-2"
      onSubmit={form.handleSubmit(async (values) => {
        await authService.register(values);
        startTransition(() => {
          router.replace("/dashboard", { locale });
        });
      })}
    >
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Nombre</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("fullName")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Telefono</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("phone")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Email</span>
        <input className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("email")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Password</span>
        <input type="password" className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("password")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Ciudad</span>
        <select className="w-full rounded-2xl border border-primary/10 px-3 py-3" {...form.register("cityId")}>
          {cityCatalog.map((city) => (
            <option key={city.id} value={city.id}>
              {city.label[locale as "es" | "en"]}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="block">
        <span className="mb-2 block text-sm text-muted">Oficios</span>
        <div className="grid gap-2">
          {tradeCatalog.map((trade) => (
            <label key={trade.id} className="flex items-center gap-2 rounded-2xl bg-surface px-3 py-3 text-sm text-primary">
              <input
                type="checkbox"
                value={trade.id}
                onChange={(event) => {
                  const currentValue = form.getValues("tradeIds");
                  form.setValue(
                    "tradeIds",
                    event.target.checked
                      ? [...currentValue, trade.id]
                      : currentValue.filter((item) => item !== trade.id),
                  );
                }}
              />
              {trade.label[locale as "es" | "en"]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="md:col-span-2">
        <Button type="submit">Crear cuenta</Button>
      </div>
    </form>
  );
}
