import type { Locale, LocalizedString } from "@/modules/shared/types";

export type Testimonial = {
  id: string;
  author: string;
  role: LocalizedString;
  quote: LocalizedString;
};

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    author: "Carlos M.",
    role: {
      es: "Pintor independiente en Bogota",
      en: "Independent painter in Bogota",
    },
    quote: {
      es: "Consegui mi primer cliente en tres dias y pude seguir comprando leads que si tenian intencion real.",
      en: "I landed my first client in three days and kept buying leads with real intent.",
    },
  },
  {
    id: "testimonial-2",
    author: "Andrea R.",
    role: {
      es: "Tecnica electricista en Miami",
      en: "Electrical technician in Miami",
    },
    quote: {
      es: "La plataforma me ahorro semanas de buscar contactos frios. Aqui entro directo a oportunidades activas.",
      en: "The platform saved me weeks of chasing cold contacts. I move straight into active opportunities here.",
    },
  },
];

export const marketingStats = {
  professionals: "1,200+",
  publishedLeads: "4,800+",
  avgResponse: "< 24h",
};

export const priceCopy: Record<Locale, { title: string; body: string }[]> = {
  es: [
    {
      title: "Sin suscripciones ocultas",
      body: "Recargas saldo y compras solo los contactos que te interesan.",
    },
    {
      title: "Maximo 3 ventas por lead",
      body: "Cada oportunidad mantiene escasez y mejor tasa de respuesta.",
    },
    {
      title: "Verificacion humana",
      body: "Los contactos marcados como verificados tuvieron validacion manual.",
    },
  ],
  en: [
    {
      title: "No hidden subscriptions",
      body: "Top up balance and pay only for the contacts you actually want.",
    },
    {
      title: "Up to 3 sales per lead",
      body: "Each opportunity stays scarce and preserves response quality.",
    },
    {
      title: "Human verification",
      body: "Verified leads have been checked by the team before publishing.",
    },
  ],
};
