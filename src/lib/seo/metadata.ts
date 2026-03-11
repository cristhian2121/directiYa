import type { Metadata } from "next";

import { routing, type AppLocale } from "@/i18n/routing";
import { siteConfig } from "@/lib/constants/site";

type MetadataInput = {
  locale: AppLocale;
  pathname: string;
  title: string;
  description: string;
};

export function absoluteUrl(pathname: string) {
  return `${siteConfig.url}${pathname}`;
}

export function buildMetadata({
  locale,
  pathname,
  title,
  description,
}: MetadataInput): Metadata {
  const languages = Object.fromEntries(
    routing.locales.map((supportedLocale) => [
      supportedLocale,
      absoluteUrl(`/${supportedLocale}${pathname}`),
    ]),
  );

  return {
    title,
    description,
    alternates: {
      canonical: absoluteUrl(`/${locale}${pathname}`),
      languages,
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/${locale}${pathname}`),
      siteName: siteConfig.name,
      locale,
      type: "website",
      images: [
        {
          url: absoluteUrl("/og/direct-ya-og.svg"),
          width: 1200,
          height: 630,
          alt: "Direct Ya",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/og/direct-ya-og.svg")],
    },
  };
}
