import { getLocale, getTranslations } from "next-intl/server";

import { RegisterForm } from "@/components/forms/auth-forms";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as "es" | "en";

  return buildMetadata({
    locale,
    pathname: "/registro",
    title: locale === "es" ? "Registro profesional" : "Professional registration",
    description:
      locale === "es"
        ? "Crea tu perfil para comprar oportunidades reales de trabajo."
        : "Create your profile to buy access to real work opportunities.",
  });
}

export default async function RegisterPage() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "auth" });

  return (
    <section className="py-10">
      <span className="eyebrow">Onboarding</span>
      <h1 className="heading-display mt-5 text-4xl font-extrabold text-primary">
        {t("registerTitle")}
      </h1>
      <div className="mt-8">
        <RegisterForm />
      </div>
    </section>
  );
}
