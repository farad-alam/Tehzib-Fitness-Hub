import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { ReviewsPageView } from "@/components/pages/ReviewsPageView";

export const metadata: Metadata = {
  title: "ক্লায়েন্ট রিভিউ — যাঁরা কোচের সাথে কাজ করেছেন",
  description:
    "তেহজীব রহমানের অনলাইন কোচিং ক্লায়েন্টদের নিজস্ব ভাষায় অভিজ্ঞতা ও রিভিউ।",
  alternates: buildLanguageAlternates("/reviews"),
};

export default function BanglaReviewsPage() {
  return <ReviewsPageView locale="bn" />;
}
