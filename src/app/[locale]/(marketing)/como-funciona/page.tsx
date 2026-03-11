import { getLocale } from "next-intl/server";

import { HowItWorksSection } from "@/components/marketing/how-it-works-section";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as "es" | "en";

  return buildMetadata({
    locale,
    pathname: "/como-funciona",
    title: locale === "es" ? "Como funciona" : "How it works",
    description:
      locale === "es"
        ? "Entiende el flujo para comprar contactos de trabajo y reportar resultados."
        : "Understand the flow to buy job contacts and report outcomes.",
  });
}

export default async function HowItWorksPage() {
  const locale = await getLocale();

  return <HowItWorksSection locale={locale} />;
}
