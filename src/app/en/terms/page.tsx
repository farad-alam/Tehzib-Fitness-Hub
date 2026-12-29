import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { getLegalDocument } from "@/lib/data/cms";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Terms & Refund Policy",
  alternates: buildLanguageAlternates("/terms"),
};

export default async function EnglishTermsPage() {
  const doc = await getLegalDocument("terms", "en");
  return <LegalPageView locale="en" doc={doc} />;
}
