import { getTranslations } from "next-intl/server";

type HowItWorksSectionProps = {
  locale: string;
};

const steps = {
  es: [
    "Registrate y define oficio, ciudad y perfil.",
    "Explora leads filtrados por zona y categoria.",
    "Compra acceso al contacto con saldo interno.",
    "Haz seguimiento y reporta si hubo cierre.",
  ],
  en: [
    "Register and define your trade, city and profile.",
    "Browse leads filtered by location and category.",
    "Buy contact access using internal balance.",
    "Follow up and report whether the job closed.",
  ],
};

export async function HowItWorksSection({ locale }: HowItWorksSectionProps) {
  const t = await getTranslations({ locale, namespace: "marketing" });

  return (
    <section className="section-shell py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <span className="eyebrow">Workflow</span>
          <h2 className="heading-display mt-4 text-4xl font-extrabold text-primary">
            {t("howTitle")}
          </h2>
        </div>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-4">
        {steps[locale as "es" | "en"].map((step, index) => (
          <article key={step} className="card-shell p-6">
            <span className="text-sm font-semibold text-accent">0{index + 1}</span>
            <p className="mt-4 text-base leading-7 text-primary">{step}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
