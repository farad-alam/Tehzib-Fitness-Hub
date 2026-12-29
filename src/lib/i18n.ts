import type { Metadata } from "next";

export type Locale = "bn" | "en";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://tehzibfitnesshub.com";

export function localizedPath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "bn") {
    return clean;
  }
  return clean === "/" ? "/en" : `/en${clean}`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const stripped = pathname.replace(/^\/en(\/|$)/, "/") || "/";
  return localizedPath(stripped, targetLocale);
}

export function buildLanguageAlternates(path: string): Metadata["alternates"] {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const bnUrl = `${SITE_URL}${clean === "/" ? "" : clean}`;
  const enUrl = `${SITE_URL}${clean === "/" ? "/en" : `/en${clean}`}`;

  return {
    canonical: bnUrl,
    languages: {
      bn: bnUrl,
      en: enUrl,
      "x-default": bnUrl,
    },
  };
}
