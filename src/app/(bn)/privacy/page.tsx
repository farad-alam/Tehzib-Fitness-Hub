import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { getLegalDocument } from "@/lib/data/cms";
import { LegalPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "প্রাইভেসি পলিসি",
  alternates: buildLanguageAlternates("/privacy"),
};

export default async function BanglaPrivacyPage() {
  const doc = await getLegalDocument("privacy", "bn");
  return <LegalPageView locale="bn" doc={doc} />;
}
