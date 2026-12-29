import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { legalContent } from "@/data/legal";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Health Disclaimer",
  alternates: buildLanguageAlternates("/health-disclaimer"),
};

export default function EnglishHealthDisclaimerPage() {
  return <LegalPageView locale="en" doc={legalContent.en.healthDisclaimer} />;
}
