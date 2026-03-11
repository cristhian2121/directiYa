import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { LeadCard } from "@/components/leads/lead-card";
import { tradeCatalog } from "@/data/catalogs/trades";
import { buildMetadata } from "@/lib/seo/metadata";
import { mockLeadRepository } from "@/modules/leads/repositories/mock-lead-repository";

export async function generateStaticParams() {
  return tradeCatalog.map((trade) => ({ trade: trade.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ trade: string }>;
}) {
  const locale = (await getLocale()) as "es" | "en";
  const { trade: tradeSlug } = await params;
  const trade = tradeCatalog.find((item) => item.slug === tradeSlug);

  if (!trade) {
    return {};
  }

  return buildMetadata({
    locale,
    pathname: `/oficios/${trade.slug}`,
    title: `${trade.label[locale]} leads`,
    description: trade.summary[locale],
  });
}

export default async function TradeLandingPage({
  params,
}: {
  params: Promise<{ trade: string }>;
}) {
  const locale = (await getLocale()) as "es" | "en";
  const { trade: tradeSlug } = await params;
  const trade = tradeCatalog.find((item) => item.slug === tradeSlug);

  if (!trade) {
    notFound();
  }

  const leads = await mockLeadRepository.list({ trade: trade.id }, undefined, locale);

  return (
    <section className="section-shell py-16">
      <span className="eyebrow">Trade SEO</span>
      <h1 className="heading-display mt-5 text-5xl font-extrabold text-primary">
        {trade.label[locale]}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        {trade.summary[locale]}
      </p>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} />
        ))}
      </div>
    </section>
  );
}
