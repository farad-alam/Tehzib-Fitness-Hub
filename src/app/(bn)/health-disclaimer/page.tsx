import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { getLegalDocument } from "@/lib/data/cms";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "স্বাস্থ্য সতর্কতা",
  alternates: buildLanguageAlternates("/health-disclaimer"),
};

export default async function BanglaHealthDisclaimerPage() {
  const doc = await getLegalDocument("health-disclaimer", "bn");
  return <LegalPageView locale="bn" doc={doc} />;
}
