import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { legalContent } from "@/data/legal";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: buildLanguageAlternates("/privacy"),
};

export default function EnglishPrivacyPage() {
  return <LegalPageView locale="en" doc={legalContent.en.privacy} />;
}
