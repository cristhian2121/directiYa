import { getLocale, getTranslations } from "next-intl/server";

import { HowItWorksSection } from "@/components/marketing/how-it-works-section";
import { MarketingHero } from "@/components/marketing/marketing-hero";
import { SeoLandingGrid } from "@/components/marketing/seo-landing-grid";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as "es" | "en";

  return buildMetadata({
    locale,
    pathname: "",
    title: locale === "es" ? "Compra leads de oficios" : "Buy skilled trade leads",
    description:
      locale === "es"
        ? "Plataforma para comprar acceso a contactos reales de trabajo en oficios."
        : "Platform to buy access to real work contacts for skilled trades.",
  });
}

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "marketing" });

  return (
    <>
      <MarketingHero locale={locale} />
      <section className="section-shell pb-6">
        <div className="card-shell surface-grid overflow-hidden p-8">
          <span className="eyebrow">{t("suggestedTitle")}</span>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "Pintura residencial en Bogota",
              "Electricidad comercial en Miami",
              "Plomeria urgente en Medellin",
            ].map((item) => (
              <div key={item} className="rounded-3xl bg-white/80 p-5 shadow-[var(--shadow-soft)]">
                <p className="font-semibold text-primary">{item}</p>
                <p className="mt-2 text-sm text-muted">
                  Contacto desenfocado hasta la compra. Lead clasificado, con zona y precio.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <HowItWorksSection locale={locale} />
      <TestimonialsSection locale={locale} />
      <SeoLandingGrid locale={locale} />
    </>
  );
}
