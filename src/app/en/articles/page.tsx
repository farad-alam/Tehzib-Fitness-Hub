import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { ArticlesHubView } from "@/components/pages/ArticlesHubView";

export const metadata: Metadata = {
  title: "Articles — Strength, Fat Loss & Everyday Nutrition",
  description:
    "Browse practical Bangla and English guides on belly fat, home workouts, South Asian meal planning, and everyday energy.",
  alternates: buildLanguageAlternates("/articles"),
};

export default function EnglishArticlesPage() {
  return <ArticlesHubView locale="en" />;
}
