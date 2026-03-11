import type { LocalizedString, TradeCategory } from "@/modules/shared/types";

export type TradeCatalogItem = TradeCategory & {
  label: LocalizedString;
  summary: LocalizedString;
};

export const tradeCatalog: TradeCatalogItem[] = [
  {
    id: "trade-painting",
    slug: "pintura",
    name: "painting",
    label: { es: "Pintura", en: "Painting" },
    summary: {
      es: "Proyectos de pintura residencial y comercial con demanda urgente.",
      en: "Residential and commercial painting jobs with urgent demand.",
    },
  },
  {
    id: "trade-plumbing",
    slug: "plomeria",
    name: "plumbing",
    label: { es: "Plomeria", en: "Plumbing" },
    summary: {
      es: "Servicios de agua, fugas y mantenimiento en viviendas.",
      en: "Water, leak and home maintenance service opportunities.",
    },
  },
  {
    id: "trade-electric",
    slug: "electricidad",
    name: "electrician",
    label: { es: "Electricidad", en: "Electrical" },
    summary: {
      es: "Instalaciones, reparaciones y soporte electrico validado.",
      en: "Installations, repairs and verified electrical support.",
    },
  },
  {
    id: "trade-carpentry",
    slug: "carpinteria",
    name: "carpentry",
    label: { es: "Carpinteria", en: "Carpentry" },
    summary: {
      es: "Ajustes, muebles y remodelacion interior por agenda.",
      en: "Joinery, custom furniture and interior remodel leads.",
    },
  },
];
