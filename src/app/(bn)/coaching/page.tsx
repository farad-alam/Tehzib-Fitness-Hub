import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { CoachingPageView } from "@/components/pages/CoachingPageView";

export const metadata: Metadata = {
  title: "অনলাইন কোচিং প্রোগ্রাম — মেন্টরশিপ ও কনসালটেন্সি",
  description:
    "আপনার শরীর, সময় ও বাড়ির খাবার অনুযায়ী কাস্টমাইজড মেন্টরশিপ (৩/৬ মাস) ও কনসালটেন্সি প্রোগ্রাম। ঘরে বা জিমে, ১০০% অনলাইন।",
  alternates: buildLanguageAlternates("/coaching"),
};

export default function BanglaCoachingPage() {
  return <CoachingPageView locale="bn" />;
}
