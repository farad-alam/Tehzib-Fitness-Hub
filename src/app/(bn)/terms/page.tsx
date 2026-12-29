import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { getLegalDocument } from "@/lib/data/cms";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "শর্তাবলি ও রিফান্ড নীতিমালা",
  alternates: buildLanguageAlternates("/terms"),
};

export default async function BanglaTermsPage() {
  const doc = await getLegalDocument("terms", "bn");
  return <LegalPageView locale="bn" doc={doc} />;
}
