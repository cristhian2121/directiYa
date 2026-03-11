import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { marketingStats } from "@/data/catalogs/landing-content";

type MarketingHeroProps = {
  locale: string;
};

export async function MarketingHero({ locale }: MarketingHeroProps) {
  const t = await getTranslations({ locale });

  return (
    <section className="section-shell grid gap-10 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div className="animate-fade-in">
        <span className="eyebrow">{t("common.brandTag")}</span>
        <h1 className="heading-display mt-6 max-w-3xl text-balance text-5xl font-black tracking-tight text-primary sm:text-6xl">
          {t("marketing.heroTitle")}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          {t("marketing.heroBody")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/leads"
            locale={locale}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-primary shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5"
          >
            {t("common.ctaPrimary")}
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/como-funciona"
            locale={locale}
            className="inline-flex items-center rounded-full border border-primary/10 bg-white px-5 py-3 font-semibold text-primary transition hover:border-primary/20"
          >
            {t("common.ctaSecondary")}
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="card-shell p-4">
            <p className="text-sm text-muted">Professionals</p>
            <p className="heading-display mt-2 text-2xl font-bold text-primary">
              {marketingStats.professionals}
            </p>
          </div>
          <div className="card-shell p-4">
            <p className="text-sm text-muted">Published leads</p>
            <p className="heading-display mt-2 text-2xl font-bold text-primary">
              {marketingStats.publishedLeads}
            </p>
          </div>
          <div className="card-shell p-4">
            <p className="text-sm text-muted">Avg. response</p>
            <p className="heading-display mt-2 text-2xl font-bold text-primary">
              {marketingStats.avgResponse}
            </p>
          </div>
        </div>
      </div>
      <div className="relative animate-float">
        <div className="card-shell relative overflow-hidden p-8">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-highlight to-primary" />
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
            {t("marketing.heroCardTitle")}
          </p>
          <p className="mt-4 text-lg leading-8 text-primary">
            {t("marketing.heroCardBody")}
          </p>
          <div className="mt-8 space-y-4">
            {[
              "Lead validado y geolocalizado",
              "Telefono desbloqueado tras compra",
              "Seguimiento de contacto y cierre",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="size-5 text-accent" />
                <span className="text-sm text-muted">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
