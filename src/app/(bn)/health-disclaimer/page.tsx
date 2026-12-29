import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { legalContent } from "@/data/legal";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "স্বাস্থ্য সতর্কতা",
  alternates: buildLanguageAlternates("/health-disclaimer"),
};

export default function BanglaHealthDisclaimerPage() {
  return <LegalPageView locale="bn" doc={legalContent.bn.healthDisclaimer} />;
}
