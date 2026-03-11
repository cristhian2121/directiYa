import { getLocale } from "next-intl/server";

import { priceCopy } from "@/data/catalogs/landing-content";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as "es" | "en";

  return buildMetadata({
    locale,
    pathname: "/precios",
    title: locale === "es" ? "Precios" : "Pricing",
    description:
      locale === "es"
        ? "Modelo de saldo interno para desbloquear leads sin suscripciones ocultas."
        : "Internal balance model to unlock leads without hidden subscriptions.",
  });
}

export default async function PricingPage() {
  const locale = (await getLocale()) as "es" | "en";

  return (
    <section className="section-shell py-16">
      <span className="eyebrow">Pricing</span>
      <h1 className="heading-display mt-5 text-5xl font-extrabold text-primary">
        {locale === "es" ? "Compra acceso, no ruido." : "Buy access, not noise."}
      </h1>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {priceCopy[locale].map((item) => (
          <article key={item.title} className="card-shell p-7">
            <h2 className="heading-display text-2xl font-bold text-primary">
              {item.title}
            </h2>
            <p className="mt-3 text-base leading-8 text-muted">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
