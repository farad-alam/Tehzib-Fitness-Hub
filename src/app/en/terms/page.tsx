import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { legalContent } from "@/data/legal";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Terms & Refund Policy",
  alternates: buildLanguageAlternates("/terms"),
};

export default function EnglishTermsPage() {
  return <LegalPageView locale="en" doc={legalContent.en.terms} />;
}
