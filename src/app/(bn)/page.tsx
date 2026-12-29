import type { Metadata } from "next";
import { homeCopy } from "@/data/home-copy";
import { buildLanguageAlternates } from "@/lib/i18n";
import { HomePageView } from "@/components/pages/HomePageView";

export const metadata: Metadata = {
  title: homeCopy.bn.meta.title,
  description: homeCopy.bn.meta.description,
  alternates: buildLanguageAlternates("/"),
};

export default function BanglaHomePage() {
  return <HomePageView locale="bn" />;
}
