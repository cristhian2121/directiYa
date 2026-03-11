import { getTranslations } from "next-intl/server";

import { testimonials } from "@/data/catalogs/landing-content";

type TestimonialsSectionProps = {
  locale: string;
};

export async function TestimonialsSection({ locale }: TestimonialsSectionProps) {
  const t = await getTranslations({ locale, namespace: "marketing" });

  return (
    <section className="section-shell py-16">
      <div className="max-w-2xl">
        <span className="eyebrow">Social Proof</span>
        <h2 className="heading-display mt-4 text-4xl font-extrabold text-primary">
          {t("socialProofTitle")}
        </h2>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {testimonials.map((testimonial) => (
          <article key={testimonial.id} className="card-shell p-7">
            <p className="text-lg leading-8 text-primary">
              &ldquo;{testimonial.quote[locale as "es" | "en"]}&rdquo;
            </p>
            <div className="mt-6">
              <p className="font-semibold text-primary">{testimonial.author}</p>
              <p className="text-sm text-muted">
                {testimonial.role[locale as "es" | "en"]}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
