"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("common");

  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-3 py-2 text-sm text-primary transition hover:border-primary/20"
      onClick={() =>
        router.replace(pathname, {
          locale: locale === "es" ? "en" : "es",
        })
      }
    >
      <Languages className="size-4" />
      {t("localeSwitch")}: {locale.toUpperCase()}
    </button>
  );
}
