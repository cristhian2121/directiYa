import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { LeadCard } from "@/components/leads/lead-card";
import { cityCatalog } from "@/data/catalogs/cities";
import { buildMetadata } from "@/lib/seo/metadata";
import { mockLeadRepository } from "@/modules/leads/repositories/mock-lead-repository";

export async function generateStaticParams() {
  return cityCatalog.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const locale = (await getLocale()) as "es" | "en";
  const { city: citySlug } = await params;
  const city = cityCatalog.find((item) => item.slug === citySlug);

  if (!city) {
    return {};
  }

  return buildMetadata({
    locale,
    pathname: `/ciudades/${city.slug}`,
    title: `${city.label[locale]} trade leads`,
    description:
      locale === "es"
        ? `Compra acceso a oportunidades reales de trabajo en ${city.label[locale]}.`
        : `Buy access to real trade opportunities in ${city.label[locale]}.`,
  });
}

export default async function CityLandingPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const locale = (await getLocale()) as "es" | "en";
  const { city: citySlug } = await params;
  const city = cityCatalog.find((item) => item.slug === citySlug);

  if (!city) {
    notFound();
  }

  const leads = await mockLeadRepository.list({ city: city.id }, undefined, locale);

  return (
    <section className="section-shell py-16">
      <span className="eyebrow">City SEO</span>
      <h1 className="heading-display mt-5 text-5xl font-extrabold text-primary">
        {city.label[locale]}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        {locale === "es"
          ? `Explora leads publicados para profesionales de oficios en ${city.label[locale]}.`
          : `Explore published leads for skilled professionals in ${city.label[locale]}.`}
      </p>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} />
        ))}
      </div>
    </section>
  );
}
