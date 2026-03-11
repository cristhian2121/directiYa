import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/constants/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/es", "/en"],
        disallow: ["/es/dashboard", "/es/leads", "/es/compras", "/es/admin", "/en/dashboard", "/en/leads", "/en/compras", "/en/admin"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
