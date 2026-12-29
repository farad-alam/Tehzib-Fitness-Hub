import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { AboutPageView } from "@/components/pages/AboutPageView";

export const metadata: Metadata = {
  title: "কোচ সম্পর্কে — তেহজীব রহমান",
  description:
    "তেহজীব রহমান: NESTA সার্টিফায়েড ফিটনেস নিউট্রিশন কোচ, ৮০০+ অনলাইন ক্লায়েন্টের স্ট্রেংথ ট্রেইনিং কোচ।",
  alternates: buildLanguageAlternates("/about"),
};

export default function BanglaAboutPage() {
  return <AboutPageView locale="bn" />;
}
