import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { getLegalDocument } from "@/lib/data/cms";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Health Disclaimer",
  alternates: buildLanguageAlternates("/health-disclaimer"),
};

export default async function EnglishHealthDisclaimerPage() {
  const doc = await getLegalDocument("health-disclaimer", "en");
  return <LegalPageView locale="en" doc={doc} />;
}
