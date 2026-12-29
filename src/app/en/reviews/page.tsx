import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { ReviewsPageView } from "@/components/pages/ReviewsPageView";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Read verified text reviews from everyday clients coached online by Tehzib Rahman.",
  alternates: buildLanguageAlternates("/reviews"),
};

export default function EnglishReviewsPage() {
  return <ReviewsPageView locale="en" />;
}
