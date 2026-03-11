import type { MetadataRoute } from "next";

import { cityCatalog } from "@/data/catalogs/cities";
import { tradeCatalog } from "@/data/catalogs/trades";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = ["", "/como-funciona", "/precios"];

  const localizedStaticRoutes = routing.locales.flatMap((locale) =>
    entries.map((pathname) => ({
      url: `${siteConfig.url}/${locale}${pathname}`,
      lastModified: new Date(),
    })),
  );

  const tradeRoutes = routing.locales.flatMap((locale) =>
    tradeCatalog.map((trade) => ({
      url: `${siteConfig.url}/${locale}/oficios/${trade.slug}`,
      lastModified: new Date(),
    })),
  );

  const cityRoutes = routing.locales.flatMap((locale) =>
    cityCatalog.map((city) => ({
      url: `${siteConfig.url}/${locale}/ciudades/${city.slug}`,
      lastModified: new Date(),
    })),
  );

  return [...localizedStaticRoutes, ...tradeRoutes, ...cityRoutes];
}
