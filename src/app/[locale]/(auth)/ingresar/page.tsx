import { getLocale, getTranslations } from "next-intl/server";

import { LoginForm } from "@/components/forms/auth-forms";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as "es" | "en";

  return buildMetadata({
    locale,
    pathname: "/ingresar",
    title: locale === "es" ? "Ingresar" : "Sign in",
    description:
      locale === "es"
        ? "Ingresa al dashboard para comprar leads y gestionar seguimiento."
        : "Sign in to your dashboard to buy leads and manage follow-up.",
  });
}

export default async function LoginPage() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "auth" });

  return (
    <section className="mx-auto max-w-2xl py-10">
      <span className="eyebrow">Auth</span>
      <h1 className="heading-display mt-5 text-4xl font-extrabold text-primary">
        {t("loginTitle")}
      </h1>
      <p className="mt-3 text-muted">{t("demoHint")}</p>
      <div className="mt-8">
        <LoginForm />
      </div>
    </section>
  );
}
