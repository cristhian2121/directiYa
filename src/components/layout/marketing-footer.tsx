import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/constants/site";

type MarketingFooterProps = {
  locale: string;
};

export async function MarketingFooter({ locale }: MarketingFooterProps) {
  const t = await getTranslations({ locale, namespace: "nav" });

  return (
    <footer className="border-t border-primary/10 bg-white/70">
      <div className="section-shell flex flex-col gap-4 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>{siteConfig.description}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/como-funciona" locale={locale}>
            {t("howItWorks")}
          </Link>
          <Link href="/precios" locale={locale}>
            {t("pricing")}
          </Link>
          <Link href="/ingresar" locale={locale}>
            {t("login")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
