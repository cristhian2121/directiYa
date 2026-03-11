"use client";

import { LogOut } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { authService } from "@/modules/auth/services/auth-service";
import type { UserRole } from "@/modules/shared/types";

type PrimaryNavProps = {
  role?: UserRole;
  variant?: "marketing" | "app";
};

export function PrimaryNav({ role, variant = "marketing" }: PrimaryNavProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("nav");

  const items =
    variant === "marketing"
      ? [
          { href: "/", label: t("home") },
          { href: "/como-funciona", label: t("howItWorks") },
          { href: "/precios", label: t("pricing") },
          { href: "/ingresar", label: t("login") },
        ]
      : [
          { href: "/dashboard", label: t("dashboard") },
          { href: "/leads", label: t("leads") },
          { href: "/compras", label: t("purchases") },
          { href: "/perfil", label: t("profile") },
          ...(role === "admin" ? [{ href: "/admin", label: t("admin") }] : []),
        ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          locale={locale}
          className={cn(
            "rounded-full px-3 py-2 text-sm font-medium transition",
            pathname === item.href
              ? "bg-primary text-white"
              : "text-primary hover:bg-primary/5",
          )}
        >
          {item.label}
        </Link>
      ))}
      {variant === "app" ? (
        <Button
          variant="ghost"
          className="px-3"
          onClick={async () => {
            await authService.logout();
            router.replace("/ingresar", { locale });
          }}
        >
          <LogOut className="size-4" />
          {t("logout")}
        </Button>
      ) : (
        <Link
          href="/registro"
          locale={locale}
          className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-primary transition hover:-translate-y-0.5"
        >
          {t("register")}
        </Link>
      )}
    </div>
  );
}
