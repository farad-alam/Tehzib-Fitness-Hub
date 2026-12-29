import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { legalContent } from "@/data/legal";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "প্রাইভেসি পলিসি",
  alternates: buildLanguageAlternates("/privacy"),
};

export default function BanglaPrivacyPage() {
  return <LegalPageView locale="bn" doc={legalContent.bn.privacy} />;
}
