import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { getLegalDocument } from "@/lib/data/cms";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: buildLanguageAlternates("/privacy"),
};

export default async function EnglishPrivacyPage() {
  const doc = await getLegalDocument("privacy", "en");
  return <LegalPageView locale="en" doc={doc} />;
}
