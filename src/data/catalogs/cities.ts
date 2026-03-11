import type { City, LocalizedString } from "@/modules/shared/types";

export type CityCatalogItem = City & {
  label: LocalizedString;
};

export const cityCatalog: CityCatalogItem[] = [
  {
    id: "city-bogota",
    slug: "bogota",
    name: "Bogota",
    region: "Cundinamarca",
    label: { es: "Bogota", en: "Bogota" },
  },
  {
    id: "city-medellin",
    slug: "medellin",
    name: "Medellin",
    region: "Antioquia",
    label: { es: "Medellin", en: "Medellin" },
  },
  {
    id: "city-miami",
    slug: "miami",
    name: "Miami",
    region: "Florida",
    label: { es: "Miami", en: "Miami" },
  },
  {
    id: "city-madrid",
    slug: "madrid",
    name: "Madrid",
    region: "Comunidad de Madrid",
    label: { es: "Madrid", en: "Madrid" },
  },
];
