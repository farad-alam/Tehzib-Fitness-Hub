import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { legalContent } from "@/data/legal";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "শর্তাবলি ও রিফান্ড নীতিমালা",
  alternates: buildLanguageAlternates("/terms"),
};

export default function BanglaTermsPage() {
  return <LegalPageView locale="bn" doc={legalContent.bn.terms} />;
}
