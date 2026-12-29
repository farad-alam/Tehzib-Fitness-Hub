import type { Metadata } from "next";
import { homeCopy } from "@/data/home-copy";
import { buildLanguageAlternates } from "@/lib/i18n";
import { HomePageView } from "@/components/pages/HomePageView";

export const metadata: Metadata = {
  title: homeCopy.en.meta.title,
  description: homeCopy.en.meta.description,
  alternates: buildLanguageAlternates("/"),
};

export default function EnglishHomePage() {
  return <HomePageView locale="en" />;
}
