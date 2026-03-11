import { MapPin, Wrench } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { cityCatalog } from "@/data/catalogs/cities";
import { tradeCatalog } from "@/data/catalogs/trades";
import { Link } from "@/i18n/navigation";

type SeoLandingGridProps = {
  locale: string;
};

export async function SeoLandingGrid({ locale }: SeoLandingGridProps) {
  const t = await getTranslations({ locale, namespace: "marketing" });

  return (
    <section className="section-shell py-16">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="eyebrow">SEO</span>
          <h2 className="heading-display mt-4 text-4xl font-extrabold text-primary">
            {t("seoGridTitle")}
          </h2>
        </div>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="card-shell p-6">
          <div className="flex items-center gap-2 text-primary">
            <Wrench className="size-4 text-accent" />
            <h3 className="heading-display text-xl font-bold">Trades</h3>
          </div>
          <div className="mt-5 grid gap-3">
            {tradeCatalog.map((trade) => (
              <Link
                key={trade.id}
                href={`/oficios/${trade.slug}`}
                locale={locale}
                className="rounded-2xl border border-primary/10 bg-surface px-4 py-4 transition hover:-translate-y-0.5 hover:bg-white"
              >
                <p className="font-semibold text-primary">
                  {trade.label[locale as "es" | "en"]}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {trade.summary[locale as "es" | "en"]}
                </p>
              </Link>
            ))}
          </div>
        </div>
        <div className="card-shell p-6">
          <div className="flex items-center gap-2 text-primary">
            <MapPin className="size-4 text-accent" />
            <h3 className="heading-display text-xl font-bold">Cities</h3>
          </div>
          <div className="mt-5 grid gap-3">
            {cityCatalog.map((city) => (
              <Link
                key={city.id}
                href={`/ciudades/${city.slug}`}
                locale={locale}
                className="rounded-2xl border border-primary/10 bg-surface px-4 py-4 transition hover:-translate-y-0.5 hover:bg-white"
              >
                <p className="font-semibold text-primary">
                  {city.label[locale as "es" | "en"]}
                </p>
                <p className="mt-1 text-sm text-muted">{city.region}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
