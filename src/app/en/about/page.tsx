import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { AboutPageView } from "@/components/pages/AboutPageView";

export const metadata: Metadata = {
  title: "About Tehzib Rahman",
  description:
    "Meet Tehzib Rahman — NESTA Certified Fitness Nutrition Coach helping 800+ everyday clients build sustainable strength.",
  alternates: buildLanguageAlternates("/about"),
};

export default function EnglishAboutPage() {
  return <AboutPageView locale="en" />;
}
