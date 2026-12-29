import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/i18n";
import { getArticles } from "@/lib/data/cms";

const STATIC_PATHS = [
  { path: "", priority: 1.0, freq: "weekly" as const },
  { path: "/coaching", priority: 0.9, freq: "weekly" as const },
  { path: "/articles", priority: 0.9, freq: "weekly" as const },
  { path: "/reviews", priority: 0.8, freq: "monthly" as const },
  { path: "/about", priority: 0.8, freq: "monthly" as const },
  { path: "/contact", priority: 0.7, freq: "monthly" as const },
  { path: "/privacy", priority: 0.3, freq: "yearly" as const },
  { path: "/terms", priority: 0.3, freq: "yearly" as const },
  { path: "/health-disclaimer", priority: 0.3, freq: "yearly" as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const item of STATIC_PATHS) {
    const bnUrl = `${SITE_URL}${item.path || "/"}`;
    const enUrl = `${SITE_URL}${item.path ? `/en${item.path}` : "/en"}`;
    const alternates = {
      languages: {
        bn: bnUrl,
        en: enUrl,
      },
    };

    entries.push({
      url: bnUrl,
      lastModified: now,
      changeFrequency: item.freq,
      priority: item.priority,
      alternates,
    });
    entries.push({
      url: enUrl,
      lastModified: now,
      changeFrequency: item.freq,
      priority: Math.max(0.2, Number((item.priority - 0.05).toFixed(2))),
      alternates,
    });
  }

  const allArticles = await getArticles();
  for (const article of allArticles) {
    const bnUrl = `${SITE_URL}/articles/${article.slug}`;
    const enUrl = `${SITE_URL}/en/articles/${article.slug}`;
    const primaryUrl = article.language === "en" ? enUrl : bnUrl;
    entries.push({
      url: primaryUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: {
        languages: {
          bn: bnUrl,
          en: enUrl,
        },
      },
    });
  }

  return entries;
}
